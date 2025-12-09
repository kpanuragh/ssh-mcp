import { sessionManager } from '../ssh/session.js';
import type { ToolResponse } from '../types.js';

export async function sshListSessions(): Promise<ToolResponse> {
  try {
    const sessions = sessionManager.listSessions();

    return {
      success: true,
      data: {
        sessions,
        count: sessions.length,
      },
    };
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}
