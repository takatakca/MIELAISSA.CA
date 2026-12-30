import assert from "node:assert/strict";
import { test } from "node:test";
import { verifyBuild } from "../../scripts/node/verify-public-build.mjs";

const sha = "a".repeat(40);
const main = { name: "main", commit: { sha } };
const build = { application: "mielaissa-node", ok: true, revisionSource: "build",
  revision: sha, mode: "migration-preview" };
const json = data => Response.json(data, { headers: { "cache-control": "no-store" } });

function fixture(health, after = main, before = main) {
  const requests = [];
  const responses = [json(before), health, json(after)];
  return {
    requests,
    async request(url, options) {
      requests.push(url);
      assert.equal(options.redirect, "error");
      assert.equal(options.method ?? "GET", "GET");
      assert.ok(options.signal instanceof AbortSignal);
      return responses.shift();
    },
  };
}

test("reports the preview build only after two matching reads of main", async () => {
  const { requests, request } = fixture(json(build));
  const result = await verifyBuild(request);
  assert.equal(result.buildMatchesMain, true);
  assert.equal(result.sha, sha);
  assert.equal(result.preview, true);
  const branch = "https://api.github.com/repos/takatakca/MIELAISSA.CA/branches/main";
  assert.deepEqual(requests, [branch, "https://mielaissa.ca/api/health", branch]);
});

for (const [label, response, reason] of [
  ["transfer page", new Response("<html>transfer</html>"), /expected JSON/],
  ["HTTP failure", new Response(null, { status: 500 }), /HTTP 500/],
  ["redirect", new Response(null, { status: 302 }), /HTTP 302/],
  ["missing cache policy", Response.json(build), /no-store/],
  ["stale response", Response.json(build, { headers: { age: "60" } }), /cached/],
  ["unhealthy", json({ ...build, ok: false }), /healthy/],
  ["different service", json({ ...build, application: "other" }), /healthy/],
  ["runtime SHA", json({ ...build, revisionSource: "runtime" }), /build-time/],
  ["local build", json({ ...build, revisionSource: "local" }), /build-time/],
  ["wrong revision", json({ ...build, revision: "b".repeat(40) }), /differs/],
]) {
  test("rejects " + label, async () => {
    await assert.rejects(verifyBuild(fixture(response).request), reason);
  });
}

test("rejects main moving between reads", async () => {
  const next = { ...main, commit: { sha: "b".repeat(40) } };
  await assert.rejects(verifyBuild(fixture(json(build), next).request), /moved/);
});

test("refuses a short main SHA before contacting the site", async () => {
  const short = { ...main, commit: { sha: sha.slice(0, 8) } };
  const { request, requests } = fixture(json(build), main, short);
  await assert.rejects(verifyBuild(request), /invalid main/);
  assert.equal(requests.length, 1);
});
