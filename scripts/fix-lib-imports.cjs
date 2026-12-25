const fs = require('fs');
const path = require('path');

const skip = ['/lib/seo.ts', '/lib/localBusiness.ts', '/lib/jsonld.tsx'];

function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (/\.tsx?$/.test(e.name) && !skip.some((s) => p.endsWith(s))) {
      let s = fs.readFileSync(p, 'utf8');
      const before = s;
      s = s.replaceAll("'@/lib/", "'@/app/lib/");
      if (s !== before) fs.writeFileSync(p, s);
    }
  }
}

walk('app');