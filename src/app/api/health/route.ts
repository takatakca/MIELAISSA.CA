export function GET() {
  const build = process.env.MIELAISSA_BUILD_SHA || "";
  const runtime = process.env.RELEASE_SHA || "";
  const built = /^[0-9a-f]{40}$/i.test(build);
  const configured = /^[0-9a-f]{40}$/i.test(runtime);

  return Response.json(
    {
      ok: true,
      application: "mielaissa-node",
      revision: built ? build.toLowerCase() : configured ? runtime.toLowerCase() : "local",
      revisionSource: built ? "build" : configured ? "runtime" : "local",
      mode: "migration-preview",
      checkout: "not_configured",
      identity: "not_configured",
      catalogue: "public-observation-not-stock",
      wordpressRequiredAtRuntime: false,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
