import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { GET } from "../../src/app/api/health/route.ts";

const sha = "0123456789abcdef0123456789abcdef01234567";

function readConfig(sourceCommit) {
  return spawnSync(
    process.execPath,
    ["--input-type=module", "-e",
      'import config from "./next.config.mjs"; console.log(config.env.MIELAISSA_BUILD_SHA);'],
    { encoding: "utf8", env: { SOURCE_COMMIT: sourceCommit } },
  );
}

test("build accepts only full revisions and never echoes a bad input", () => {
  const valid = readConfig(sha.toUpperCase());
  assert.equal(valid.status, 0);
  assert.equal(valid.stdout.trim(), sha);
  assert.equal(readConfig("").status, 0);
  for (const value of ["abc1234", "not-a-revision", "g".repeat(40)]) {
    const rejected = readConfig(value);
    assert.notEqual(rejected.status, 0);
    assert.match(rejected.stderr, /SOURCE_COMMIT must be a full Git commit SHA/);
    assert.equal((rejected.stdout + rejected.stderr).includes(value), false);
  }
});

for (const [name, build, runtime, revision, source] of [
  ["build wins over a stale setting", sha, "a".repeat(40), sha, "build"],
  ["legacy runtime setting stays distinguishable", "", sha.toUpperCase(), sha, "runtime"],
  ["arbitrary runtime text is never published", "", "bad-input", "local", "local"],
  ["a short hash cannot certify a release", "abc1234", "", "local", "local"],
]) {
  test(name, async (t) => {
    const saved = process.env;
    t.after(() => { process.env = saved; });
    process.env = { ...saved, MIELAISSA_BUILD_SHA: build, RELEASE_SHA: runtime };
    const response = GET();
    const body = await response.json();
    assert.equal(body.revision, revision);
    assert.equal(body.revisionSource, source);
    assert.equal(body.mode, "migration-preview");
    assert.equal(body.checkout, "not_configured");
    assert.equal(response.headers.get("cache-control"), "no-store");
  });
}
