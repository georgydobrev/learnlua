(() => {
  const KEY = "learnlua-progress-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const state = load();
  const boxes = [...document.querySelectorAll('input[type=checkbox][data-id]')];

  boxes.forEach(b => { b.checked = !!state[b.dataset.id]; });
  function sync(id, val) { boxes.filter(b => b.dataset.id === id).forEach(b => b.checked = val); }

  const bar = document.getElementById('bar'), txt = document.getElementById('bar-text');
  const ms = boxes.filter(b => b.dataset.id.startsWith('ms-'));
  function update() {
    const done = ms.filter(b => b.checked).length;
    bar.style.width = (ms.length ? done / ms.length * 100 : 0) + '%';
    txt.textContent = `${done} von ${ms.length} Meilensteinen erledigt`;
  }

  // Checklist table, built from milestones (in page order)
  const list = document.getElementById('checklist');
  const t = document.createElement('table');
  t.innerHTML = '<tr><th style="width:36px"></th><th>Meilenstein</th></tr>';
  ms.forEach(b => {
    const label = b.parentElement.querySelector('span').textContent.replace(/^Meilenstein:\s*/, '');
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><input type="checkbox" data-id="${b.dataset.id}"></td><td></td>`;
    tr.lastChild.textContent = label;
    t.appendChild(tr);
  });
  list.appendChild(t);
  boxes.push(...t.querySelectorAll('input'));
  boxes.forEach(b => { b.checked = !!state[b.dataset.id]; });

  boxes.forEach(b => b.addEventListener('change', () => {
    state[b.dataset.id] = b.checked;
    sync(b.dataset.id, b.checked);
    localStorage.setItem(KEY, JSON.stringify(state));
    update();
  }));
  document.getElementById('reset').addEventListener('click', () => {
    if (confirm('Wirklich den ganzen Fortschritt löschen?')) {
      localStorage.removeItem(KEY);
      Object.keys(state).forEach(k => delete state[k]);
      boxes.forEach(b => b.checked = false);
      update();
    }
  });
  update();

  // Copy buttons on code blocks
  document.querySelectorAll('pre').forEach(pre => {
    const btn = document.createElement('button');
    btn.className = 'copy'; btn.textContent = 'Kopieren';
    btn.addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(pre.innerText.replace(/Kopieren$/, '').trimEnd()); btn.textContent = 'Kopiert ✓'; }
      catch { btn.textContent = 'Fehler'; }
      setTimeout(() => btn.textContent = 'Kopieren', 1500);
    });
    pre.appendChild(btn);
  });

  // Mobile menu + active link
  const sb = document.getElementById('sidebar');
  document.getElementById('menu-btn').addEventListener('click', () => sb.classList.toggle('open'));
  sb.addEventListener('click', e => { if (e.target.tagName === 'A') sb.classList.remove('open'); });
  const links = [...sb.querySelectorAll('a[href^="#"]')];
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-20% 0px -70% 0px' });
  document.querySelectorAll('main section[id], header[id]').forEach(s => io.observe(s));
})();
