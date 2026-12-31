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
      assert.match(html, /sciencedirect\.com\/science\/chapter\/edited-volume\/pii\/B9780443456350000069/);
      assert.match(html, /sciopen\.com\/article\/10\.1007\/s42757-026-0287-0/);
      assert.match(html, /sciopen\.com\/local\/article_pdf\/10\.1007\/s42757-026-0287-0\.pdf/);
      assert.match(html, /10\.1007\/978-981-92-8156-5_1/);
      assert.doesNotMatch(html, /doi\.org\/10\.1007\/s42757-026-0287-0/);
    }
    assert.ok(page.includes(prefix + lang + "/cv/"));
    const cvWorks = cv.match(/<ol>.*?<\/ol>/s)[0];
    assert.equal(cvWorks.match(/<li>/g)?.length, 18);
    const rows = page.match(/<article class="publication-row"[^>]*>.*?<\/article>/gs);
    assert.equal(rows.length, 18);
    const figures = rows.map(row => {
      const image = row.match(/class="thumbnail" href="([^"]+)"/)?.[1];
      assert.ok(image && row.includes('src="' + image + '"'), "Missing publication image or full-size link");
      return image;
    });
    assert.equal(new Set(figures).size, rows.length);
    assert.equal(new Set(page.match(/https:\/\/doi\.org\/[^"]+(?=")/g)).size, 15);
    assert.equal(page.match(/>PDF /g)?.length, 11);
    const stats = page.match(/<ul class="stats">.*?<\/ul>/s)[0].replace(/<[^>]*>/g, "");
    assert.ok(stats.includes(lang === "en" ? "251 Scholar citations (Dec 2026)" : "251 Google Scholar 引用（2026 年 12 月）"));
    assert.match(page, /\/figures\/flow\.webp/);
    assert.ok(page.indexOf('id="profile"') < page.indexOf('id="research"'));
    assert.match(page, lang === "en" ? /CAS Q1 Top journals/ : /中科院一区TOP/);
  });
}
