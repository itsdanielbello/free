(function () {
  'use strict';
  var DEFAULTS = ['chatgpt.com', 'chat.openai.com', 'perplexity.ai', 'gemini.google.com', 'copilot.microsoft.com', 'claude.ai', 'you.com', 'phind.com'];
  var $ = function (id) { return document.getElementById(id); };
  var paste = $('paste'), domainsEl = $('domains'), regexEl = $('regex');

  domainsEl.value = DEFAULTS.join('\n');

  function getDomains() {
    return domainsEl.value.split(/[\n,]+/).map(function (d) {
      return d.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
    }).filter(Boolean);
  }

  function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\\/-]/g, '\\$&'); }

  function buildRegex(domains) {
    if (!domains.length) return '';
    return '^(.*\\.)?(' + domains.map(escRe).join('|') + ')$';
  }

  function splitLine(line) {
    if (line.indexOf('\t') !== -1) return line.split('\t').map(function (c) { return c.trim(); });
    var out = [], cur = '', q = false;
    for (var i = 0; i < line.length; i++) {
      var ch = line[i];
      if (q) {
        if (ch === '"' && line[i + 1] === '"') { cur += '"'; i++; }
        else if (ch === '"') q = false;
        else cur += ch;
      } else if (ch === '"') q = true;
      else if (ch === ',') { out.push(cur.trim()); cur = ''; }
      else cur += ch;
    }
    out.push(cur.trim());
    return out;
  }

  function num(s) {
    if (s == null) return 0;
    var n = parseFloat(String(s).replace(/[^0-9.\-]/g, ''));
    return isNaN(n) ? 0 : n;
  }

  function findCol(header, tests) {
    for (var t = 0; t < tests.length; t++) {
      for (var i = 0; i < header.length; i++) {
        if (tests[t](header[i])) return i;
      }
    }
    return -1;
  }

  function parse(text) {
    var lines = text.split(/\r?\n/).filter(function (l) { return l.trim() && l.trim()[0] !== '#'; });
    var rows = lines.map(splitLine);
    var src = 0, ses = 1, key = 2, keyLabel = 'Key events';
    if (rows.length && rows[0].some(function (c) { return /source/i.test(c); })) {
      var h = rows.shift().map(function (c) { return c.toLowerCase(); });
      var s = findCol(h, [function (c) { return /source/.test(c); }]);
      var se = findCol(h, [
        function (c) { return c === 'sessions'; },
        function (c) { return /sessions/.test(c) && !/engaged|per|rate/.test(c); }
      ]);
      var k = findCol(h, [
        function (c) { return c === 'key events'; },
        function (c) { return c === 'purchases'; },
        function (c) { return /key events|purchases|conversions/.test(c) && !/rate/.test(c); }
      ]);
      src = s >= 0 ? s : 0;
      ses = se >= 0 ? se : 1;
      key = k;
      if (k >= 0) keyLabel = rows.length ? splitLine(lines[0])[k] : keyLabel;
    }
    var data = [];
    rows.forEach(function (r) {
      var label = r[src];
      if (!label || /^(grand )?total$/i.test(label)) return;
      data.push({ label: label, sessions: num(r[ses]), key: key >= 0 ? num(r[key]) : null });
    });
    return { data: data, hasKey: key >= 0, keyLabel: keyLabel };
  }

  function sourceOf(label) {
    return label.split('/')[0].trim().toLowerCase();
  }

  function matches(label, domains) {
    var s = sourceOf(label);
    return domains.some(function (d) { return s === d || s.slice(-(d.length + 1)) === '.' + d; });
  }

  function fmt(n) { return Math.round(n * 100) / 100; }
  function pct(a, b) { return b > 0 ? (Math.round(a / b * 1000) / 10) + '%' : '0%'; }

  function td(text, cls) {
    var c = document.createElement('td');
    c.textContent = text;
    if (cls) c.className = cls;
    return c;
  }

  function render() {
    var domains = getDomains();
    regexEl.textContent = buildRegex(domains) || 'Add at least one domain.';
    var table = $('results'), body = table.tBodies[0], summary = $('summary');
    while (body.firstChild) body.removeChild(body.firstChild);
    var old = table.tFoot; if (old) table.removeChild(old);

    var p = parse(paste.value);
    if (!p.data.length) {
      table.hidden = true;
      summary.textContent = 'Paste some rows to see the result.';
      return;
    }
    var total = 0, totalKey = 0;
    p.data.forEach(function (r) { total += r.sessions; totalKey += r.key || 0; });
    var hits = p.data.filter(function (r) { return matches(r.label, domains); })
      .sort(function (a, b) { return b.sessions - a.sessions; });
    var hitS = 0, hitK = 0;
    hits.forEach(function (r) { hitS += r.sessions; hitK += r.key || 0; });

    $('keyhead').textContent = p.hasKey ? p.keyLabel : 'Key events';
    $('keyhead').hidden = !p.hasKey;

    if (!hits.length) {
      table.hidden = true;
      summary.textContent = 'No rows matched your AI assistant domains. Some AI visits may still be hiding in Direct.';
      return;
    }
    summary.textContent = fmt(hitS) + ' of ' + fmt(total) + ' pasted sessions (' + pct(hitS, total) + ') came from AI assistants, across ' + hits.length + ' matching row' + (hits.length === 1 ? '' : 's') + '. At least that many.';

    hits.forEach(function (r) {
      var tr = document.createElement('tr');
      tr.appendChild(td(r.label));
      tr.appendChild(td(fmt(r.sessions), 'n'));
      tr.appendChild(td(pct(r.sessions, total), 'n'));
      if (p.hasKey) tr.appendChild(td(fmt(r.key), 'n'));
      body.appendChild(tr);
    });
    var foot = table.createTFoot(), ft = foot.insertRow();
    ft.appendChild(td('AI assistants total'));
    ft.appendChild(td(fmt(hitS), 'n'));
    ft.appendChild(td(pct(hitS, total), 'n'));
    if (p.hasKey) ft.appendChild(td(fmt(hitK), 'n'));
    table.hidden = false;
  }

  paste.addEventListener('input', render);
  domainsEl.addEventListener('input', render);
  $('reset').addEventListener('click', function () { domainsEl.value = DEFAULTS.join('\n'); render(); });
  $('copy').addEventListener('click', function () {
    var text = regexEl.textContent, done = function (ok) {
      $('copied').textContent = ok ? 'Copied' : 'Select the text and copy it manually';
      setTimeout(function () { $('copied').textContent = ''; }, 2500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, function () { done(false); });
    } else done(false);
  });

  render();
})();
