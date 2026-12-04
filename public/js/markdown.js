// Small, safe Markdown renderer for AI replies (escapes all HTML first).
(function () {
  const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const inline = s => {
    s = esc(s);
    s = s.replace(/`([^`]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/__([^_]+)__/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');
    return s;
  };
  const LI = /^(\s*)([-*•])\s+(.*)$/, OL = /^(\s*)\d+[.)]\s+(.*)$/;
  const HR = /^\s*([-*_])(\s*\1){2,}\s*$/, H = /^\s*(#{1,6})\s+(.*)$/, FENCE = /^\s*```/, BQ = /^\s*>\s?(.*)$/;
  const isSep = r => !!r && /^\s*\|?\s*:?-{2,}:?\s*(\|\s*:?-{2,}:?\s*)*\|?\s*$/.test(r);
  const cells = r => r.trim().replace(/^\||\|$/g, '').split('|').map(c => c.trim());
  const startsBlock = (l, n) => FENCE.test(l) || H.test(l) || HR.test(l) || LI.test(l) || OL.test(l) || BQ.test(l) || (l.includes('|') && isSep(n));

  window.renderMD = function (text) {
    const lines = String(text == null ? '' : text).replace(/\r/g, '').split('\n');
    let html = '', i = 0, m;
    while (i < lines.length) {
      const l = lines[i];
      if (FENCE.test(l)) {
        const code = []; i++;
        while (i < lines.length && !FENCE.test(lines[i])) code.push(lines[i++]);
        i++; html += '<pre><code>' + esc(code.join('\n')) + '</code></pre>'; continue;
      }
      if (!l.trim()) { i++; continue; }
      if ((m = l.match(H))) { const n = Math.min(m[1].length + 2, 6); html += `<h${n}>${inline(m[2])}</h${n}>`; i++; continue; }
      if (HR.test(l)) { html += '<hr>'; i++; continue; }
      if (l.includes('|') && isSep(lines[i + 1])) {
        const head = cells(l); i += 2; const rows = [];
        while (i < lines.length && lines[i].trim() && lines[i].includes('|')) rows.push(cells(lines[i++]));
        html += '<div class="mdTable"><table><thead><tr>' + head.map(c => '<th>' + inline(c) + '</th>').join('') + '</tr></thead><tbody>' +
          rows.map(r => '<tr>' + r.map(c => '<td>' + inline(c) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
        continue;
      }
      if (LI.test(l)) {
        let items = '';
        while (i < lines.length && (m = lines[i].match(LI))) { items += `<li${m[1].length >= 2 ? ' class="sub"' : ''}>${inline(m[3])}</li>`; i++; }
        html += '<ul>' + items + '</ul>'; continue;
      }
      if (OL.test(l)) {
        let items = '';
        while (i < lines.length && (m = lines[i].match(OL))) { items += `<li${m[1].length >= 2 ? ' class="sub"' : ''}>${inline(m[2])}</li>`; i++; }
        html += '<ol>' + items + '</ol>'; continue;
      }
      if (BQ.test(l)) {
        const q = [];
        while (i < lines.length && (m = lines[i].match(BQ))) { q.push(inline(m[1])); i++; }
        html += '<blockquote>' + q.join('<br>') + '</blockquote>'; continue;
      }
      const p = [];
      while (i < lines.length && lines[i].trim() && !(p.length && startsBlock(lines[i], lines[i + 1]))) p.push(inline(lines[i++]));
      html += '<p>' + p.join('<br>') + '</p>';
    }
    return html;
  };

  window.setMD = function (el, text) { el.classList.add('md'); el.innerHTML = window.renderMD(text); };
})();
