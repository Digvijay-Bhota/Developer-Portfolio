// Link previews (LinkedIn, WhatsApp) do not run JavaScript, so every route of this
// single-page app would share the same tags. After the build, write one HTML file per
// project that has a picture in public/projects/share/<slug>.jpg, with its own tags.
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');

const root = path.join(__dirname, '..');
const site = 'https://digvijay-dev-portfolio.netlify.app';
const escape = (text) =>
  text.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

async function main() {
  // projects.js uses `export`, so load a temporary .mjs copy of it.
  const copy = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'share-')), 'projects.mjs');
  fs.copyFileSync(path.join(root, 'src/data/projects.js'), copy);
  const { projectsData } = await import(pathToFileURL(copy).href);

  const template = fs.readFileSync(path.join(root, 'build/index.html'), 'utf8');
  fs.mkdirSync(path.join(root, 'build/project'), { recursive: true });

  for (const { slug, title, summary } of projectsData) {
    if (!fs.existsSync(path.join(root, `public/projects/share/${slug}.jpg`))) continue;

    const values = {
      'og:title': `${title} | Digvijay Bhota`,
      'og:description': summary,
      'og:image': `${site}/projects/share/${slug}.jpg`,
      'twitter:title': `${title} | Digvijay Bhota`,
      'twitter:description': summary,
      'twitter:image': `${site}/projects/share/${slug}.jpg`,
    };

    let html = template;
    for (const [name, value] of Object.entries(values)) {
      const tag = new RegExp(`(<meta (?:property|name)="${name}" content=")[^"]*(")`);
      if (!tag.test(html)) throw new Error(`Missing ${name} tag in build/index.html`);
      html = html.replace(tag, (_, start, end) => start + escape(value) + end);
    }
    fs.writeFileSync(path.join(root, `build/project/${slug}.html`), html);
    console.log(`share page: /project/${slug}`);
  }
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
