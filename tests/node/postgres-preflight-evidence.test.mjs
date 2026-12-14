import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { spawnSync } from "node:child_process";

const good = "server_version_num=160001\ndatabase=miel\nencoding=UTF8\nread_only_tx=on\nuser_tables=0";
const cases = [
  ["valid", good, 0, 0],
  ["readonly off", good.replace("=on", "=off"), 0, 6],
  ["empty", "", 0, 6],
  ["missing table count", good.slice(0, good.lastIndexOf("\n")), 0, 6],
  ["duplicate", good + "\nread_only_tx=on", 0, 6],
  ["old version", good.replace("160001", "150010"), 0, 7],
  ["bad version", good.replace("160001", "abc"), 0, 6],
  ["bad encoding", good.replace("UTF8", "LATIN1"), 0, 6],
  ["bad count", good.replace("tables=0", "tables=-1"), 0, 6],
  ["error sensitive", "SECRET_MARKER", 1, 5],
  ["notice sensitive", good + "\nSECRET_MARKER", 0, 6],
  ["database redacted", good.replace("database=miel", "database=SECRET_MARKER"), 0, 0],
  ["empty database", good.replace("database=miel", "database="), 0, 6],
];
for (const [name, output, mockExit, expected] of cases) {
  test("postgres preflight: " + name, () => {
    const dir = mkdtempSync(join(tmpdir(), "miel-pg-"));
    try {
      writeFileSync(join(dir, "psql"), '#!/usr/bin/env bash\ncat >/dev/null\nprintf "%s\\n" "$MOCK_OUTPUT"\nexit "$MOCK_EXIT"\n', { mode: 0o700 });
      const result = spawnSync("bash", ["scripts/postgres-migration/preflight.sh"], {
        encoding: "utf8",
        env: { ...process.env, PATH: dir + ":" + process.env.PATH, DATABASE_URL: "postgresql://fixture.invalid/miel", MOCK_OUTPUT: output, MOCK_EXIT: String(mockExit) }
      });
      assert.equal(result.status, expected, result.stdout + result.stderr);
      assert.equal(result.stdout.includes("PASS :"), expected === 0);
      assert.ok(!(result.stdout + result.stderr).includes("SECRET_MARKER"));
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });
}
