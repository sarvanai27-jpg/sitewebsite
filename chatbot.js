/* Sarvan FAQ chatbot: fixed click-through answers plus lead capture. No AI. */
(function () {
  var ACCESS_KEY = '3c4992c0-715d-4dbc-955a-0c54b1bcc755'; // same Web3Forms key as the demo form
  var LOGO = '/logo-mark-white.png';

  /* ---------- Content tree: each node has text and options (label -> next node). ---------- */
  var END = [
    { label: 'Book a demo', next: '@demo' },
    { label: 'Ask something else', next: '@other' },
    { label: '⌂ Home', next: 'start' }
  ];
  function leaf(text) { return { text: text, options: END }; }

  var T = {
    start: {
      text: 'Hi, I’m the Sarvan assistant. What would you like to know?',
      options: [
        { label: 'What does Sarvan do?', next: 'what' },
        { label: 'What can it automate?', next: 'auto' },
        { label: 'Data & security', next: 'sec' },
        { label: 'Pricing', next: 'price' },
        { label: 'Setup & timeline', next: 'setup' },
        { label: 'Book a demo', next: '@demo' },
        { label: 'Other', next: '@other' }
      ]
    },

    /* What Sarvan does */
    what: {
      text: 'Sarvan AI automates Investor Relations busywork: shareholding analysis, meeting notes, analyst tracking, peer intelligence and disclosure prep. It runs every day, and every number links back to its source.',
      options: [
        { label: 'Who is it for?', next: 'what_who' },
        { label: 'How is it different from a CRM?', next: 'what_crm' },
        { label: 'Does it replace my team?', next: 'what_team' },
        { label: 'Back', next: 'start' }
      ]
    },
    what_who: {
      text: 'IR teams at listed companies, along with the CFO office and company secretarial teams who work with them.',
      options: [
        { label: 'Does it suit small and mid caps?', next: 'what_who_size' },
        { label: 'Which exchanges and rules?', next: 'what_who_ex' },
        { label: 'Back', next: 'what' }
      ]
    },
    what_who_size: leaf('Yes. Smaller IR teams often gain the most, because one or two people cover shareholding, meetings, analysts and filings. Sarvan takes the repeat work off their plate.'),
    what_who_ex: leaf('Sarvan is built for Indian listed companies: NSE and BSE filings, SEBI LODR timelines, weekly BENPOS data and broker consensus.'),
    what_crm: {
      text: 'A CRM stores contacts. Sarvan does the work: it reconciles shareholding, drafts meeting notes, tracks consensus and ranks investors to target.',
      options: [
        { label: 'Can it work with our CRM?', next: 'what_crm_int' },
        { label: 'How does investor targeting work?', next: 'what_crm_tgt' },
        { label: 'Back', next: 'what' }
      ]
    },
    what_crm_int: leaf('We can bring in your existing contacts and history from your CRM or spreadsheets during setup. Tell us which tool you use and we will confirm how.'),
    what_crm_tgt: leaf('Sarvan watches which funds are buying your peers and sector, and ranks them as outreach targets, along with the history of past meetings.'),
    what_team: {
      text: 'No. It removes the collating and checking, so your team spends more time with investors. Nothing goes out without a human review.',
      options: [
        { label: 'How does review work?', next: 'what_team_rev' },
        { label: 'How much time does it save?', next: 'what_team_time' },
        { label: 'Back', next: 'what' }
      ]
    },
    what_team_rev: leaf('Sarvan prepares drafts, summaries and checks. Your team reviews and approves them before anything is shared or filed.'),
    what_team_time: leaf('We measure it for you. During discovery we set a baseline for tasks like shareholding updates and meeting prep, then track hours saved against it.'),

    /* What it automates */
    auto: {
      text: 'Pick an area:',
      options: [
        { label: 'Shareholding', next: 'auto_sh' },
        { label: 'Investor meetings', next: 'auto_mt' },
        { label: 'Analysts & consensus', next: 'auto_an' },
        { label: 'Disclosures & filings', next: 'auto_ds' },
        { label: 'Peers & news', next: 'auto_pr' },
        { label: 'Back', next: 'start' }
      ]
    },
    auto_sh: {
      text: 'Weekly shareholding is reconciled automatically: who bought, who sold, category trends and the top movers, explained in plain English.',
      options: [
        { label: 'What data do you need?', next: 'auto_sh_data' },
        { label: 'How often does it update?', next: 'auto_sh_freq' },
        { label: 'Back', next: 'auto' }
      ]
    },
    auto_sh_data: leaf('Your weekly BENPOS files from your registrar (RTA). Public exchange data is added on its own.'),
    auto_sh_freq: leaf('Every time a new BENPOS file arrives, usually weekly. A daily digest lands in your inbox by 7:30 a.m.'),
    auto_mt: {
      text: 'Meeting notes are made on the go: transcribed, summarised and turned into action items, then linked to the investor’s record.',
      options: [
        { label: 'Which meeting types?', next: 'auto_mt_types' },
        { label: 'What happens after a meeting?', next: 'auto_mt_after' },
        { label: 'Back', next: 'auto' }
      ]
    },
    auto_mt_types: leaf('One-on-ones, group meetings, conferences and earnings calls. Tell us how your meetings usually happen and we will show it in the demo.'),
    auto_mt_after: leaf('You get a summary, action items and follow-ups. Sarvan also tracks whether that investor bought or sold in the weeks after.'),
    auto_an: {
      text: 'Analyst reports are read for you, and consensus estimates are tracked as they change.',
      options: [
        { label: 'Can we see estimate changes?', next: 'auto_an_chg' },
        { label: 'How do reports come in?', next: 'auto_an_in' },
        { label: 'Back', next: 'auto' }
      ]
    },
    auto_an_chg: leaf('Yes. Sarvan shows how consensus moved, which analyst changed their view and why, from their own reports.'),
    auto_an_in: leaf('Reports can be forwarded from your inbox or uploaded. Sarvan picks out the key numbers and views.'),
    auto_ds: {
      text: 'Deadlines are flagged and drafts prepared. Your board deck, press release and speech are checked against one record, so the numbers match everywhere.',
      options: [
        { label: 'Do you file for us?', next: 'auto_ds_file' },
        { label: 'Which rules does it follow?', next: 'auto_ds_rules' },
        { label: 'Back', next: 'auto' }
      ]
    },
    auto_ds_file: leaf('No. Sarvan prepares drafts and reminders only. Your team reviews and files them.'),
    auto_ds_rules: leaf('SEBI LODR timelines for exchange intimations, with NSE and BSE filings tracked alongside.'),
    auto_pr: {
      text: 'Peer results, calls and filings are summarised before your morning starts, along with a daily news digest.',
      options: [
        { label: 'Can we pick our peers?', next: 'auto_pr_pick' },
        { label: 'Do we get alerts?', next: 'auto_pr_alert' },
        { label: 'Back', next: 'auto' }
      ]
    },
    auto_pr_pick: leaf('Yes. You choose the peer set, and it can change any time.'),
    auto_pr_alert: leaf('Yes. You get alerts on peer results, filings and big moves, plus the morning digest.'),

    /* Data and security */
    sec: {
      text: 'Built for confidential IR data: role-based access, an audit trail and human review before anything goes out.',
      options: [
        { label: 'Who can see our data?', next: 'sec_who' },
        { label: 'Where is data stored?', next: 'sec_where' },
        { label: 'How do you use our data?', next: 'sec_use' },
        { label: 'Back', next: 'start' }
      ]
    },
    sec_who: leaf('Only the people you give access to, by role. Every action is logged.'),
    sec_where: leaf('We agree on hosting and retention with each client to fit their policies. We cover the details in a security review call.'),
    sec_use: leaf('Your data is used only to run your workflows. Ask us for our data-handling note and we will send it across.'),

    /* Pricing */
    price: {
      text: 'Pricing depends on which workflows you switch on and the size of your team. We share a quote after a short discovery call.',
      options: [
        { label: 'Can we start small?', next: 'price_pilot' },
        { label: 'What affects the price?', next: 'price_drv' },
        { label: 'Get a quote', next: '@demo' },
        { label: 'Back', next: 'start' }
      ]
    },
    price_pilot: leaf('Yes. Most teams start with one workflow, see the return, then add more.'),
    price_drv: leaf('The number of workflows, users and data sources. We keep it simple and agree it upfront.'),

    /* Setup */
    setup: {
      text: 'Set it up once and it runs every day. The steps: discover, connect, automate, measure.',
      options: [
        { label: 'What do you need from us?', next: 'setup_need' },
        { label: 'How long does it take?', next: 'setup_time' },
        { label: 'Does our IT team need to help?', next: 'setup_it' },
        { label: 'Back', next: 'start' }
      ]
    },
    setup_need: leaf('A point person, plus access to your files: BENPOS, meeting notes and analyst reports. We handle the rest.'),
    setup_time: leaf('It depends on the workflows you choose. We give a clear timeline after the discovery call.'),
    setup_it: leaf('We keep it light. Most of the setup is on our side, and we walk your IT team through access and security.')
  };

  // Live content comes from chatbot-tree.json (edited with the flow editor); the tree above is the fallback.
  fetch('/chatbot-tree.json', { cache: 'no-cache' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (j) { if (j && j.start) T = j; })
    .catch(function () {});

  /* ---------- Styles ---------- */
  var css = '' +
    '#sv-chat-btn{position:fixed;right:22px;bottom:22px;z-index:9000;width:60px;height:60px;border-radius:50%;border:0;cursor:pointer;background:#D7263D;box-shadow:0 10px 28px -8px rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;transition:transform .2s}' +
    '#sv-chat-btn:hover{transform:scale(1.07)}#sv-chat-btn img{width:34px;height:34px}' +
    '#sv-chat-btn .x{color:#fff;font:600 26px/1 system-ui,sans-serif}' +
    '#sv-chat-tip{position:fixed;right:94px;bottom:26px;z-index:9000;background:#fff;color:#1E1E1E;font-family:system-ui,-apple-system,Segoe UI,sans-serif;padding:12px 34px 12px 14px;border-radius:14px;border-left:4px solid #D7263D;box-shadow:0 14px 34px -10px rgba(0,0,0,.55);cursor:pointer;white-space:nowrap;opacity:0;transform:translateY(8px);transition:opacity .35s,transform .35s}' +
    '#sv-chat-tip.show{opacity:1;transform:none;animation:svnudge 3.2s ease-in-out 1s infinite}' +
    '#sv-chat-tip b{display:block;font-size:14.5px;font-weight:700;margin-bottom:2px}#sv-chat-tip span{font-size:12.5px;color:#6B665E}' +
    '#sv-chat-tip:after{content:"";position:absolute;right:-8px;bottom:20px;border:8px solid transparent;border-right:0;border-left-color:#fff}' +
    '#sv-chat-tip .cl{position:absolute;top:6px;right:8px;background:none;border:0;color:#9A948A;font-size:16px;line-height:1;cursor:pointer}' +
    '@keyframes svnudge{0%,80%,100%{transform:none}86%{transform:translateY(-4px)}92%{transform:translateY(0)}96%{transform:translateY(-2px)}}' +
    '#sv-chat-btn:before{content:"";position:absolute;inset:0;border-radius:50%;border:2px solid #D7263D;animation:svring 2s ease-out infinite}' +
    '#sv-chat-btn.opened:before{display:none}' +
    '@keyframes svring{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.55);opacity:0}}' +
    '#sv-chat{position:fixed;right:22px;bottom:94px;z-index:9000;width:360px;max-width:calc(100vw - 32px);height:520px;max-height:calc(100vh - 120px);background:#FAF8F4;border-radius:16px;box-shadow:0 24px 60px -20px rgba(0,0,0,.6);display:none;flex-direction:column;overflow:hidden;font-family:system-ui,-apple-system,Segoe UI,sans-serif}' +
    '#sv-chat.open{display:flex}' +
    '#sv-chat .hd{background:#1A1918;color:#fff;padding:12px 14px;display:flex;align-items:center;gap:10px}' +
    '#sv-chat .hd .av{width:32px;height:32px;border-radius:50%;background:#D7263D;display:flex;align-items:center;justify-content:center}#sv-chat .hd .av img{width:20px;height:20px}' +
    '#sv-chat .hd b{display:block;font-size:14px}#sv-chat .hd small{font-size:11.5px;color:#B5AFA5}' +
    '#sv-chat .hd button{background:none;border:0;color:#B5AFA5;font:500 12px system-ui,sans-serif;cursor:pointer}#sv-chat .hd button:hover{color:#fff}' +
    '#sv-chat .hd [data-restart]{margin-left:auto}' +
    '#sv-chat .hd .min{width:28px;height:28px;border-radius:8px;font-size:20px;line-height:1;display:flex;align-items:flex-start;justify-content:center;padding-top:2px}#sv-chat .hd .min:hover{background:rgba(255,255,255,.12)}' +
    '#sv-chat .bd{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:8px}' +
    '#sv-chat .m{max-width:84%;padding:9px 12px;border-radius:14px;font-size:13.5px;line-height:1.45;white-space:pre-wrap}' +
    '#sv-chat .m.b{background:#fff;color:#1E1E1E;border:1px solid #E6E0D6;align-self:flex-start;border-bottom-left-radius:4px}' +
    '#sv-chat .m.u{background:#1A1918;color:#fff;align-self:flex-end;border-bottom-right-radius:4px}' +
    '#sv-chat .ops{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}' +
    '#sv-chat .ops button{background:#fff;border:1px solid #D7263D;color:#A51C30;border-radius:999px;padding:7px 12px;font-size:12.5px;font-weight:600;cursor:pointer}' +
    '#sv-chat .ops button:hover{background:#D7263D;color:#fff}' +
    '#sv-chat .ft{display:none;border-top:1px solid #E6E0D6;padding:10px;gap:8px;background:#fff}#sv-chat .ft.on{display:flex}' +
    '#sv-chat .ft input,#sv-chat .ft textarea{flex:1;border:1px solid #D9D2C6;border-radius:10px;padding:9px 10px;font:13.5px system-ui,sans-serif;outline-color:#D7263D;resize:none}' +
    '#sv-chat .ft button{background:#D7263D;color:#fff;border:0;border-radius:10px;padding:0 14px;font-weight:600;cursor:pointer}' +
    '#sv-chat .err{color:#B42318;font-size:12px;align-self:flex-start}' +
    '#sv-chat .dots{display:inline-flex;gap:3px}#sv-chat .dots i{width:6px;height:6px;border-radius:50%;background:#B5AFA5;animation:svd 1s infinite}#sv-chat .dots i:nth-child(2){animation-delay:.15s}#sv-chat .dots i:nth-child(3){animation-delay:.3s}' +
    '@keyframes svd{0%,100%{opacity:.3}50%{opacity:1}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  /* ---------- Markup ---------- */
  var btn = document.createElement('button');
  btn.id = 'sv-chat-btn'; btn.setAttribute('aria-label', 'Chat with Sarvan');
  btn.innerHTML = '<img src="' + LOGO + '" alt="">';
  var tip = document.createElement('div'); tip.id = 'sv-chat-tip'; tip.innerHTML = '<b>Have a question about Sarvan?</b><span>Get instant answers or book a demo</span><button type="button" class="cl" aria-label="Dismiss">×</button>';
  var box = document.createElement('div'); box.id = 'sv-chat'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', 'Sarvan assistant');
  box.innerHTML =
    '<div class="hd"><span class="av"><img src="' + LOGO + '" alt=""></span><div><b>Sarvan AI</b><small>Usually replies within a day</small></div><button type="button" data-restart>Start over</button><button type="button" class="min" data-min aria-label="Minimise chat" title="Minimise">&#8211;</button></div>' +
    '<div class="bd"></div>' +
    '<form class="ft"><input type="text" autocomplete="off"><button type="submit">Send</button></form>';
  document.body.appendChild(box); document.body.appendChild(btn); document.body.appendChild(tip);
  setTimeout(function () { tip.classList.add('show'); }, 1500);
  tip.addEventListener('click', function (ev) {
    if (ev.target.classList.contains('cl')) { tip.remove(); return; }
    toggle();
  });

  var body = box.querySelector('.bd'), form = box.querySelector('.ft'), input = form.querySelector('input');
  var path = [], lead = {}, step = null, started = false;

  function scroll() { body.scrollTop = body.scrollHeight; }
  function say(text, who) {
    var d = document.createElement('div'); d.className = 'm ' + (who || 'b'); d.textContent = text; body.appendChild(d); scroll(); return d;
  }
  function typing(cb) {
    var d = document.createElement('div'); d.className = 'm b'; d.innerHTML = '<span class="dots"><i></i><i></i><i></i></span>';
    body.appendChild(d); scroll(); setTimeout(function () { d.remove(); cb(); }, 450);
  }
  function clearOps() { [].forEach.call(body.querySelectorAll('.ops'), function (o) { o.remove(); }); }
  function options(list) {
    var w = document.createElement('div'); w.className = 'ops';
    list.forEach(function (o) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = o.label;
      b.onclick = function () { clearOps(); say(o.label, 'u'); go(o.next, o.label); };
      w.appendChild(b);
    });
    body.appendChild(w); scroll();
  }
  function go(id, label) {
    if (label && id !== 'start') path.push(label);
    if (id === 'start') path = [];
    if (id === '@home') { form.classList.remove('on'); step = null; flow = null; id = 'start'; path = []; }
    if (id === '@demo') return startForm('demo');
    if (id === '@other') return startForm('other');
    var n = T[id] || T.start;
    var ops = n.options.slice();
    if (id !== 'start' && !ops.some(function (o) { return o.next === 'start' && o.label !== 'Back'; })) ops.push({ label: '⌂ Home', next: 'start' });
    typing(function () { say(n.text); options(ops); });
  }

  /* ---------- Lead capture ---------- */
  var FLOWS = {
    demo: [
      { key: 'name', ask: 'Great. What’s your name?' },
      { key: 'company', ask: 'Which company are you with?' },
      { key: 'email', ask: 'Your work email?', type: 'email' },
      { key: 'phone', ask: 'Phone number? (optional)', type: 'tel', optional: true }
    ],
    other: [
      { key: 'message', ask: 'Type your question and we will get back to you.' },
      { key: 'name', ask: 'Your name?' },
      { key: 'email', ask: 'Your email, so we can reply?', type: 'email' },
      { key: 'phone', ask: 'Phone number? (optional)', type: 'tel', optional: true }
    ]
  };
  var flow = null, fi = 0;
  function startForm(kind) { flow = kind; fi = 0; lead = { kind: kind }; ask(); }
  function ask() {
    var q = FLOWS[flow][fi];
    typing(function () {
      say(q.ask);
      options(q.optional ? [{ label: 'Skip', next: '@skip' }, { label: '⌂ Home', next: '@home' }] : [{ label: '⌂ Home', next: '@home' }]);
      step = q; input.type = q.type || 'text'; input.value = ''; input.placeholder = q.optional ? 'Type or skip' : 'Type here…';
      form.classList.add('on'); scroll(); input.focus({ preventScroll: true });
    });
  }
  function valid(q, v) {
    if (!v) return q.optional ? '' : 'Please fill this in.';
    if (q.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'That email doesn’t look right.';
    if (q.type === 'tel' && !/^[+\d][\d\s-]{6,16}$/.test(v)) return 'That number doesn’t look right.';
    return '';
  }
  function answer(v) {
    var q = step; var e = valid(q, v);
    var old = body.querySelector('.err'); if (old) old.remove();
    if (e) { var d = document.createElement('div'); d.className = 'err'; d.textContent = e; body.appendChild(d); scroll(); return; }
    clearOps(); if (v) say(v, 'u'); else say('Skip', 'u');
    lead[q.key] = v; fi++; form.classList.remove('on'); step = null;
    if (fi < FLOWS[flow].length) ask(); else submit();
  }
  form.addEventListener('submit', function (ev) { ev.preventDefault(); if (step) answer(input.value.trim()); });
  // "Skip" option on optional questions
  body.addEventListener('click', function (ev) {
    var b = ev.target.closest('.ops button'); if (b && b.textContent === 'Skip' && step) { ev.stopImmediatePropagation(); answer(''); }
  }, true);

  function submit() {
    var sending = say('Sending…');
    var fd = new FormData();
    fd.append('access_key', ACCESS_KEY);
    fd.append('subject', lead.kind === 'demo' ? 'Chatbot: demo request' : 'Chatbot: question');
    fd.append('from_name', 'sarvanai.com chatbot');
    ['name', 'company', 'email', 'phone', 'message'].forEach(function (k) { if (lead[k]) fd.append(k, lead[k]); });
    fd.append('chat_path', path.join(' > ') || '(direct)');
    fetch('https://api.web3forms.com/submit', { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        sending.remove();
        if (j && j.success) {
          say(lead.kind === 'demo' ? 'Thanks, ' + (lead.name || '') + '! We will reach out within one working day to set up your demo.' : 'Thanks! We have your question and will reply by email soon.');
        } else { fail(); }
        options([{ label: '⌂ Home', next: 'start' }]);
      })
      .catch(function () { sending.remove(); fail(); options([{ label: '⌂ Home', next: 'start' }]); });
  }
  function fail() { say('Something went wrong sending that. Please email us at hello@sarvanai.com.'); }

  /* ---------- Open / close ---------- */
  function toggle() {
    var open = box.classList.toggle('open');
    btn.innerHTML = open ? '<span class="x">×</span>' : '<img src="' + LOGO + '" alt="">';
    if (tip.parentNode) tip.remove();
    btn.classList.add('opened');
    if (open && !started) { started = true; go('start'); }
  }
  btn.addEventListener('click', toggle);
  box.querySelector('[data-min]').addEventListener('click', function () { if (box.classList.contains('open')) toggle(); });
  box.querySelector('[data-restart]').addEventListener('click', function () {
    body.innerHTML = ''; form.classList.remove('on'); step = null; flow = null; go('start');
  });
})();
