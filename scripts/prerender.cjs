// Render the same routes CRA bundles, with its fingerprinted image URLs.
process.env.NODE_ENV = "production";
const fs = require("node:fs");
const path = require("node:path");
const { registerHooks } = require("node:module");
const { fileURLToPath } = require("node:url");
const babel = require("@babel/core");
const React = require("react");
const { renderToString, renderToStaticMarkup } = require("react-dom/server");
const { StaticRouter } = require("react-router-dom");
const build = path.resolve("build");
const src = path.resolve("src") + path.sep;
const { files } = require("../build/asset-manifest.json");
registerHooks({
  load(url, context, next) {
    if (!url.startsWith("file:")) return next(url, context);
    const file = fileURLToPath(url);
    if (!file.startsWith(src)) return next(url, context);
    if (file.endsWith(".js"))
      return {
        format: "commonjs",
        source: babel.transformFileSync(file, {
          babelrc: false,
          configFile: false,
          presets: [["@babel/preset-react", { runtime: "automatic" }]],
          plugins: ["@babel/plugin-transform-modules-commonjs"],
        }).code,
        shortCircuit: true,
      };
    if (file.endsWith(".css"))
      return {
        format: "commonjs",
        source: "module.exports={}",
        shortCircuit: true,
      };
    const image = files["static/media/" + path.basename(file)];
    if (!image) throw new Error("Missing asset " + file);
    return {
      format: "commonjs",
      source: "module.exports=" + JSON.stringify(image),
      shortCircuit: true,
    };
  },
});
const { Layout, pages, site, metadata } = require("../src/App.js");
const template = fs.readFileSync(path.join(build, "index.html"), "utf8");
const h = React.createElement;
const image = site + files["static/media/profile.jpg"];
const schema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Mark Otinga",
  url: site + "/",
  image,
  jobTitle: "Software Developer",
  sameAs: [
    "https://github.com/OtingaMark",
    "https://www.linkedin.com/in/mark-otinga-a47590303/",
  ],
};
const routes = Object.keys(pages);
for (const route of routes) {
  const { title, description, url } = metadata(route);
  const head = renderToStaticMarkup(
    h(
      React.Fragment,
      null,
      h("title", null, title),
      h("link", { rel: "canonical", href: url }),
      h("meta", { name: "description", content: description }),
      ...Object.entries({
        title,
        description,
        url,
        image,
        type: route.startsWith("/projects/") ? "article" : "website",
        "image:alt": "Mark Otinga",
      }).map(([key, content]) => h("meta", { property: "og:" + key, content })),
      ...Object.entries({
        title,
        description,
        image,
        card: "summary",
        "image:alt": "Mark Otinga",
      }).map(([key, content]) =>
        h("meta", { name: "twitter:" + key, content }),
      ),
      route === "/"
        ? h("script", {
            type: "application/ld+json",
            dangerouslySetInnerHTML: { __html: JSON.stringify(schema) },
          })
        : null,
    ),
  );
  const content = renderToString(
    h(StaticRouter, { location: route }, h(Layout)),
  );
  const html = template
    .replace(/<title>.*?<\/title>/, "")
    .replace(/<meta name="description"[^>]*>/, "")
    .replace("</head>", () => head + "</head>")
    .replace(
      '<div id="root"></div>',
      () => '<div id="root">' + content + "</div>",
    );
  if (!html.includes("<h1") || !html.includes('rel="canonical"'))
    throw Error("Incomplete HTML: " + route);
  const dir = path.join(build, route);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, "index.html"), html);
}
fs.writeFileSync(
  path.join(build, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    routes
      .map((route) => "<url><loc>" + metadata(route).url + "</loc></url>")
      .join("\n") +
    "\n</urlset>",
);
console.log("Prerendered", routes.length, "routes");
