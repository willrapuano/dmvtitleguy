import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { createRequire } from "node:module";
import uri from "fast-uri";
import { typeid } from "typeid-js";

const expectedVersions = {
  "deepmerge-ts": "8.0.2",
  // 2026-12-17: GHSA-hrxw-jjj6-2g2j (dompurify < 3.5.0) and GHSA-w3gc-668g-rf8f (cross-spawn < 7.1.1).
  "cross-spawn": "7.1.2",
  dompurify: "3.5.1",
  "fast-uri": "3.1.7",
  nanoid: "3.3.18",
};

for (const [dependency, expected] of Object.entries(expectedVersions)) {
  const packageJson = JSON.parse(
    await readFile(new URL(`../node_modules/${dependency}/package.json`, import.meta.url), "utf8")
  );
  const actual = packageJson.version;
  assert.equal(actual, expected, `${dependency} override resolved to ${actual}, expected ${expected}`);
}

// Check every locked copy, including nested copies that root-only checks miss.
const lock = JSON.parse(await readFile(new URL("../package-lock.json", import.meta.url), "utf8"));
// GHSA-587h-7wmj-h5pm (launch-editor via vite <= 8.3.2): every Sanity CLI copy must be 8.3.3 (pinned 2026-10-20).
// 2026-12-17: GHSA-p4f5-76q4-ffq7 (vite < 8.3.7): every Sanity CLI copy is now 8.3.8.
// 2026-10-23: GHSA-mrhx-c7xc-m3w5 (zod < 4.6.6) and GHSA-xjj6-f33q-929c (undici 7 < 7.30.1).
for (const [dependency, expected] of Object.entries({ "fast-uri": "3.1.7", mysql2: "3.24.3", vite: "8.3.8", zod: "4.6.6" })) {
  const copies = Object.entries(lock.packages).filter(([path]) =>
    path === `node_modules/${dependency}` || path.endsWith(`/node_modules/${dependency}`)
  );
  assert.ok(copies.length > 0, `missing locked ${dependency}`);
  for (const [path, entry] of copies) {
    assert.equal(entry.version, expected, `${path} is not the reviewed security version`);
    const installed = JSON.parse(await readFile(new URL(`../${path}/package.json`, import.meta.url), "utf8"));
    assert.equal(installed.version, expected, `${path} install disagrees with the reviewed lockfile`);
  }
}

assert.equal(uri.resolve("https://example.test/a/b", "../c"), "https://example.test/c");
assert.ok(uri.parse("http://[::not-valid]/private").error, "malformed IPv6 must not normalize to a valid host");

// Exercise Prisma's actual transitive driver without opening a database connection.
const prismaRequire = createRequire(new URL("../node_modules/prisma/package.json", import.meta.url));
assert.equal(prismaRequire("mysql2/package.json").version, "3.24.3");
const mysql = prismaRequire("mysql2");
assert.equal(mysql.format("SELECT ? AS value", ["O'Reilly"]), "SELECT 'O\\'Reilly' AS value");

const generated = Array.from({ length: 10 }, () => String(typeid("test")));

assert.equal(new Set(generated).size, generated.length, "TypeID override generated duplicate identifiers");
for (const value of generated) {
  assert.match(value, /^test_[0-9a-z]{26}$/, `unexpected TypeID output: ${value}`);
}

console.log(
  `Dependency override smoke passed: ${generated.length} unique TypeIDs, ${Object.keys(expectedVersions).length} root security overrides, all fast-uri/mysql2 copies, URI parsing, and Prisma driver formatting verified`
);
