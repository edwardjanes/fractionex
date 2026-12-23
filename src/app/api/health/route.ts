export const dynamic = "force-dynamic";

// Used by deploy/vps/deploy.sh to confirm which commit the server is running.
export function GET() {
  return Response.json({ ok: true, commit: process.env.APP_COMMIT_SHA ?? "" });
}
