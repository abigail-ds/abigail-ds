const fs = require("fs")
const path = require("path")

// SEO fix (Dec 5, 2026): generate the sitemap at build time from the pages
// Gatsby actually builds, listing only the canonical /en/ and /es/ URLs
// (the unprefixed duplicates are empty shells that 301 to /en/).
exports.onPostBuild = async ({ graphql }) => {
  const { data } = await graphql(`
    {
      allSitePage {
        nodes {
          path
        }
      }
    }
  `)
  const siteUrl = "https://abigailsdrivingschool.com"
  const today = new Date().toISOString().slice(0, 10)
  const paths = data.allSitePage.nodes
    .map(n => n.path)
    .filter(p => /^\/(en|es)\//.test(p) && !p.includes("404"))
    .sort()
  const urls = paths
    .map(p => `  <url><loc>${siteUrl}${p}</loc><lastmod>${today}</lastmod></url>`)
    .join("\n")
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`
  fs.writeFileSync(path.join(__dirname, "public", "sitemap.xml"), xml)
}
