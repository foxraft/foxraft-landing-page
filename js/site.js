(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const cfg = window.FOXRAFT;
  const jobs = window.FOXRAFT_JOBS;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- day / night ---------- */
  const btn = $('btnTheme');
  const paint = () => {
    const n = root.classList.contains('night');
    btn.setAttribute('aria-pressed', String(n));
    $('themeColor').content = n ? '#0c0b0a' : '#151311';
  };
  btn.addEventListener('click', () => {
    const n = root.classList.toggle('night');
    try { localStorage.setItem('foxraft-theme', n ? 'night' : 'day'); } catch (e) {}
    paint();
    document.dispatchEvent(new Event('themechange'));
  });
  paint();

  /* ---------- example ticket ---------- */
  const pick = $('pick');
  if (pick) {
    const show = () => {
      const id = pick.querySelector('input:checked').value, j = jobs[id];
      $('tUnit').textContent = j.unit;
      $('tCounts').textContent = j.counts;
      $('tNot').textContent = j.not;
      $('tNeed').textContent = j.need;
      $('tLink').href = 'tools.html?job=' + id + '#brief';
    };
    pick.addEventListener('change', show);
    show();
  }

  /* ---------- raft crosses as you scroll ---------- */
  const river = $('river2');
  if (river) {
    const raft = river.querySelector('.raft');
    let queued = false;
    const move = () => {
      queued = false;
      const r = river.getBoundingClientRect();
      const p = reduce ? 0.5 : Math.max(0, Math.min(1, (innerHeight * 0.95 - r.top) / (innerHeight * 0.8)));
      const span = r.width - raft.clientWidth;
      const bob = reduce ? 0 : Math.sin(p * 16) * 3;
      raft.style.transform = `translate(${(span * (0.04 + p * 0.92)).toFixed(1)}px, ${bob.toFixed(1)}px) rotate(${(bob * 0.5).toFixed(2)}deg)`;
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(move); } };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    move();
  }

  /* ---------- contact ---------- */
  const form = $('contactForm');
  if (form) {
    const note = $('formNote'), send = form.querySelector('button');
    const forgetBrief = () => { try { sessionStorage.removeItem('foxraft-brief'); } catch (e) {} };

    /* start the message for them: a brief written on the tools page,
       a product they asked about, or both */
    let brief = '';
    try { brief = sessionStorage.getItem('foxraft-brief') || ''; } catch (e) {}
    const about = { invoices: 'Invoice desk', checker: 'Result checker', leads: 'Lead desk' }[new URLSearchParams(location.search).get('about')];
    const intro = about ? `I’d like early access to ${about}.` : '';
    if (intro && brief) form.message.value = intro + '\n\n' + brief;
    else if (brief) form.message.value = brief;
    else if (intro) form.message.value = intro + ' Here’s how we do this today: ';

    form.addEventListener('submit', async e => {
      e.preventDefault();
      if (form._gotcha.value) return;
      const data = { name: form.name.value, email: form.email.value, message: form.message.value };

      if (cfg.formEndpoint) {
        send.disabled = true;
        note.textContent = 'Sending…';
        try {
          const r = await fetch(cfg.formEndpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(data)
          });
          if (!r.ok) throw new Error(r.status);
          form.reset();
          forgetBrief();
          note.textContent = 'Sent. We’ll reply to the email address you gave.';
        } catch (err) {
          note.textContent = 'That didn’t send. Your message is still here, so please try again.';
        }
        send.disabled = false;
      } else if (cfg.email) {
        const body = data.message + '\n\n' + data.name + '\n' + data.email;
        const base = 'mailto:' + cfg.email + '?subject=' + encodeURIComponent('A result for foxraft') + '&body=';
        let url = base + encodeURIComponent(body);
        let msg = 'Your mail app should open with the message ready to send.';
        /* some mail apps cut off long mailto links, so hand over a long message by clipboard */
        if (url.length > 1900) {
          try {
            await navigator.clipboard.writeText(body);
            url = base + encodeURIComponent('(My message is on the clipboard. Paste it here.)');
            msg = 'Your message is long, so we copied it. Paste it into the email that opens.';
          } catch (err) {}
        }
        location.href = url;
        forgetBrief();
        note.textContent = msg;
      } else {
        note.textContent = 'This form isn’t connected yet, so nothing was sent.';
      }
    });
  }
})();
