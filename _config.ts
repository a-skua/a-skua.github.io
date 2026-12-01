import lume from "@lumeland/lume";
import minifyHTML from "@lumeland/plugin-minify-html";
import sass from "@lumeland/plugin-sass";
import codeHighlight from "@lumeland/plugin-code-highlight";
import nunjucks from "@lumeland/plugin-nunjucks";
import jsx from "@lumeland/plugin-jsx";
import feed from "@lumeland/plugin-feed";
import esbuild from "@lumeland/plugin-esbuild";
import extractDate from "@lumeland/plugin-extract-date";
import toc from "@lumeland/plugin-toc";

// See Supported Languages: https://github.com/highlightjs/highlight.js/blob/main/SUPPORTED_LANGUAGES.md
import lang_javascript from "highlight.js/lib/languages/javascript";
import lang_plaintext from "highlight.js/lib/languages/plaintext";
import lang_bash from "highlight.js/lib/languages/bash";

const site = lume();

// Lume 3+ ではプラグインが自動でファイルを読み込まないため明示的に追加する
site.add([".scss"]);
site.add("assets/scripts/my-book.ts");
site.add("assets/scripts/my-account.ts");
site.add([".png"]);

site.use(extractDate());
site.use(sass());
site.use(nunjucks());
site.use(jsx());
site.use(esbuild());
site.use(codeHighlight({
  languages: {
    javascript: lang_javascript,
    txt: lang_plaintext,
    bash: lang_bash,
  },
}));
site.use(feed({
  output: ["/blog.rss"],
  query: "blog",
  sort: "date=desc",
  limit: 10,
  info: {
    title: "=site.title",
    description: "=site.description",
    lang: "=language",
  },
}));
// 見出しにidを振り，[toc]属性を持つ要素に目次を生成する
site.use(toc({
  anchor: false,
  // デフォルトのslugifierは日本語を除去してしまうため，文字と数字を残す
  slugify: (text: string) =>
    text
      .trim()
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, ""),
}));
// 見出し一覧で省略された見出しの全文をホバーで確認できるようにする
site.process([".html"], (pages) => {
  for (const { document } of pages) {
    for (const a of document.querySelectorAll(".toc a")) {
      a.setAttribute("title", a.textContent?.trim() ?? "");
    }
  }
});
site.use(minifyHTML());

site.ignore("README.md");

export default site;
