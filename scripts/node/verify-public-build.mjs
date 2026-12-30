import { pathToFileURL } from "node:url";

const branch = "https://api.github.com/repos/takatakca/MIELAISSA.CA/branches/main";
const health = "https://mielaissa.ca/api/health";

async function readJson(url, request) {
  const response = await request(url, {
    redirect: "error",
    signal: AbortSignal.timeout(10000),
    headers: { Accept: "application/json", "Cache-Control": "no-cache" },
  });
  const source = url === branch ? "GitHub main" : "mielaissa.ca/api/health";
  if (response.status !== 200) throw new Error(source + ": HTTP " + response.status);
  if (!/^application\/json(?:\s*;|$)/i.test(response.headers.get("content-type") || "")) {
    throw new Error(source + ": expected JSON");
  }
  if (Number(response.headers.get("age")) > 0) throw new Error(source + ": cached response");
  if (url === health && !/(?:^|,)\s*no-store\s*(?:,|$)/i.test(response.headers.get("cache-control") || "")) {
    throw new Error(source + ": missing no-store");
  }
  try {
    return await response.json();
  } catch {
    throw new Error(source + ": invalid JSON");
  }
}

async function mainSha(request) {
  const data = await readJson(branch, request);
  const sha = data?.commit?.sha;
  if (data?.name !== "main" || typeof sha !== "string" || !/^[a-f0-9]{40}$/.test(sha)) {
    throw new Error("GitHub: invalid main revision");
  }
  return sha;
}

// Only certifies the identity of the build, never checkout or commercial readiness.
export async function verifyBuild(request = fetch) {
  const expected = await mainSha(request);
  const data = await readJson(health, request);
  if (data?.ok !== true || data.application !== "mielaissa-node") {
    throw new Error("Expected a healthy Miel Aissa Node application");
  }
  if (data.revisionSource !== "build") throw new Error("No build-time revision");
  if (data.revision !== expected) throw new Error("Served build differs from main " + expected);
  if (await mainSha(request) !== expected) throw new Error("main moved during verification");
  return { buildMatchesMain: true, sha: expected, preview: data.mode === "migration-preview",
    checkedAt: new Date().toISOString() };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    console.log(JSON.stringify(await verifyBuild()));
  } catch (error) {
    console.error("Build unverified:", error.message);
    process.exitCode = 1;
  }
}
