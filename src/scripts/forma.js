// Поведение лендингов акции: выбор пакета кнопкой, галочка согласия, маска телефона,
// скрытая UTM и источник заявки, экран «после отправки», этапы раскрыты на компьютере.
// Куда уходит заявка – атрибут data-endpoint у формы (https://deford.ru/api/lead – приёмник akciya-leads на FirstVDS → бот).
// Сбой или пустой адрес – не «принято», а «напишите в Telegram».

const form = document.querySelector('form[data-zayavka]');

// Кнопки «Выбрать этот пакет / тариф» – подставить значение и перейти к форме
document.querySelectorAll('[data-pick]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    const sel = form?.querySelector('select[name="paket"]');
    if (sel) sel.value = btn.dataset.pick;
    const target = document.getElementById('zayavka');
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', '#zayavka');
    }
  });
});

if (form) {
  const agree = form.querySelector('input[name="soglasie"]');
  const submit = form.querySelector('button[type="submit"]');
  const sync = () => { submit.disabled = !agree.checked; };
  agree.addEventListener('change', sync);
  sync();

  // Маска телефона +7 (___) ___-__-__
  const tel = form.querySelector('input[type="tel"]');
  tel?.addEventListener('input', () => {
    let d = tel.value.replace(/\D/g, '');
    if (d.startsWith('8')) d = '7' + d.slice(1);
    if (!d.startsWith('7')) d = '7' + d;
    d = d.slice(0, 11);
    const p = [d.slice(1, 4), d.slice(4, 7), d.slice(7, 9), d.slice(9, 11)];
    let v = '+7';
    if (p[0]) v += ` (${p[0]}`;
    if (p[0].length === 3) v += ')';
    if (p[1]) v += ` ${p[1]}`;
    if (p[2]) v += `-${p[2]}`;
    if (p[3]) v += `-${p[3]}`;
    tel.value = v;
  });

  // Скрытая UTM и источник заявки (правила владельца: источник и UTM на всех проектах)
  const q = new URLSearchParams(location.search);
  const put = (name, value) => {
    const i = document.createElement('input');
    i.type = 'hidden'; i.name = name; i.value = value || '';
    form.appendChild(i);
  };
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term'].forEach((k) => put(k, q.get(k)));
  put('stranitsa', location.pathname);
  put('referrer', document.referrer);

  // Заявка для приёмника (deford.ru/api/lead → бот @leads_deford_bot): поля по-русски, как их увидят в Telegram
  const NAZV = { imya: 'Имя', telefon: 'Телефон', sayt: 'Сайт', reklama: 'Реклама сейчас', paket: 'Пакет',
    stranitsa: 'Страница', referrer: 'Откуда пришёл' };
  const zayavka = () => {
    const fields = {};
    for (const el of form.elements) {
      if (!el.name || el.name === 'soglasie' || el.disabled) continue;
      if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) continue;
      let v = el.tagName === 'SELECT' ? (el.selectedOptions[0]?.textContent || '') : el.value;
      v = (v || '').trim();
      if (v) fields[NAZV[el.name] || el.name] = v;
    }
    const nazv = location.pathname.includes('flowers') ? 'Акция – цветы' : 'Акция – сайт + реклама';
    return { form: nazv, fields };
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (tel && tel.value.replace(/\D/g, '').length < 11) {
      tel.setCustomValidity('Введите телефон полностью');
      tel.reportValidity();
      tel.addEventListener('input', () => tel.setCustomValidity(''), { once: true });
      return;
    }
    const url = form.dataset.endpoint;
    let ok = false;
    if (url) {
      submit.disabled = true;
      try {
        const res = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(zayavka()) });
        ok = res.ok;
      } catch { ok = false; }
    }
    if (!ok) {
      // Заявка не ушла (или адреса приёма нет) – не показываем «принято», даём резервный канал
      submit.disabled = false;
      let err = form.querySelector('.form-err');
      if (!err) { err = document.createElement('p'); err.className = 'form-err'; err.style.cssText = 'margin-top:12px;color:#d93025;font-size:14px'; form.appendChild(err); }
      const tg = document.querySelector('[data-success] a[href*="t.me"]');
      err.innerHTML = 'Заявка не отправилась. Напишите нам в ' + (tg ? `<a href="${tg.href}" target="_blank" rel="noopener">Telegram</a>` : 'Telegram') + ' – ответим в течение дня.';
      return;
    }
    form.hidden = true;
    const done = document.querySelector('[data-success]');
    if (done) { done.hidden = false; done.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  });
}

// Этапы: на компьютере все раскрыты, на телефоне – гармошка
const wide = matchMedia('(min-width: 900px)');
const etapy = () => document.querySelectorAll('details[data-open-desktop]').forEach((d) => { d.open = wide.matches || d.hasAttribute('data-first'); });
etapy();
wide.addEventListener('change', etapy);

// Липкая панель на телефоне – после первого экрана, чтобы не закрывать главную кнопку
const sticky = document.querySelector('.sticky');
if (sticky) {
  const hero = document.querySelector('.hero');
  const tick = () => sticky.classList.toggle('on', scrollY > (hero ? hero.offsetHeight - 200 : 600));
  addEventListener('scroll', tick, { passive: true });
  tick();
}
