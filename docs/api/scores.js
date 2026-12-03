import { get, put } from '@vercel/blob';
import { metric } from '@vercel/functions';

const LEADERBOARD_PATH = 'scores/leaderboard.json';
const MAX_ENTRIES = 50;

function jsonResponse(body, status = 200) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function readLeaderboard() {
  try {
    const file = await get(LEADERBOARD_PATH, {
      access: 'private',
      useCache: false,
    });
    if (!file || file.statusCode !== 200 || !file.stream) {
      return [];
    }
    const text = await new Response(file.stream).text();
    const parsed = JSON.parse(text);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    // BlobNotFoundError on first read before any score is saved
    const msg = String(err?.message || err || '');
    if (err?.name === 'BlobNotFoundError' || msg.includes('not found') || msg.includes('404')) {
      return [];
    }
    throw err;
  }
}

export async function GET() {
  const startedAt = performance.now();
  try {
    const scores = await readLeaderboard();
    const top = scores.slice(0, 20);
    const highScore = top.length > 0 ? top[0].score : 0;
    metric('scores.fetched', 1, { outcome: 'success' });
    return jsonResponse({ ok: true, highScore, scores: top });
  } catch (err) {
    console.error('[api/scores] GET error:', err);
    metric('scores.fetched', 1, { outcome: 'error' });
    return jsonResponse({ ok: false, error: 'Failed to load leaderboard' }, 500);
  } finally {
    metric('scores.fetch_duration_ms', performance.now() - startedAt);
  }
}

export async function POST(request) {
  const startedAt = performance.now();
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      metric('scores.saved', 1, { outcome: 'invalid' });
      return jsonResponse({ ok: false, error: 'Invalid JSON body' }, 400);
    }

    const rawName = typeof body?.name === 'string' ? body.name : '';
    const name = rawName.replace(/[\x00-\x1f\x7f]/g, '').trim().slice(0, 20);
    const score = Math.floor(Number(body?.score));
    const rawTheme = typeof body?.theme === 'string' ? body.theme : 'CYAN RAPTOR';
    const theme = rawTheme.replace(/[\x00-\x1f\x7f]/g, '').trim().slice(0, 24) || 'CYAN RAPTOR';

    if (!name) {
      metric('scores.saved', 1, { outcome: 'invalid' });
      return jsonResponse({ ok: false, error: 'Please enter your name' }, 400);
    }
    if (!Number.isFinite(score) || score < 1 || score > 999999) {
      metric('scores.saved', 1, { outcome: 'invalid' });
      return jsonResponse({ ok: false, error: 'Invalid score value' }, 400);
    }

    const scores = await readLeaderboard();
    const entry = {
      id: `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      score,
      theme,
      createdAt: new Date().toISOString(),
    };

    scores.push(entry);
    scores.sort((a, b) => (b.score - a.score) || String(a.createdAt).localeCompare(String(b.createdAt)));
    const trimmed = scores.slice(0, MAX_ENTRIES);

    await put(LEADERBOARD_PATH, JSON.stringify(trimmed), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/json',
    });

    const rank = trimmed.findIndex((s) => s.id === entry.id) + 1;
    const top = trimmed.slice(0, 20);
    const highScore = top.length > 0 ? top[0].score : score;

    metric('scores.saved', 1, { outcome: 'success' });
    return jsonResponse({ ok: true, entry, rank: rank || null, highScore, scores: top }, 201);
  } catch (err) {
    console.error('[api/scores] POST error:', err);
    metric('scores.saved', 1, { outcome: 'error' });
    return jsonResponse({ ok: false, error: 'Failed to save score' }, 500);
  } finally {
    metric('scores.save_duration_ms', performance.now() - startedAt);
  }
}
