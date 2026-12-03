import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

test("personal skill is hidden from installers (metadata.internal: true)", () => {
  const text = readFileSync(join(root, "personal", "skills", "wiki-ingest-book", "SKILL.md"), "utf8");
  assert.match(text, /^metadata:\n(?:[ ]+.*\n)*?[ ]+internal: true$/m);
});
