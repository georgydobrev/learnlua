(() => {
  const KEY = "learnlua-progress-v1";
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const state = load();
  const boxes = [...document.querySelectorAll('input[type=checkbox][data-id]')];


  // Step checkboxes for every numbered list (saved locally)
  const SEL = 'main section[id] ol, #install ul, #server ul';
  document.querySelectorAll(SEL).forEach(ol => {
    const sec = ol.closest('section'); const idx = [...sec.querySelectorAll(SEL)].indexOf(ol);
    ol.classList.add('steps');
    [...ol.children].forEach((li, i) => {
      const id = `step-${sec.id}-${idx}-${i}`;
      const body = document.createElement('div'); body.className = 'step-body';
      while (li.firstChild) body.appendChild(li.firstChild);
      const cb = document.createElement('input'); cb.type = 'checkbox'; cb.dataset.id = id;
      cb.setAttribute('aria-label', 'Schritt erledigt');
      li.append(cb, body);
      boxes.push(cb);
    });
  });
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
  const marks = () => document.querySelectorAll('.steps > li').forEach(li => li.classList.toggle('done', li.querySelector(':scope > input').checked));
  const counts = () => document.querySelectorAll('main section').forEach(sec => {
    const st = [...sec.querySelectorAll('.steps > li > input')]; if (!st.length) return;
    const h = sec.querySelector('h2'); let c = h.querySelector('.steps-count');
    if (!c) { c = document.createElement('span'); c.className = 'steps-count'; h.appendChild(c); }
    c.textContent = `${st.filter(x => x.checked).length}/${st.length} Schritte`;
  });
  boxes.forEach(b => b.addEventListener('change', () => { marks(); counts(); }));
  document.getElementById('reset').addEventListener('click', () => setTimeout(() => { marks(); counts(); }));
  marks(); counts();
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
