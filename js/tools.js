(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const jobs = window.FOXRAFT_JOBS;

  /* ---------- 1. fit check ---------- */
  const fit = $('fitForm');
  const TIPS = {
    repeat:  'It happens rarely. Setup may cost more than it saves, so look for a job you do every week.',
    digital: 'The inputs aren’t fully digital. Get them into email, files or an app first.',
    rules:   'Two people might disagree on what “good” means. Write down the rules before anyone automates it.',
    check:   'Finished work is slow to check. Find a quick test, such as matching totals or a source link.',
    sample:  'You have few examples. Collect 20 or more pieces of finished work you were happy with.',
    risk:    'Mistakes are expensive. Keep a person approving each result before it goes out.'
  };
  const WEIGHT = { repeat: 2, digital: 2, rules: 2, check: 2, sample: 1, risk: 1 };

  function runFit() {
    const d = new FormData(fit), keys = Object.keys(WEIGHT);
    const left = keys.filter(k => !d.has(k)).length;
    let got = 0, max = 0;
    for (const k of keys) { got += WEIGHT[k] * Number(d.get(k) || 0); max += WEIGHT[k] * 2; }
    $('fitBar').style.transform = `scaleX(${got / max})`;
    const tips = $('fitTips');
    tips.replaceChildren();
    if (left) {
      $('fitVerdict').textContent = left === keys.length
        ? 'Answer six questions to see the verdict.'
        : `${left} more ${left === 1 ? 'question' : 'questions'} to go.`;
      return;
    }
    /* a zero on a core question blocks a "strong" verdict, however high the total */
    const blocked = keys.some(k => WEIGHT[k] === 2 && d.get(k) === '0');
    const p = got / max;
    $('fitVerdict').textContent =
      p >= 0.75 && !blocked ? 'Strong fit. This job can be bought as a result.' :
      p >= 0.45 ? 'Possible fit. Fix the weak spots first.' :
      'Not yet. This job needs a person for now.';
    const weak = keys.filter(k => d.get(k) !== '2').sort((a, b) => d.get(a) - d.get(b) || WEIGHT[b] - WEIGHT[a]);
    const lines = weak.length ? weak.slice(0, 3).map(k => TIPS[k]) : ['No weak spots in your answers. Work out what it costs you today, then write the brief.'];
    for (const l of lines) { const li = document.createElement('li'); li.textContent = l; tips.append(li); }
  }
  fit.addEventListener('change', runFit);
  runFit();

  /* ---------- 2. cost per result ---------- */
  const cost = $('costForm');
  let perResult = null, volume = null;

  function runCost() {
    const v = n => Math.max(0, Number(cost[n].value) || 0);
    const cur = cost.currency.value;
    const money = (x, dp) => new Intl.NumberFormat(cur === 'INR' ? 'en-IN' : 'en', {
      style: 'currency', currency: cur, maximumFractionDigits: dp, minimumFractionDigits: dp
    }).format(x);
    const n = v('volume');
    volume = n;
    if (!n) {
      perResult = null;
      $('costEach').textContent = '–';
      for (const id of ['costHours', 'costMonth', 'costYear']) $(id).textContent = '–';
      $('costCompare').textContent = 'Enter how many you do a month.';
      return;
    }
    const hours = n * v('minutes') / 60 * (1 + Math.min(100, v('redo')) / 100);
    const month = hours * v('rate') + v('software');
    const each = month / n;
    perResult = money(each, 2);
    $('costEach').textContent = perResult;
    $('costHours').textContent = Math.round(hours).toLocaleString('en');
    $('costMonth').textContent = money(month, 0);
    $('costYear').textContent = money(month * 12, 0);

    const quote = v('quote');
    if (!quote) {
      $('costCompare').textContent = `A price per result below ${perResult} saves you money, before the time you spend checking.`;
      return;
    }
    const check = v('check') / 60 * v('rate');
    const diff = (each - quote - check) * n;
    $('costCompare').textContent = Math.abs(diff) < 0.5
      ? 'At that price, you break even once checking time is included.'
      : `At ${money(quote, 2)} each, you’d ${diff > 0 ? 'save' : 'spend'} ${money(Math.abs(diff), 0)} ${diff > 0 ? 'a month' : 'more a month'}, checking time included.`;
  }
  cost.addEventListener('input', runCost);
  runCost();

  $('costUse').addEventListener('click', () => {
    if (perResult) {
      brief.price.value = 'Below ' + perResult + ' per result, our cost today';
      brief.volume.value = volume.toLocaleString('en') + ' a month';
      runBrief();
    }
    $('brief').scrollIntoView();
  });

  /* ---------- 3. brief builder ---------- */
  const brief = $('briefForm');
  const LINES = [
    ['job', 'Job'], ['unit', 'One result is'], ['counts', 'It counts when'], ['not', 'It doesn’t count when'],
    ['volume', 'Volume'], ['price', 'Price limit'], ['need', 'We can provide']
  ];
  let text = '';

  function runBrief() {
    text = LINES.filter(([k]) => brief[k].value.trim())
      .map(([k, l]) => `${l}: ${brief[k].value.trim()}`).join('\n\n');
    $('briefText').textContent = text || 'Your brief appears here as you type.';
    for (const id of ['briefCopy', 'briefSend']) $(id).disabled = !text;
  }
  brief.addEventListener('input', runBrief);

  function fill(id) {
    const j = jobs[id];
    if (!j) return;
    brief.job.value = j.name;
    for (const k of ['unit', 'counts', 'not', 'need']) brief[k].value = j[k];
    brief.example.value = id;
    runBrief();
  }
  brief.example.addEventListener('change', () => fill(brief.example.value));
  fill(new URLSearchParams(location.search).get('job'));
  runBrief();

  $('briefCopy').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(text);
      $('briefNote').textContent = 'Copied.';
    } catch (e) {
      getSelection().selectAllChildren($('briefText'));
      $('briefNote').textContent = 'Couldn’t copy automatically. The text is selected, so copy it from there.';
    }
  });
  $('briefSend').addEventListener('click', () => {
    try { sessionStorage.setItem('foxraft-brief', text); } catch (e) {}
    location.href = 'index.html#contact';
  });
})();
