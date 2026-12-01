export const dynamic = 'force-dynamic';

import { NextRequest, NextResponse } from 'next/server';
import bundled from '@/content/maintenance.json';
import { commitChanges, defaultBranch, gh, repoUrl } from '@/lib/admin/github';

// Admin only: the middleware requires a signed-in session for every /api route
// that is not on its public list, and this one is not.

const FILE_PATH = 'src/content/maintenance.json';
const MAX_MESSAGE = 800;

interface MaintenanceState {
  enabled: boolean;
  message: string;
}

function normalise(raw: any): MaintenanceState {
  return {
    enabled: raw?.enabled === true,
    message: typeof raw?.message === 'string' ? raw.message : '',
  };
}

// Reads the saved file from GitHub so the dashboard shows the latest saved
// state even while a rebuild is still running.
async function readSaved(): Promise<MaintenanceState> {
  try {
    const branch = await defaultBranch();
    const res = await gh(repoUrl(`/contents/${FILE_PATH}?ref=${encodeURIComponent(branch)}`));
    if (!res.ok) return normalise(bundled);
    const json = await res.json();
    const text = Buffer.from(json.content as string, 'base64').toString('utf8');
    return normalise(JSON.parse(text));
  } catch {
    return normalise(bundled);
  }
}

export async function GET() {
  const saved = await readSaved();
  return NextResponse.json({ ...saved, live: normalise(bundled) });
}

// Saves the switch and the message. The commit starts a rebuild; the change
// is live a minute or two later.
export async function POST(request: NextRequest) {
  let body: any;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request.' }, { status: 400 });
  }

  if (typeof body?.enabled !== 'boolean') {
    return NextResponse.json({ success: false, error: 'Missing on/off value.' }, { status: 400 });
  }
  const message = typeof body?.message === 'string' ? body.message.trim() : '';
  if (body.enabled && !message) {
    return NextResponse.json({ success: false, error: 'Type a message to show visitors first.' }, { status: 400 });
  }
  if (message.length > MAX_MESSAGE) {
    return NextResponse.json(
      { success: false, error: `The message is too long (maximum ${MAX_MESSAGE} characters).` },
      { status: 400 }
    );
  }

  // Keep the old message when switching off with an empty box.
  const keep = message || (await readSaved()).message;
  const content = JSON.stringify({ enabled: body.enabled, message: keep }, null, 2) + '\n';
  const result = await commitChanges(
    [{ path: FILE_PATH, content }],
    body.enabled ? 'Admin: turn on maintenance page' : 'Admin: turn off maintenance page'
  );
  if (!result.ok) {
    return NextResponse.json({ success: false, error: result.error }, { status: 502 });
  }
  return NextResponse.json({ success: true, enabled: body.enabled, message: keep });
}
