import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

// Run with node --test tests/pages.test.mjs after a GitHub Pages static build.
const root = new URL("../out/", import.meta.url);
const prefix = "/xinlei-huang-cfd/";
for (const lang of ["en", "zh"]) {
  test(lang + " exports working academic and CV links", () => {
    const page = readFileSync(new URL(lang + "/index.html", root), "utf8");
    const cv = readFileSync(new URL(lang + "/cv/index.html", root), "utf8");
    for (const html of [page, cv]) {
      assert.doesNotMatch(html, /Manuscript Word|\.docx\b|file:\/\/|chatgpt\.site/i);
      for (const [, path] of html.matchAll(/(?:href|src)="(\/[^"]+)"/g)) {
        assert.ok(path.startsWith(prefix), path);
        assert.ok(existsSync(new URL(path.slice(prefix.length), root)), path);
      }
      assert.match(html, /10\.1002\/ppsc\.202400004/);
      assert.match(html, /Wiley (Top Viewed Article 2025|2025 年度高浏览量论文)/);
    }
    assert.ok(page.includes(prefix + lang + "/cv/"));
    assert.equal(page.match(/class="publication-row"/g)?.length, 15);
    assert.equal(new Set(page.match(/https:\/\/doi\.org\/[^"]+(?=")/g)).size, 13);
    assert.equal(page.match(/>PDF /g)?.length, 10);
    assert.match(page, /\/figures\/flow\.webp/);
    assert.ok(page.indexOf('id="profile"') < page.indexOf('id="research"'));
    assert.match(page, lang === "en" ? /CAS Q1 Top journals/ : /中科院一区TOP/);
  });
}
