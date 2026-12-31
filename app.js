"use strict";
/* School English: the study companion for Grades 4-8. No accounts: everything a child does stays on this phone. */
(() => {
  // ---------- words of the page itself ----------
  const T = {
    title: ["إنكليزي المدرسة", "School English"], inst: ["مركز سكيلز، كربلاء", "Skills Language Institute, Karbala"],
    which: ["بأي صف أنت؟", "Which grade are you in?"], sub: ["من كتابك المدرسي: كلمات، قواعد، قصص، وامتحانات تدريب. مجاناً وبدون تسجيل.", "From your school book: words, grammar, stories and practice exams. Free, no sign-up."],
    todayT: ["درس اليوم", "Today"], startT: ["ابدأ درس اليوم", "Start today's lesson"], contT: ["أكمل درس اليوم", "Continue"], doneT: ["أنهيت درس اليوم. أحسنت!", "Today's lesson is done. Well done!"],
    more: ["أريد درساً آخر", "One more, please"], units: ["يونتات كتابك", "Your units"], unit: ["يونت", "Unit"],
    exam: ["امتحان تدريبي", "Practice exam"], examS: ["ورقة كاملة تتصحح فوراً", "A full paper, marked at once"], errs: ["دفتر الأخطاء", "Mistakes notebook"], errsNone: ["فارغ. أحسنت!", "Empty. Well done!"],
    dict: ["القاموس", "Dictionary"], dictS: ["ابحث بالإنكليزي أو العربي", "Search in English or Arabic"], par: ["للأهل", "For parents"], parS: ["كيف تساعدون طفلكم", "How to help your child"],
    change: ["غيّر موعد الامتحان أو اليونتات", "Change the date or the units"], set: ["الإعدادات", "Settings"], date: ["متى امتحان الإنكليزي؟", "When is the English exam?"], upto: ["الامتحان من يونت 1 إلى يونت:", "The exam covers Unit 1 to Unit:"],
    grade: ["الصف", "Grade"], save: ["حفظ", "Save"], next: ["التالي", "Next"], check: ["صحّح", "Check"], again: ["مرة ثانية", "Again"], back: ["رجوع", "Back"], finish: ["إنهاء", "Finish"],
    right: ["أحسنت!", "Well done!"], wrong: ["ليست هذه", "Not this one"], write: ["اكتبها في الامتحان هكذا:", "In the exam, write it like this:"],
    pWords: ["كلمات", "Words"], pGram: ["قواعد", "Grammar"], pBook: ["من كتابك", "From your book"], pRead: ["قطعة خارجية", "New reading"], pSpell: ["إملاء وعلامات", "Spelling and marks"], pSent: ["جمل ومفردات", "Sentences"], pWrite: ["كتابة", "Writing"],
    test: ["اختبر نفسك", "Test yourself"], open: ["افتح كتابك على صفحة", "Open your book at page"], tapAr: ["اضغط على أي جملة لترى معناها", "Tap a sentence to see its meaning"], tapW: ["الكلمات المنقّطة: اضغط عليها لترى معناها", "Tap a dotted word to see its meaning"],
    trap: ["انتبه!", "Watch out!"], mean: ["أرِني المعنى بالعربي", "Show the Arabic"], listen: ["استمع", "Listen"], learnW: ["تعلّم الكلمات أولاً", "Learn the words first"],
    whichPic: ["ما هذه؟", "What is this?"], hear: ["اسمع واختر الكلمة", "Listen and choose the word"], meanQ: ["أي كلمة تعني:", "Which word means:"], spellQ: ["رتّب الحروف", "Spell the word"],
    orderQ: ["رتّب الكلمات واصنع جملة", "Put the words in order"], bankQ: ["ضع كل كلمة في مكانها", "Put each word in its place"], matchQ: ["اختر لكل جملة جوابها", "Match each line with its answer"], oddQ: ["أي كلمة لا تنتمي للمجموعة؟", "Odd one out"], pairQ: ["انظر إلى المثال ثم أكمل", "Look at the example, then complete"], punctQ: ["صحّح الجملة: حروف كبيرة وعلامات", "Correct the sentence: capitals and marks"],
    fixHow: ["اضغط على الكلمة ليصير حرفها الأول كبيراً. للفاصلة: اضغط , ثم الكلمة التي قبلها.", "Tap a word to give it a capital letter. For a comma: tap , and then the word before it."], endM: ["آخر الجملة:", "End mark:"],
    scope: ["الورقة من أي يونتات؟", "Which units are on the paper?"], begin: ["ابدأ الورقة", "Start the paper"], hand: ["سلّم الورقة", "Hand in the paper"], five: ["أجب عن 5 فقط", "Answer 5 only"], left: ["بقي عليك", "Still to do:"],
    paperNote: ["ورقة تدريب على شكل الامتحان المعروف. ورقة مدرستك قد تختلف قليلاً.", "A practice paper in the usual exam shape. Your school's paper may differ a little."], onPaper: ["الكتابة: اكتبها بدفترك، ثم اطلب من أحد أن يقرأها.", "Writing: do it in your notebook, then ask someone to read it."],
    result: ["النتيجة", "Result"], fix: ["أصلح أخطائي الآن", "Fix my mistakes now"], share: ["أرسل النتيجة لأهلك", "Send the result to your family"], another: ["ورقة جديدة", "A new paper"], see: ["شاهد الورقة مصححة", "See the marked paper"], home: ["الصفحة الرئيسية", "Home"],
    toNote: ["الأسئلة التي أخطأت بها صارت في دفتر الأخطاء، وترجع إليك حتى تتقنها.", "The questions you missed are in your mistakes notebook. They come back until you know them."],
    errHow: ["كل سؤال أخطأت به يرجع إليك في يوم آخر. إذا أجبت عنه صح في يومين مختلفين، يخرج من الدفتر.", "Every question you missed comes back on another day. Right on two different days, and it leaves the notebook."], errDue: ["صحّح أخطاء اليوم", "Fix today's mistakes"], errLater: ["موعد هذه الأسئلة غداً أو بعده، ويمكنك أن تتدرب عليها الآن أيضاً.", "These questions come back tomorrow or later. You can practise them now too."], errNow: ["تدرّب عليها الآن", "Practise them now"], one: ["أجب عن سؤال واحد على الأقل", "Answer at least one question first"],
    night: ["مراجعة ليلة الامتحان", "The night before"], nightS: ["أهم ما في كتابك في صفحة واحدة", "The most important things on one page"], nightHow: ["قل الجواب بصوتك أولاً، ثم اضغط على السؤال لتتأكد.", "Say the answer first. Then tap the question to check."], nText: ["أسئلة نصوص كتابك", "Questions on your book's texts"], nMarks: ["علامات الترقيم", "Punctuation"], nWrite: ["موضوعات الكتابة", "Writing topics"], nEnd: ["جهّز قلمين ومسطرة، ونم مبكراً. وفي الامتحان اقرأ كل سؤال مرتين، وابدأ بما تعرفه.", "Put two pens in your bag and go to bed early. In the exam, read each question twice and start with the ones you know."],
    held: ["ورقتك لم تنتهِ بعد، وإجاباتك محفوظة ما دامت الصفحة مفتوحة.", "Your paper is not finished. Your answers are kept while this page is open."], goOn: ["أكمل ورقتك", "Go on with your paper"],
    copy: ["اضغط على الكلمات الملوّنة لتغيّرها، ثم اكتب الفقرة بدفترك من ذاكرتك.", "Tap the coloured words to change them. Then write the paragraph in your notebook from memory."], wrote: ["كتبتها بدفتري", "I wrote it in my notebook"], checkL: ["قبل أن تنتهي:", "Before you finish:"], c1: ["كل جملة تبدأ بحرف كبير", "Every sentence starts with a capital"], c2: ["كل جملة تنتهي بنقطة", "Every sentence ends with a full stop"], c3: ["الأسماء وكلمة I بحرف كبير", "Names and I have a capital"],
    off: ["لم تصل الصفحة. تأكد من الإنترنت ثم حاول مرة ثانية.", "The page did not load. Check the internet and try again."], retry: ["حاول مرة ثانية", "Try again"], not: ["صفحة تدريب مستقلة من مركز سكيلز لتدريب اللغات، وليست موقعاً رسمياً لوزارة التربية.", "An independent practice page by Skills Language Institute. Not an official Ministry of Education site."],
    none: ["هذه الكلمة ليست في قاموسنا.", "This word is not in our dictionary."], ask: ["أسئلة من امتحانات حقيقية", "Questions from real exams"], askHow: ["ابحث عن أجوبتها في قصة كتابك.", "Find the answers in the story in your book."], readIt: ["قرأت القصة في كتابي", "I have read the story in my book"], nb: ["لم نرَ هذه القصة في طبعتك الجديدة. كتبنا هذا الملخص من أوراق امتحانات وملخصات منشورة، فاقرأ القصة في كتابك أولاً، وإذا اختلف شيء فالصحيح ما في كتابك.", "We have not seen this story in your new edition. This summary comes from exam papers and published study notes, so read the story in your book first. If anything is different, your book is right."], new8: ["طبعة كتابك جديدة هذه السنة، ولم نرَ منها كاملاً إلا اليونت 1. في اليونتات 2 إلى 5 نكتب رقم الدرس بدل رقم الصفحة، وبعض الدروس الجديدة لم نُضفها بعد. إذا اختلف شيء فالصحيح ما في كتابك.", "Your book is a new edition this year, and we have seen only Unit 1 of it in full. In Units 2 to 5 we give the lesson instead of the page, and a few new lessons are not here yet. If anything is different, your book is right."], soon: ["اليونتات 6 إلى 8 تُضاف قبل بداية الفصل الثاني.", "Units 6 to 8 are added before the second term starts."],
  };
  const GN = { 4: ["الرابع الابتدائي", "Fourth Primary"], 5: ["الخامس الابتدائي", "Fifth Primary"], 6: ["السادس الابتدائي", "Sixth Primary"], 7: ["الأول المتوسط", "First Intermediate"], 8: ["الثاني المتوسط", "Second Intermediate"] };
  // The units wear the colours they have in the child's own book.
  const COL = { 4: ["#1f8f4d", "#c93f7c", "#b98a00", "#a96a1c", "#b0403a", "#a4458f", "#6a4a94", "#3f83a8"], 5: ["#1f8f4d", "#7a4fa3", "#b38a00", "#c07c10", "#d1552b", "#cf5a9b", "#4d4f97", "#12869a"], 6: ["#17944a", "#d6418a", "#d9812a", "#8d68ae", "#6fa51f", "#d1492a", "#b98a00", "#149079"], 7: ["#2e8f4d", "#5f9a45", "#b98a1f", "#c9762b", "#c1554a", "#c65aa4", "#7f5fae", "#2f96a0"], 8: ["#0f9246", "#63a532", "#b99700", "#d68a1a", "#d96a22", "#c955a0", "#6b70b6", "#159a98"] };
  const EXAM = { 4: "2027-02-01", 5: "2027-02-01", 6: "2027-02-01", 7: "2027-01-27", 8: "2027-01-27" }; // Ministry of Education, 21 Dec 2026
  const SITE = "https://skills-institute.vercel.app/school/", WA = "9647712084478";

  // ---------- small helpers ----------
  const KEY = "school-english";
  let S = { g: 0, lang: "ar", per: {} };
  try { S = Object.assign(S, JSON.parse(localStorage.getItem(KEY) || "{}")); } catch (e) { /* a private window: nothing is kept */ }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* full or blocked */ } };
  const P = () => S.per[S.g] || (S.per[S.g] = { exam: "", upto: 0, done: {}, err: {}, days: {}, papers: [] });
  const t = (k) => T[k][S.lang === "en" ? 1 : 0];
  const main = document.querySelector("main"), top = document.querySelector(".top"), body = document.body;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const el = (html) => { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; };
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const hash = (s) => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0; return h.toString(36); };
  const day = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const plus = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return day(d); };
  const between = (a, b) => Math.round((Date.parse(b + "T12:00:00") - Date.parse(a + "T12:00:00")) / 864e5);
  const nAr = (n, one, two, few, many) => (n === 1 ? one : n === 2 ? two : n >= 3 && n <= 10 ? `${n} ${few}` : `${n} ${many}`);
  const nDays = (n) => (S.lang === "en" ? `${n} day${n === 1 ? "" : "s"}` : nAr(n, "يوم واحد", "يومان", "أيام", "يوماً"));
  const nSteps = (n) => (S.lang === "en" ? `${n} lesson${n === 1 ? "" : "s"}` : nAr(n, "درس واحد", "درسان", "دروس", "درساً"));
  const nQ = (n) => (S.lang === "en" ? `${n} question${n === 1 ? "" : "s"}` : nAr(n, "سؤال واحد", "سؤالان", "أسئلة", "سؤالاً"));
  const enIf = (s) => (/[\u0600-\u06ff]/.test(s) ? "" : " en");
  const I = {
    back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>',
    say: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.500 8.500 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
    tick: '<svg viewBox="0 0 28 28" fill="none" stroke="#c8202b" stroke-width="3.2" stroke-linecap="round" aria-hidden="true"><path d="M5 15c3 2 5 5 6 8C13 15 18 8 25 4"/></svg>',
    ring: '<svg viewBox="0 0 200 158" fill="none" stroke="#c8202b" stroke-width="5" stroke-linecap="round" aria-hidden="true"><path d="M150 22C104 2 34 18 16 68c-16 46 38 78 92 74 58-4 88-46 72-84C166 26 118 8 72 22"/></svg>',
  };

  // Sums only: which grade, which part, no name and no phone number. Lets the institute see what is used.
  const count = (e, u, s) => { try { if (/vercel\.app$/.test(location.hostname)) fetch("/api/school/count", { method: "POST", keepalive: true, headers: { "content-type": "application/json" }, body: JSON.stringify({ e, g: S.g || 0, u: u || 0, s: s == null ? null : s }) }).catch(() => {}); } catch (x) { /* never in the child's way */ } };

  // ---------- sound: one thing at a time ----------
  const audio = new Audio();
  const quiet = () => { audio.pause(); if (window.speechSynthesis) speechSynthesis.cancel(); };
  const playWord = (w) => { quiet(); audio.src = `s/${w.f}.mp3`; audio.play().catch(() => {}); };
  const voice = () => { const v = window.speechSynthesis ? speechSynthesis.getVoices().filter((x) => /^en/i.test(x.lang)) : []; return v.find((x) => /en[-_]GB/i.test(x.lang)) || v[0]; };
  if (window.speechSynthesis) speechSynthesis.getVoices();
  const speak = (text) => { const v = voice(); if (!v) return; quiet(); for (const s of text.match(/[^.!?]+[.!?]+"?|[^.!?]+$/g) || [text]) { const u = new SpeechSynthesisUtterance(s.trim()); u.voice = v; u.lang = v.lang; u.rate = 0.85; speechSynthesis.speak(u); } };

  // ---------- the book of one grade ----------
  let D = null, DICT = null, ITEMS = null;
  async function load(g) {
    if (D && D.g === g) return D;
    const r = await fetch(`d/g${g}.json`); if (!r.ok) throw new Error(r.status);
    D = await r.json(); DICT = new Map(); ITEMS = new Map();
    for (const U of D.units) {
      for (const w of U.words) { w.u = U.u; const k = w.w.toLowerCase(); if (!DICT.has(k)) DICT.set(k, w); }
      U.parts = parts(U);
      for (const p of U.parts) for (const it of p.items) ITEMS.set(it.id, it);
    }
    return D;
  }
  const unitOf = (u) => D.units.find((x) => x.u === u);
  const last = () => D.units[D.units.length - 1].u;
  const upto = () => Math.min(P().upto || 4, last());
  const examDay = () => P().exam || EXAM[S.g];

  /** Which of the two books, and where: "20-21" the book's pages, "AB 22-23" the Activity Book's, "33 + Activity Book 54-55" both, "Lesson 3" a lesson. */
  const place = (p, long) => {
    const en = S.lang === "en", N = (x) => `<span class="en">${esc(x)}</span>`, [main1, extra] = p.split(" + Activity Book "), ab = /^AB /.test(p), n = main1.replace(/^AB /, "");
    const also = extra ? (en ? `, Activity Book p. ${N(extra)}` : `، وكتاب النشاط ص ${N(extra)}`) : "";
    if (!/^\d/.test(n)) return long ? (en ? `In your book: ${N(n)}` : `في كتابك: ${N(n)}`) : N(n);
    if (long) return (en ? `Open your ${ab ? "Activity Book" : "book"} at page ${N(n)}` : `افتح ${ab ? "كتاب النشاط" : "كتابك"} على صفحة ${N(n)}`) + also;
    return (en ? `${ab ? "Activity Book " : ""}p. ${N(n)}` : `${ab ? "كتاب النشاط " : ""}ص ${N(n)}`) + also;
  };
  function mc(U, kind, x, extra) { return Object.assign({ id: `${U.u}${kind}${hash((x.q || "") + (x.a || "") + (x.b || "") + x.o.join())}`, u: U.u, kind, type: "mc", q: x.q, o: x.o, a: x.a, why: x.why, m: x.m }, extra); }
  function parts(U) {
    const out = [], size = 7, W = U.words, n = Math.max(1, Math.round(W.length / size));
    for (let i = 0; i < n; i++) {
      const set = W.slice(Math.floor((i * W.length) / n), Math.floor(((i + 1) * W.length) / n));
      out.push({ id: `${U.u}w${i}`, u: U.u, kind: "w", name: `${t("pWords")} ${i + 1}`, line: set.slice(0, 3).map((w) => w.w).join(", ") + "…", words: set, items: set.flatMap((w) => wordItems(U, w)) });
    }
    U.gram.forEach((p, i) => out.push({ id: `${U.u}g${i}`, u: U.u, kind: "g", name: `${t("pGram")} ${i + 1}`, line: p.t, gram: p, items: p.q.map((x) => mc(U, "g", x)) }));
    U.book.forEach((b, i) => out.push({ id: `${U.u}b${i}`, u: U.u, kind: "b", name: t("pBook"), line: b.t, page: b.p, book: b, items: b.q.map((x) => mc(U, b.story ? "s" : "b", x, { from: b.t, page: b.p })) }));
    out.push({ id: `${U.u}r`, u: U.u, kind: "r", name: t("pRead"), line: U.read.t, read: U.read, items: U.read.q.map((x) => mc(U, "r", x, { read: U.read, proof: x.proof })) });
    const sp = U.pairs.map((x) => ({ id: `${U.u}p${hash(x.a + x.b)}`, u: U.u, kind: "p", type: "mc", ask: t("pairQ"), q: `${x.a}\n${x.b}`, o: x.o, a: x.a_, why: x.why, m: x.b.replace("____", x.o[x.a_]) }));
    const pu = U.punct.map((s) => ({ id: `${U.u}x${hash(s)}`, u: U.u, kind: "x", type: "punct", s, m: s }));
    out.push({ id: `${U.u}p`, u: U.u, kind: "p", name: t("pSpell"), line: "Aa . ? !", items: sp.concat(pu) });
    const od = U.odd.map((x) => ({ id: `${U.u}o${hash(x.o.join())}`, u: U.u, kind: "o", type: "mc", ask: t("oddQ"), q: "", o: x.o, a: x.a, why: x.why, four: 1 }));
    const or = U.order.map((x) => ({ id: `${U.u}d${hash(x.s)}`, u: U.u, kind: "d", type: "order", s: x.s, acc: x.acc || [], m: x.s }));
    const bk = { id: `${U.u}k`, u: U.u, kind: "k", type: "bank", ask: t("bankQ"), rows: U.box };
    const ma = { id: `${U.u}m`, u: U.u, kind: "m", type: "bank", match: 1, ask: t("matchQ"), rows: U.match };
    out.push({ id: `${U.u}o`, u: U.u, kind: "o", name: t("pSent"), line: "a b c → ✓", items: [bk].concat(or, [ma], od) });
    out.push({ id: `${U.u}z`, u: U.u, kind: "z", name: t("pWrite"), line: U.write.t, write: U.write, items: [] });
    return out;
  }
  function wordItems(U, w) {
    const same = U.words.filter((x) => x !== w), out = [], opts = (list) => { const o = [w.w].concat(shuffle(list).slice(0, 3).map((x) => x.w)); return { o, a: 0 }; };
    const base = { u: U.u, kind: "w", type: "mc", word: w, why: `${w.w}: ${w.ar}`, m: w.ex };
    if (w.p) out.push(Object.assign({ id: `${U.u}wp${hash(w.w)}`, ask: t("whichPic"), q: "", pic: w }, base, opts(same.filter((x) => x.ar !== w.ar && x.p !== w.p)), { four: 1 }));
    if (w.f) out.push(Object.assign({ id: `${U.u}wh${hash(w.w)}`, ask: t("hear"), q: "", hear: w }, base, opts(same), { four: 1 }));
    out.push(Object.assign({ id: `${U.u}wm${hash(w.w)}`, ask: t("meanQ"), q: w.en }, base, opts(same.filter((x) => x.ar !== w.ar)), { four: 1 }));
    if (/^[a-z]{3,9}$/.test(w.w)) out.push(Object.assign({ id: `${U.u}ws${hash(w.w)}` }, base, { type: "spell", s: w.w }));
    return out;
  }

  // ---------- progress ----------
  const isDone = (p) => (P().done[p.id] || 0) >= 1;
  const scopeParts = () => D.units.filter((U) => U.u <= upto()).flatMap((U) => U.parts);
  const due = () => Object.entries(P().err).filter(([id, e]) => e.due <= day() && ITEMS.has(id)).map(([id]) => ITEMS.get(id));
  function mark(it, ok) {
    const E = P().err, e = E[it.id], d = day();
    if (it.type === "bank") return;
    if (!ok) E[it.id] = { n: 0, due: plus(1), at: d };
    else if (e && e.due <= d) { if (e.n >= 1) delete E[it.id]; else { e.n = 1; e.due = plus(3); e.at = d; } }
    save();
  }
  function finishPart(p, score) { P().done[p.id] = (P().done[p.id] || 0) + 1; P().days[day()] = (P().days[day()] || 0) + 1; const T0 = P().plan; if (T0 && T0.d === day() && !T0.ok.includes(p.id)) T0.ok.push(p.id); save(); count("part", p.u, score); }
  /** Too many lessons for the days left? Four a day, with the last day kept for revision, is the most a child is asked. */
  const short = (left) => { const n = between(day(), examDay()); return n >= 0 && left > 4 * Math.max(1, n - 1); };
  /** What is still to do, in the book's order; when time is short, what the exam asks most comes first. */
  function todo() {
    const l = scopeParts().filter((p) => !isDone(p)); if (!short(l.length)) return l;
    const q = (k) => l.filter((p) => k.includes(p.kind)), a = q("b"), b = q("g"), c = q("poz"), out = [];
    while (a.length + b.length + c.length) for (const x of [a, b, a, c]) if (x.length) out.push(x.shift());
    return out.concat(q("w"), q("r"));
  }
  /** Lessons a day: enough to finish the day before the exam, one to four; two a day once the exam is over. */
  const pace = (left) => { const days = between(day(), examDay()); return days < 0 ? 2 : Math.min(4, Math.max(1, Math.ceil(left / Math.max(1, days - 1)))); };
  /** Today's lesson: old mistakes first, then as many new steps as the days left ask for (one to four). */
  function plan() {
    const pr = P(), d = day();
    if (pr.plan && pr.plan.d === d && pr.plan.upto === upto() && pr.plan.exam === examDay()) return pr.plan;
    const left = todo(), n = left.length ? pace(left.length) : 0, ids = left.slice(0, n).map((p) => p.id);
    pr.plan = { d, upto: upto(), exam: examDay(), ids, ok: [], fix: due().length > 0 }; save(); return pr.plan;
  }

  // On the English side the Arabic notes still read from right to left.
  new MutationObserver(() => { if (S.lang === "en") main.querySelectorAll("*").forEach((e) => { if (!e.dir && [...e.childNodes].some((n) => n.nodeType === 3 && /[\u0600-\u06ff]/.test(n.data))) { e.dir = "rtl"; e.lang = "ar"; } }); }).observe(main, { childList: true, subtree: true });

  // ---------- the frame ----------
  let cleanup = null;
  function screen(title, sub, html, opt = {}) {
    quiet(); if (cleanup) { cleanup(); cleanup = null; } const pop = document.querySelector(".pop"); if (pop) pop.remove();
    document.documentElement.lang = S.lang; document.documentElement.dir = S.lang === "en" ? "ltr" : "rtl";
    top.innerHTML = `<div>${opt.back ? `<button data-back aria-label="${t("back")}" style="${S.lang === "en" ? "transform:scaleX(-1)" : ""}">${I.back}</button>` : '<img class="logo" style="width:66px;object-fit:contain" src="logo.svg" alt="Skills">'}<h1>${title}${sub ? `<small>${sub}</small>` : ""}</h1><button data-lang lang="${S.lang === "en" ? "ar" : "en"}">${S.lang === "en" ? "ع" : "EN"}</button></div>${opt.bar == null ? "" : `<div class="bar"><i style="width:${opt.bar}%"></i></div>`}`;
    main.innerHTML = html; const f = document.querySelector(".foot"); if (f) f.remove();
    if (opt.foot) body.append(el(`<div class="foot">${opt.foot}</div>`));
    top.querySelector("[data-lang]").onclick = () => { S.lang = S.lang === "en" ? "ar" : "en"; save(); const g = S.g; D = null; g ? load(g).then(route, fail) : route(); };
    const b = top.querySelector("[data-back]"); if (b) b.onclick = opt.back;
    if (!opt.keep) scrollTo(0, 0);
  }
  const go = (h) => { if (location.hash === h) route(); else location.hash = h; };
  const home = () => go("#home");
  const on = (sel, fn, root = document) => root.querySelectorAll(sel).forEach((x) => { x.onclick = () => fn(x); });
  const fail = () => { screen(t("title"), "", `<p>${t("off")}</p><div class="stack"><button class="go" id="r">${t("retry")}</button></div>`); document.getElementById("r").onclick = route; };

  // ---------- pages ----------
  function door() {
    screen(t("title"), t("inst"), `<div class="door"><h2>${t("which")}</h2><p>${t("sub")}</p></div><div class="grades">${[4, 5, 6, 7, 8].map((g) => `<button data-g="${g}"><b>${g}</b><span>${GN[g][S.lang === "en" ? 1 : 0]}<small>${S.lang === "en" ? `Grade ${g}` : `English for Iraq`}</small></span></button>`).join("")}</div>${foot()}`);
    on("[data-g]", (b) => { S.g = +b.dataset.g; save(); count("grade"); if (location.hash === "#home") route(); else home(); });
  }
  const foot = () => `<footer><p>${t("not")}</p><p dir="ltr">Pictures, word recordings and dictionary: <a href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>, Word Atlas contributors (modified).</p></footer>`;

  const hasPaper = () => S.g > 6; // the paper's shape is wrong for Grades 4 to 6 (31 Dec 2026)
  function homePage() {
    const pr = P(), d = day(), n = between(d, examDay()), pl = plan(), left = scopeParts().filter((p) => !isDone(p)).length, fixes = due().length, days = Math.max(0, n);
    const steps = pl.ids.map((id) => scopeParts().find((p) => p.id === id)).filter(Boolean), fixDone = pl.fix && !fixes, all = steps.every((p) => pl.ok.includes(p.id)) && !fixes;
    const dt = new Date(examDay() + "T12:00:00").toLocaleDateString(S.lang === "en" ? "en-GB" : "ar-IQ-u-nu-latn", { weekday: "long", day: "numeric", month: "long" });
    const dots = days > 0 && days <= 45 ? `<div class="days" aria-hidden="true">${Array.from({ length: Math.min(45, days + Object.keys(pr.days).filter((x) => x < d).length + 1) }, (_, i, a) => { const back = Object.keys(pr.days).filter((x) => x < d).length; const cls = i < back ? "d" : i === back ? (pr.days[d] ? "d t" : "t") : ""; return `<i class="${cls}"></i>`; }).join("")}</div>` : "";
    const head = n > 0 ? `<div class="count"><span class="n">${n}</span><p>${S.lang === "en" ? `${n === 1 ? "day" : "days"} to your mid-year exam` : `${n === 1 ? "يوم" : n === 2 ? "يومان" : n <= 10 ? "أيام" : "يوماً"} على امتحان نصف السنة`}<small>${P().exam ? "" : S.lang === "en" ? "Exams start: " : "تبدأ الامتحانات: "}${dt}</small></p>${dots}<button id="set">${t("change")}</button></div>`
      : n === 0 ? `<div class="count"><span class="n">✓</span><p>${S.lang === "en" ? "Exam day! Read each question twice. Answer the ones you know first." : "اليوم الامتحان! اقرأ كل سؤال مرتين، وابدأ بما تعرفه."}</p><button id="set">${t("change")}</button></div>`
      : `<div class="count"><p style="grid-column:1/-1">${S.lang === "en" ? "Set the date of your next English test." : "اكتب موعد امتحانك القادم بالإنكليزي."}</p><button id="set">${t("change")}</button></div>`;
    const eve = n === 0 || n === 1, each = pace(left), why = eve ? (S.lang === "en" ? "No new lessons now. Go through the revision page, then rest." : "لا تبدأ درساً جديداً الآن. مرّ على صفحة المراجعة، ثم استرح.") : short(left) ? (S.lang === "en" ? `${nDays(n)} and ${nSteps(left)} left: not enough time for all of them. The most important come first: your book's texts, grammar, spelling and writing. Do ${nSteps(each)} a day, and don't worry about the rest.` : `أمامك ${nDays(n)} و${nSteps(left)}، والوقت لا يكفي لها كلها. وضعنا لك الأهم أولاً: نصوص كتابك والقواعد والإملاء والكتابة. أنجز ${nSteps(each)} كل يوم، ولا تقلق مما يبقى.`) : left ? (S.lang === "en" ? `${nSteps(left)} left${n >= 0 ? " for the exam" : ""}. ${nSteps(each)} a day is enough.` : `بقي ${nSteps(left)}${n >= 0 ? " للامتحان" : ""}. ${each > 2 ? "تكفيك" : "يكفيك"} ${nSteps(each)} كل يوم.`) : !hasPaper() ? (S.lang === "en" ? "You have done every lesson for the exam." : "أكملت كل دروس الامتحان.") : S.lang === "en" ? "You have done every lesson for the exam. Now do practice papers." : "أكملت كل دروس الامتحان. الآن تدرّب على ورقة كاملة.";
    const row = (id, ok, a, b, enB) => `<li><button data-s="${id}"><span class="tick${ok ? " d" : ""}">${ok ? I.tick : ""}</span><span>${a}<small class="${enB ? "en" : ""}" style="${enB && S.lang !== "en" ? "text-align:right" : ""}">${b}</small></span></button></li>`;
    screen(GN[S.g][S.lang === "en" ? 1 : 0], t("title"), `${head}
      <h2>${eve ? t("night") : t("todayT")}</h2><p class="soft">${why}</p>${eve ? `<div class="stack"><button class="go" data-h="#night">${t("night")}</button></div>` : `<ul class="today">${pl.fix ? row("fix", fixDone, t("errs"), fixDone ? "✓" : nQ(fixes)) : ""}${steps.map((p) => row(p.id, pl.ok.includes(p.id), `${t("unit")} ${p.u}: ${p.name}`, esc(p.line), 1)).join("")}</ul>
      <div class="stack">${all ? `${steps.length ? `<p class="cheer">${t("doneT")}</p>` : ""}<button class="${left ? "alt" : "go"}" id="more">${left ? t("more") : hasPaper() ? t("exam") : t("night")}</button>` : `<button class="go" id="start">${pl.ok.length ? t("contT") : t("startT")}</button>`}</div>`}
      <div class="grid2">${hasPaper() ? `<button class="tile paper" data-h="#exam">${t("exam")}<small>${pr.papers.length ? `${S.lang === "en" ? "Your best" : "أفضل نتيجة"}: ${Math.max(...pr.papers.map((x) => x.pc))}%` : t("examS")}</small></button>` : ""}<button class="tile" data-h="#errors">${t("errs")}<small>${Object.keys(pr.err).length ? nQ(Object.keys(pr.err).length) : t("errsNone")}</small></button><button class="tile" data-h="#dict">${t("dict")}<small>${t("dictS")}</small></button><button class="tile" data-h="#parents">${t("par")}<small>${t("parS")}</small></button>${eve ? "" : `<button class="tile wide" data-h="#night">${t("night")}<small>${t("nightS")}</small></button>`}</div>
      <h2>${t("units")}</h2>${D.units.map((U) => { const k = U.parts.filter(isDone).length; return `<button class="unit" data-h="#u${U.u}" style="--u:${COL[S.g][U.u - 1]}"><span class="no">${U.u}</span><span><b class="en">${esc(U.t)}</b><small>${esc(U.ta)}</small></span><span class="pc">${k === U.parts.length ? I.tick.replace("<svg", '<svg width="28"') : `${k}/${U.parts.length}`}</span></button>`; }).join("")}
      ${S.g === 8 ? `<p class="soft" style="margin-top:.8rem">${t("new8")}</p>` : ""}
      ${last() < 8 ? `<p class="soft" style="margin-top:.8rem">${t("soon")}</p>` : ""}${foot()}`);
    on("[data-h]", (b) => go(b.dataset.h)); on("[data-s]", (b) => (b.dataset.s === "fix" ? go("#errors") : go(`#p${b.dataset.s}`)));
    document.getElementById("set").onclick = () => go("#set");
    const st = document.getElementById("start"), mo = document.getElementById("more");
    if (st) st.onclick = () => { if (fixes) return fixNow(); const p = steps.find((x) => !pl.ok.includes(x.id)); go(`#p${p.id}`); };
    if (mo) mo.onclick = () => { const p = todo()[0]; p ? go(`#p${p.id}`) : go(hasPaper() ? "#exam" : "#night"); };
    count("open");
  }

  function settings() {
    let up = upto();
    screen(t("set"), GN[S.g][S.lang === "en" ? 1 : 0], `<label class="f" for="d">${t("date")}</label><input class="find" id="d" type="date" value="${examDay()}" min="${day()}"><p class="soft">${S.lang === "en" ? "Mid-year exams start on 1 February for primary and 27 January for intermediate (Ministry of Education, 21 December 2026). Your school's timetable gives the day of the English exam." : "تبدأ امتحانات نصف السنة يوم 1 شباط للابتدائية و27 كانون الثاني للمتوسطة (وزارة التربية، 21 كانون الأول 2026). يوم الإنكليزي تجده في جدول مدرستك."}</p>
      <label class="f">${t("upto")}</label><div class="seg">${D.units.map((U) => `<button data-u="${U.u}" class="${U.u === up ? "on" : ""}">${U.u}</button>`).join("")}</div>
      <label class="f">${t("grade")}</label><div class="seg">${[4, 5, 6, 7, 8].map((g) => `<button data-g="${g}" class="${g === S.g ? "on" : ""}">${g}</button>`).join("")}</div>`, { back: home, foot: `<button class="go" id="ok">${t("save")}</button>` });
    let g = S.g; on("[data-u]", (b) => { up = +b.dataset.u; document.querySelectorAll("[data-u]").forEach((x) => x.classList.toggle("on", x === b)); });
    on("[data-g]", (b) => { g = +b.dataset.g; document.querySelectorAll("[data-g]").forEach((x) => x.classList.toggle("on", x === b)); });
    document.getElementById("ok").onclick = () => { const v = document.getElementById("d").value; P().upto = up; if (v && v !== EXAM[S.g]) P().exam = v; else P().exam = ""; if (g !== S.g) live = null; S.g = g; save(); home(); };
  }

  function unitPage(u) {
    const U = unitOf(u); if (!U) return home();
    screen(`<span class="en">${esc(U.t)}</span>`, `${t("unit")} ${u} · ${esc(U.ta)}`, `<div style="--u:${COL[S.g][u - 1]}"><span class="pages">${place(U.pb, 1)}</span><div class="stack" style="margin-top:0">${U.parts.map((p) => `<button class="row" data-s="${p.id}"><span class="tick${isDone(p) ? " d" : ""}">${isDone(p) ? I.tick : ""}</span><span>${p.name}${p.page ? ` <small style="display:inline">(${place(p.page)})</small>` : ""}<small class="en" style="${S.lang === "en" ? "" : "text-align:right"}">${esc(p.line)}</small></span></button>`).join("")}</div></div>`, { back: home });
    on("[data-s]", (b) => go(`#p${b.dataset.s}`)); warm(U);
  }
  const warm = (U) => { const list = U.words.flatMap((w) => [w.p && `i/${w.p}.webp`, w.f && `s/${w.f}.mp3`].filter(Boolean)); if (navigator.serviceWorker && navigator.serviceWorker.controller) navigator.serviceWorker.controller.postMessage({ keep: list }); };

  const asked = (b) => `<h2>${t("ask")}</h2><p class="soft">${t("askHow")}</p>${b.ask.map((q) => `<div class="line"><span class="en">${esc(q)}</span></div>`).join("")}`;
  function partPage(id) {
    const p = D.units.flatMap((U) => U.parts).find((x) => x.id === id); if (!p) return home();
    const U = unitOf(p.u), back = () => go(`#u${p.u}`), test = (items) => run({ title: `${p.name}`, sub: `${t("unit")} ${p.u}`, items, back: () => partPage(id), done: (sc) => { finishPart(p, sc.pc); after(p, sc); } });
    const col = `style="--u:${COL[S.g][p.u - 1]}"`;
    if (p.kind === "w") return learn(p, back, () => { // four kinds of question, never the same kind twice running for a word
      const by = p.words.map((w) => shuffle(p.items.filter((x) => x.word === w))); test(shuffle(by.map((x) => x[0])).concat(shuffle(by.map((x) => x[1]).filter(Boolean)))); });
    if (p.kind === "g") {
      const g = p.gram;
      screen(`<span class="en">${esc(g.t)}</span>`, `${t("unit")} ${p.u} · ${p.name}`, `<div ${col}><p class="rule en">${esc(g.rule)}</p><p style="margin-top:.9rem">${esc(g.ar)}</p>${g.eg.map((e) => `<div class="line"><span class="en">${esc(e[0])}</span><span class="a">${esc(e[1])}</span></div>`).join("")}<div class="trap"><b dir="auto">${t("trap")}</b>${esc(g.trap)}</div></div>`, { back, foot: `<button class="go" id="t">${t("test")}</button>` });
      return void (document.getElementById("t").onclick = () => test(shuffle(p.items)));
    }
    if (p.kind === "b") {
      const b = p.book;
      screen(`<span class="en">${esc(b.t)}</span>`, `${t("unit")} ${p.u} · ${p.name}`, `<div ${col}><span class="pages">${place(b.p, 1)}</span>${b.nb ? `<div class="note" style="margin-top:.7rem">${t("nb")}</div>` : ""}<p class="soft">${t("tapAr")}</p>${b.sum.map((s) => `<button class="line" data-l><span class="en">${esc(s[0])}</span><span class="a" hidden>${esc(s[1])}</span></button>`).join("")}${b.ask ? asked(b) : ""}</div>`, { back, foot: `<button class="go" id="t">${b.ask ? t("readIt") : t("test")}</button>` });
      if (b.ask) document.getElementById("t").onclick = () => { finishPart(p, null); after(p, null); };
      on("[data-l]", (x) => { const a = x.querySelector(".a"); a.hidden = !a.hidden; });
      return void (b.ask || (document.getElementById("t").onclick = () => test(p.items)));
    }
    if (p.kind === "r") {
      screen(`<span class="en">${esc(p.read.t)}</span>`, `${t("unit")} ${p.u} · ${p.name}`, `<p class="soft">${t("tapW")}</p><div class="note en" style="margin-top:.6rem">${passage(p.read)}</div>${voice() ? `<div class="stack"><button class="alt" id="l">${t("listen")}</button></div>` : ""}`, { back, foot: `<button class="go" id="t">${t("test")}</button>` });
      wordTaps(); const l = document.getElementById("l"); if (l) l.onclick = () => (speechSynthesis.speaking ? quiet() : speak(p.read.p.join(" ")));
      return void (document.getElementById("t").onclick = () => test(p.items));
    }
    if (p.kind === "z") return writing(p, back);
    test(p.kind === "p" ? shuffle(p.items.filter((x) => x.type === "mc")).concat(shuffle(p.items.filter((x) => x.type === "punct"))) : p.items);
  }

  // A passage with tappable words, and one sentence lit when it is the proof.
  const find = (w) => { w = w.toLowerCase().replace(/’/g, "'"); for (const k of [w, w.replace(/'s$/, ""), w.replace(/s$/, ""), w.replace(/es$/, ""), w.replace(/ies$/, "y"), w.replace(/ed$/, ""), w.replace(/ed$/, "e"), w.replace(/ing$/, ""), w.replace(/ing$/, "e")]) if (DICT.has(k)) return DICT.get(k); return null; };
  function passage(r, proof) {
    const word = (s) => s.split(/([A-Za-z][A-Za-z'’]*)/).map((x, i) => (i % 2 && find(x) ? `<button class="w" data-w="${esc(find(x).w)}">${esc(x)}</button>` : esc(x))).join("");
    return r.p.map((q) => { const i = proof ? q.indexOf(proof) : -1; return `<p>${i < 0 ? word(q) : `${word(q.slice(0, i))}<mark>${word(proof)}</mark>${word(q.slice(i + proof.length))}`}</p>`; }).join("");
  }
  function wordTaps(root = document) { on("[data-w]", (b) => pop(DICT.get(b.dataset.w.toLowerCase())), root); }
  function pop(w) {
    const old = document.querySelector(".pop"); if (old) old.remove();
    const p = el(`<div class="pop" role="dialog">${w.f ? `<button class="say" aria-label="${t("listen")}">${I.say}</button>` : ""}<span><b>${esc(w.w)}</b><br><span class="en">${esc(w.en)}</span><br>${esc(w.ar)}</span><button class="x" aria-label="${t("back")}">×</button></div>`);
    body.append(p); p.querySelector(".x").onclick = () => p.remove(); if (w.f) { p.querySelector(".say").onclick = () => playWord(w); playWord(w); }
  }

  function learn(p, back, then) {
    let i = 0;
    const show = () => {
      const w = p.words[i];
      screen(p.name, `${t("learnW")} · ${i + 1}/${p.words.length}`, `<div class="wcard">${w.p ? `<img src="i/${w.p}.webp" alt="" width="250" height="250">` : ""}<h3>${esc(w.w)}</h3>${w.f ? `<button class="say" id="s" aria-label="${t("listen")}">${I.say}</button>` : ""}<p class="mean en" style="margin-top:.5rem">${esc(w.en)}</p><p class="ar" id="ar" hidden>${esc(w.ar)}</p><button class="alt" id="m" style="margin-top:.7rem">${t("mean")}</button><p class="ex en">${esc(w.ex)}</p></div>`, { back: i ? () => { i--; show(); } : back, bar: ((i + 1) / p.words.length) * 100, foot: `<button class="go" id="n">${i + 1 < p.words.length ? t("next") : t("test")}</button>` });
      document.getElementById("m").onclick = (e) => { document.getElementById("ar").hidden = false; e.target.hidden = true; };
      if (w.f) { document.getElementById("s").onclick = () => playWord(w); playWord(w); }
      document.getElementById("n").onclick = () => { if (++i < p.words.length) show(); else then(); };
    };
    show();
  }

  function writing(p, back) {
    const f = p.write.f, at = f.map((x) => (Array.isArray(x) ? Math.floor(Math.random() * x.length) : 0));
    screen(`<span class="en">${esc(p.write.t)}</span>`, `${t("unit")} ${p.u} · ${p.name}`, `<p><b>${esc(p.write.ta)}</b></p><p class="soft">${t("copy")}</p><div class="note en frame" style="margin-top:.7rem;background:#fff">${f.map((x, i) => (Array.isArray(x) ? `<button data-i="${i}">${esc(x[at[i]])}</button>` : esc(x).replace(/\n/g, "<br>"))).join("")}</div><div class="trap"><b dir="auto">${t("trap")}</b>${esc(p.write.tip)}</div><h2>${t("checkL")}</h2><p>✓ ${t("c1")}<br>✓ ${t("c2")}<br>✓ ${t("c3")}</p>`, { back, foot: `<button class="go" id="t">${t("wrote")}</button>` });
    on("[data-i]", (b) => { const i = +b.dataset.i; at[i] = (at[i] + 1) % f[i].length; b.textContent = f[i][at[i]]; });
    document.getElementById("t").onclick = () => { finishPart(p, null); after(p, null); };
  }

  const cheer = (pc) => (S.lang === "en" ? (pc >= 90 ? "Excellent!" : pc >= 70 ? "Very good!" : pc >= 50 ? "Good. One more try and you have it." : pc >= 25 ? "A good start. Read the lesson again, then try once more." : "This one is hard for now. Read the lesson again, slowly, then try once more.") : pc >= 90 ? "ممتاز!" : pc >= 70 ? "جيد جداً!" : pc >= 50 ? "جيد، ومع محاولة ثانية ستتقنه" : pc >= 25 ? "بداية جيدة. اقرأ الدرس مرة ثانية ثم حاول." : "لا بأس. اقرأ الدرس مرة ثانية على مهل، ثم حاول.");
  function after(p, sc) {
    const pl = plan(), next = pl.ids.find((id) => !pl.ok.includes(id));
    screen(t("result"), `${t("unit")} ${p.u} · ${p.name}`, `${sc ? `<div class="score">${I.ring}${sc.ok}/${sc.n}</div>` : ""}<p class="cheer">${sc ? cheer(sc.pc) : t("right")}</p>${sc && sc.ok < sc.n ? `<p class="soft" style="text-align:center">${t("toNote")}</p>` : ""}<div class="stack">${next ? `<button class="go" id="n">${t("contT")}</button>` : ""}<button class="alt" id="a">${t("again")}</button><button class="alt" id="h">${t("home")}</button></div>`, { back: () => go(`#u${p.u}`) });
    if (next) document.getElementById("n").onclick = () => go(`#p${next}`);
    document.getElementById("a").onclick = () => partPage(p.id); document.getElementById("h").onclick = home;
  }

  // ---------- questions, one at a time ----------
  const same = (a, b) => a.replace(/[^A-Za-z0-9' ]/g, "").replace(/\s+/g, " ").trim().toLowerCase() === b.replace(/[^A-Za-z0-9' ]/g, "").replace(/\s+/g, " ").trim().toLowerCase();
  const LOW = new Set("a an the my your his her our their its this that these those i'm it's he's she's we're they're there he she it we they you do does did is are am was were have has had can can't could will would shall should must may what what's where when who who's why which how whose don't let's please never always sometimes usually often some many all if first then after before in on at to from if because".split(" "));
  function tilesOf(s) { const w = s.replace(/[.?!]$/, "").split(/\s+/); if (LOW.has(w[0].toLowerCase()) && w[0] !== "I") w[0] = w[0].toLowerCase(); return w; }
  function run({ title, sub, items, back, done }) {
    let i = 0, ok = 0, n = 0; const queue = items.slice(), redo = new Set();
    const show = () => {
      const it = queue[i], first = !redo.has(it);
      const finish = (good, marks) => { // marks: how many of how many, for banks
        if (first) { n += marks ? marks[1] : 1; ok += marks ? marks[0] : good ? 1 : 0; mark(it, good); if (!good && it.type !== "bank") { redo.add(it); queue.push(it); } }
        const tell = el(`<div class="tell${good ? "" : " bad"}" role="status"><b class="h">${good ? t("right") : t("wrong")}</b>${it.why ? `<p class="${enIf(it.why)}">${esc(it.why)}</p>` : ""}${it.m ? `<p class="m en">${it.kind === "w" ? "" : `<small>${t("write")}</small>`}${esc(it.m)}</p>` : ""}</div>`);
        main.append(tell); const f = document.querySelector(".foot"); if (f) f.remove();
        body.append(el(`<div class="foot"><button class="go" id="n">${i + 1 < queue.length ? t("next") : t("finish")}</button></div>`));
        const b = document.getElementById("n"); b.onclick = () => { if (++i < queue.length) show(); else done({ ok, n, pc: Math.round((100 * ok) / Math.max(1, n)) }); };
        const r = tell.getBoundingClientRect(); if (r.bottom > innerHeight - 90) scrollBy({ top: r.bottom - innerHeight + 110, behavior: "smooth" });
      };
      screen(title, `${sub} · ${Math.min(i + 1, items.length)}/${items.length}`, "", { back, bar: (i / queue.length) * 100 });
      draw(it, finish);
    };
    show();
  }

  function draw(it, finish) {
    if (it.type === "mc") {
      const tf = it.o[0] === "True", order = tf ? [0, 1] : shuffle(it.o.map((_, k) => k));
      const from = it.from ? `<p class="do">${t("pBook")}: <span class="en">${esc(it.from)}</span> (${place(it.page)})</p>` : "";
      main.innerHTML = `${it.read ? `<div class="note en" id="np" style="margin-bottom:1rem">${passage(it.read)}</div>` : ""}${from}${it.ask ? `<p class="do">${it.ask}</p>` : ""}${it.pic ? `<img class="qimg" src="i/${it.pic.p}.webp" alt="" width="220" height="220">` : ""}${it.hear ? `<p style="text-align:center;margin:1.2rem 0"><button class="say" id="hs" style="width:84px;height:84px" aria-label="${t("listen")}">${I.say}</button></p>` : ""}${it.q ? `<p class="ask en" style="white-space:pre-line">${esc(it.q)}</p>` : ""}<div class="opts${it.four ? " four" : ""}">${order.map((k) => `<button class="en" data-k="${k}">${esc(it.o[k])}</button>`).join("")}</div>`;
      if (it.read) wordTaps(main); if (it.hear) { document.getElementById("hs").onclick = () => playWord(it.hear); playWord(it.hear); }
      on("[data-k]", (b) => { const k = +b.dataset.k; main.querySelectorAll("[data-k]").forEach((x) => { x.disabled = true; if (+x.dataset.k === it.a) x.classList.add("yes"); }); if (k !== it.a) b.classList.add("no"); if (it.proof) { document.getElementById("np").innerHTML = passage(it.read, it.proof); wordTaps(main); } finish(k === it.a); });
    } else if (it.type === "spell" || it.type === "order") {
      const sp = it.type === "spell", tiles = sp ? it.s.split("") : tilesOf(it.s), end = sp ? "" : it.s.slice(-1); let mixed = shuffle(tiles.map((_, k) => k)); for (let z = 0; z < 6 && mixed.every((k, j) => tiles[k] === tiles[j]); z++) mixed = shuffle(mixed);
      const put = [];
      main.innerHTML = `<p class="do">${sp ? t("spellQ") : t("orderQ")}</p>${sp && it.word.p ? `<img class="qimg" style="width:min(42vw,170px)" src="i/${it.word.p}.webp" alt="" width="170" height="170">` : ""}${sp ? `<p style="text-align:center;font-weight:700;font-size:1.15rem;margin-bottom:.7rem">${esc(it.word.ar)}</p>` : ""}<div class="slots" id="sl" aria-live="polite"></div><div class="chips">${mixed.map((k) => `<button class="chip" data-k="${k}">${esc(tiles[k])}</button>`).join("")}</div>`;
      const paint = () => { document.getElementById("sl").innerHTML = put.map((k, j) => `<button class="chip" data-j="${j}">${esc(tiles[k])}</button>`).join("") + (end && put.length === tiles.length ? `<b class="en" style="font-size:1.5rem">${end}</b>` : ""); on("[data-j]", (b) => { put.splice(+b.dataset.j, 1); paint(); }); main.querySelectorAll(".chips [data-k]").forEach((x) => { x.disabled = put.includes(+x.dataset.k); }); const c = document.getElementById("c"); if (c) c.disabled = put.length !== tiles.length; };
      body.append(el(`<div class="foot"><button class="go" id="c" disabled>${t("check")}</button></div>`)); on(".chips [data-k]", (b) => { put.push(+b.dataset.k); paint(); }); paint();
      document.getElementById("c").onclick = () => { const made = put.map((k) => tiles[k]).join(sp ? "" : " "), good = sp ? made === it.s : [it.s].concat(it.acc).some((s) => same(s, made)); main.querySelectorAll(".chip").forEach((x) => { x.disabled = true; x.style.opacity = 1; }); document.getElementById("sl").style.borderColor = good ? "var(--ok)" : "var(--red)"; if (sp && it.word.f) playWord(it.word); finish(good); };
    } else if (it.type === "punct") {
      const st = fixer(main, it.s, `<p class="do">${t("punctQ")}</p>`, `<p class="soft" style="margin-top:.6rem">${t("fixHow")}</p>`);
      body.append(el(`<div class="foot"><button class="go" id="c">${t("check")}</button></div>`));
      document.getElementById("c").onclick = () => { st.lock(); finish(st.score() === 1); };
    } else if (it.type === "bank") {
      main.innerHTML = `<p class="do">${it.ask}</p><div id="bk"></div>`; const bk = bank(document.getElementById("bk"), it.rows, it.match);
      body.append(el(`<div class="foot"><button class="go" id="c" disabled>${t("check")}</button></div>`)); bk.change = () => { document.getElementById("c").disabled = !bk.full(); };
      document.getElementById("c").onclick = () => { const m = bk.lock(); finish(m[0] === m[1], m); };
    }
  }

  // Fix the sentence: capitals, commas, end mark.
  function fixer(root, s, before = "", afterH = "") {
    const right = s.slice(0, -1).split(/\s+/), end = s.slice(-1), now = right.map((w) => ({ c: false, m: false, w: w.replace(/,$/, "").toLowerCase() })); let tool = "Aa", mark1 = "", locked = false;
    const need = right.map((w) => ({ c: /^[A-Z]/.test(w), m: /,$/.test(w) }));
    const box = el(`<div>${before}<div class="fixit"></div><div class="tools"><button data-t="Aa" class="on">Aa</button><button data-t=",">,</button><span class="soft">${t("endM")}</span>${[".", "?", "!"].map((m) => `<button data-e="${m}">${m}</button>`).join("")}</div>${afterH}</div>`); root.append(box);
    // Letters after an apostrophe or a hyphen stay small, as in the right sentence.
    const paint = () => { box.querySelector(".fixit").innerHTML = now.map((x, i) => `<button data-i="${i}" class="${x.c ? "c" : ""}">${esc(x.c ? x.w[0].toUpperCase() + x.w.slice(1) : x.w)}${x.m ? '<b class="pen">,</b>' : ""}</button>`).join("") + `<b class="pen" style="align-self:center">${mark1}</b>`; on("[data-i]", (b) => { if (locked) return; const x = now[+b.dataset.i]; if (tool === "Aa") x.c = !x.c; else x.m = !x.m; paint(); st.change && st.change(); }, box); };
    on("[data-t]", (b) => { tool = b.dataset.t; box.querySelectorAll("[data-t]").forEach((x) => x.classList.toggle("on", x === b)); }, box);
    on("[data-e]", (b) => { if (locked) return; mark1 = b.dataset.e; box.querySelectorAll("[data-e]").forEach((x) => x.classList.toggle("on", x === b)); paint(); st.change && st.change(); }, box);
    const st = { touched: () => mark1 !== "" || now.some((x) => x.c || x.m), lock: () => { locked = true; }, score: () => { let good = mark1 === end ? 1 : 0, all = 1, extra = 0; now.forEach((x, i) => { for (const k of ["c", "m"]) { if (need[i][k]) { all++; if (x[k]) good++; } else if (x[k]) extra++; } }); return Math.max(0, good - extra) / all; } };
    paint(); return st;
  }

  // A bank of words (or answers) and the lines they belong to.
  function bank(root, rows, match, api = {}) {
    const words = shuffle(rows.map((r, i) => i)), put = rows.map(() => null); let sel = 0, locked = false;
    const paint = () => {
      root.innerHTML = `<div class="chips">${words.map((i) => `<button class="chip${match ? " ltr" : ""}" data-b="${i}" ${put.includes(i) ? "disabled" : ""}>${esc(rows[i][1])}</button>`).join("")}</div><div class="bank">${rows.map((r, j) => { const slot = `<button class="slot${put[j] != null ? " f" : ""}${sel === j && !locked ? " s" : ""}${locked ? (rows[put[j]] && rows[put[j]][1] === r[1] ? " yes" : " no") : ""}" data-r="${j}">${put[j] != null ? esc(rows[put[j]][1]) : "&nbsp;"}</button>`; return `<div class="r en">${match ? `${esc(r[0])}<br>${slot}` : esc(r[0]).replace("____", slot)}${locked && !(rows[put[j]] && rows[put[j]][1] === r[1]) ? ` <b class="pen">${esc(r[1])}</b>` : ""}</div>`; }).join("")}</div>`;
      if (locked) return;
      on("[data-b]", (b) => { const free = put[sel] == null ? sel : put.indexOf(null); if (free < 0) return; put[free] = +b.dataset.b; sel = put.indexOf(null); paint(); api.change && api.change(); }, root);
      on("[data-r]", (b) => { const j = +b.dataset.r; put[j] = null; sel = j; paint(); api.change && api.change(); }, root);
    };
    paint(); api.full = () => !put.includes(null); api.any = () => put.some((x) => x != null); api.lock = () => { locked = true; paint(); return [rows.filter((r, j) => put[j] != null && rows[put[j]][1] === r[1]).length, rows.length]; }; return api;
  }

  // ---------- the exam paper ----------
  function examStart() {
    const max = last(); const chosen = new Set(D.units.filter((U) => U.u <= upto()).map((U) => U.u));
    const best = P().papers.slice(-5).reverse();
    screen(t("exam"), GN[S.g][S.lang === "en" ? 1 : 0], `${live && live.open ? `<p>${t("held")}</p><div class="stack" style="margin-bottom:1.4rem"><button class="go" id="on">${t("goOn")}</button></div>` : ""}<p>${t("paperNote")}</p><label class="f">${t("scope")}</label><div class="seg">${D.units.map((U) => `<button data-u="${U.u}" class="${chosen.has(U.u) ? "on" : ""}">${U.u}</button>`).join("")}</div>${best.length ? `<h2>${S.lang === "en" ? "Your last papers" : "أوراقك السابقة"}</h2><table class="parts">${best.map((x) => `<tr><td>${new Date(x.d + "T12:00:00").toLocaleDateString(S.lang === "en" ? "en-GB" : "ar-IQ-u-nu-latn", { day: "numeric", month: "long" })} · ${t("unit")} ${x.us}</td><td>${x.pc}%</td></tr>`).join("")}</table>` : ""}`, { back: home, foot: `<button class="${live && live.open ? "alt" : "go"}" id="b">${live && live.open ? t("another") : t("begin")}</button>` });
    if (live && live.open) document.getElementById("on").onclick = () => go("#paper");
    on("[data-u]", (b) => { const u = +b.dataset.u; if (chosen.has(u)) { if (chosen.size > 1) chosen.delete(u); } else chosen.add(u); b.classList.toggle("on", chosen.has(u)); });
    document.getElementById("b").onclick = () => paper([...chosen].sort());
    void max;
  }
  let lastPaper = new Set(), live = null; // the paper on the table: a change of language or the phone's Back button does not lose it
  function paper(us) {
    const Us = D.units.filter((U) => us.includes(U.u)), sec = S.g >= 7, pool = (k) => Us.flatMap((U) => U.parts.flatMap((p) => p.items.filter((x) => x.kind === k)));
    const pick = (list, n) => { const fresh = shuffle(list.filter((x) => !lastPaper.has(x.id))), old = shuffle(list.filter((x) => lastPaper.has(x.id))); return fresh.concat(old).slice(0, n); };
    const mix = (list, n) => { const groups = shuffle([...new Set(list.map((x) => x.from || x.u))]).map((f) => pick(list.filter((x) => (x.from || x.u) === f), 99)); const out = []; for (let i = 0; out.length < n && groups.some((g) => g.length); i++) { const g = groups[i % groups.length]; if (g.length) out.push(g.shift()); } return out; };
    const readU = pick(Us.map((U) => ({ id: `r${U.u}`, U })), 1)[0], R = readU.U.parts.find((p) => p.kind === "r");
    // Rows of one unit only: two units can hold two lines that the same answer fits.
    const rows = (f, n) => shuffle(shuffle(Us)[0][f]).slice(0, n);
    const stories = pool("s"), six = (en, items, each = 2, x = {}) => Object.assign({ en, items, each, need: 5 }, x);
    const Q = [];
    Q.push(["Q1", sec ? "Reading comprehension" : "A) Reading comprehension", 10, six("Read the passage. Then answer the questions.", R.items, 2, { read: R.read })]);
    Q.push([sec ? "Q2" : "Q1", sec ? "Textbook passages" : "B) Textbook passages", 10, six("Answer from your textbook.", mix(pool("b"), 6))]);
    Q.push([sec ? "Q3" : "Q2", "A) Grammar", sec ? 5 : 10, six("Choose the correct answer.", mix(pool("g"), 6), sec ? 1 : 2)]);
    if (sec) Q.push(["Q3", "B) Put the words in order", 5, { order: pick(pool("d"), 3), en: "Write correct sentences.", marks: 5 }]);
    else Q.push(["Q2", "B) Match", 10, { bank: rows("match", 5), match: 1, en: "Match each line with its answer.", marks: 10 }]);
    Q.push([sec ? "Q4" : "Q3", "A) Vocabulary", sec ? 5 : 10, { bank: rows("box", 5), en: "Complete the sentences with the words in the box.", marks: sec ? 5 : 10 }]);
    Q.push([sec ? "Q4" : "Q3", "B) Odd one out", sec ? 5 : 10, six("Choose the odd word out.", mix(pool("o").filter((x) => x.type === "mc"), 6), sec ? 1 : 2)]);
    Q.push([sec ? "Q5" : "Q4", sec ? "B) Punctuation" : "A) Punctuation", sec ? 5 : 10, { punct: pick(pool("x"), 1), en: "Write the sentence again with capital letters and marks.", marks: sec ? 5 : 10 }]);
    Q.push([sec ? "Q5" : "Q4", sec ? "A) Spelling" : "B) Spelling", sec ? 5 : 10, six("Write the missing words.", mix(pool("p").filter((x) => x.type === "mc"), 6), sec ? 1 : 2)]);
    if (sec && stories.length > 5) Q.push(["Q6", "Story time", 10, six("Answer from the stories in your book.", mix(stories, 6))]);
    if (sec) { const n = Q.findIndex((q) => q[1] === "B) Punctuation"); [Q[n], Q[n + 1]] = [Q[n + 1], Q[n]]; }
    const total = Q.reduce((a, q) => a + q[2], 0), wr = pick(Us.map((U) => ({ id: `z${U.u}`, U })), 1)[0].U.write;
    lastPaper = new Set(Q.flatMap((q) => (q[3].items || []).concat(q[3].order || [], q[3].punct || [])).map((x) => x.id).concat(readU.id, `z${unitFrom(wr)}`));
    const ans = {}, tools = [], t0 = Date.now(), unitsT = us.join(", ");
    const L = (e) => S.lang === "en" ? "" : ` <span class="hint" dir="rtl">${e}</span>`;
    const sheet = el(`<div class="sheet"><header><span>Skills Language Institute<br>Practice paper</span><span style="white-space:nowrap">English, Grade ${S.g}<br>Unit${us.length > 1 ? "s" : ""} ${unitsT}</span></header>
      ${Q.map((q, n) => `<section data-q="${n}"><h3><span>${q[0]}/ ${q[1]}</span><i>(${q[2]} M.)</i></h3><p class="en" style="text-align:left">${q[3].en}${q[3].need ? ` <b>(5 only)</b>` : ""}</p>${q[3].need ? L(t("five")) : ""}${q[3].read ? `<div class="note en" style="margin-top:.7rem"><p><b>${esc(q[3].read.t)}</b></p>${q[3].read.p.map((x) => `<p>${esc(x)}</p>`).join("")}</div>` : ""}${q[3].items ? `<ol>${q[3].items.map((it, j) => { const ord = it.o[0] === "True" ? [0, 1] : shuffle(it.o.map((_, k) => k)); return `<li data-it="${n}.${j}"><span class="en" style="white-space:pre-line">${j + 1}. ${esc(it.q || "")}${it.from ? ` <small class="src">[${esc(it.from)}]</small>` : ""}</span><span class="pick">${ord.map((k) => `<button data-k="${k}">${esc(it.o[k])}</button>`).join("")}</span></li>`; }).join("")}</ol>` : `<div class="tool" style="margin-top:.7rem"></div>`}</section>`).join("")}
      <section><h3><span>${sec ? "Q7" : "Q5"}/ Writing</span><i>(${sec ? 10 : 20} M.)</i></h3><p class="en" style="text-align:left">${esc(wr.t)}</p><p>${esc(wr.ta)}</p><p class="soft">${t("onPaper")}</p></section></div>`);
    Q.forEach((q, n) => { // widgets
      const root = sheet.querySelector(`[data-q="${n}"] .tool`); if (!root) return;
      if (q[3].bank) { const b = bank(root, q[3].bank, q[3].match); b.change = left; tools[n] = { done: b.full, any: b.any, score: () => { const m = b.lock(); return (m[0] / m[1]) * q[3].marks; }, miss: [] }; }
      if (q[3].punct) { const it = q[3].punct[0], f = fixer(root, it.s, "", L(t("fixHow"))); f.change = left; tools[n] = { done: f.touched, any: f.touched, score: () => { f.lock(); const s = f.score(); mark(it, s === 1); if (s < 1) root.append(el(`<p class="en pen" style="text-align:left;margin-top:.6rem">${esc(it.s)}</p>`)); return Math.round(s * q[3].marks * 2) / 2; } }; }
      if (q[3].order) { const each = q[3].marks / q[3].order.length, sub = q[3].order.map((it, j) => orderBox(root, it, j, left)); tools[n] = { done: () => sub.every((x) => x.full()), any: () => sub.some((x) => x.any()), score: () => { const g = sub.filter((x, j) => { const ok = x.lock(); mark(q[3].order[j], ok); return ok; }).length; return Math.round(g * each * 2) / 2; } }; }
    });
    function left() {
      if (!document.getElementById("hand")) return; let k = 0; Q.forEach((q, n) => { if (q[3].items) k += Math.max(0, 5 - Object.keys(ans).filter((x) => x.startsWith(`${n}.`)).length); else if (!tools[n].done()) k++; });
      document.getElementById("hand").innerHTML = `${t("hand")}${k ? `<small>${t("left")} ${nQ(k)}</small>` : ""}`;
    }
    on("[data-it] [data-k]", (b) => { const li = b.closest("li"), id = li.dataset.it, n = id.split(".")[0]; if (ans[id] === +b.dataset.k) delete ans[id]; else ans[id] = +b.dataset.k; li.querySelectorAll("[data-k]").forEach((x) => x.classList.toggle("on", ans[id] === +x.dataset.k));
      const got = Object.keys(ans).filter((x) => x.startsWith(`${n}.`)).length; li.closest("ol").querySelectorAll("li").forEach((x) => { const off = got >= 5 && !(x.dataset.it in ans); x.classList.toggle("off", off); x.querySelectorAll("button").forEach((y) => { y.disabled = off; }); }); left(); }, sheet);
    const show = () => {
      screen(t("exam"), `${GN[S.g][S.lang === "en" ? 1 : 0]} · <span id="clk" class="en"></span>`, "", { back: () => go("#exam"), foot: `<button class="go" id="hand"></button>` }); main.append(sheet);
      const tick = () => { const s = Math.floor((Date.now() - t0) / 1000), c = document.getElementById("clk"); if (c) c.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; }, clk = setInterval(tick, 1000); tick(); cleanup = () => clearInterval(clk);
      left(); document.getElementById("hand").onclick = handIn;
    };
    live = { open: true, show }; history.pushState(null, "", "#paper"); show();
    function handIn() {
      const some = Object.keys(ans).length || tools.some((x) => x && x.any()); if (!some) return void (document.querySelector("#hand small").textContent = t("one"));
      let got = 0; const per = [];
      Q.forEach((q, n) => {
        let s = 0;
        if (q[3].items) q[3].items.forEach((it, j) => { const id = `${n}.${j}`, li = sheet.querySelector(`[data-it="${id}"]`), a = ans[id]; li.classList.remove("off"); li.querySelectorAll("button").forEach((y) => { y.disabled = true; if (+y.dataset.k === it.a) y.classList.add("yes"); }); if (a == null) return; if (a === it.a) s += q[3].each; else { li.querySelector(`[data-k="${a}"]`).classList.add("no"); if (it.why) li.append(el(`<p class="pen${enIf(it.why)}" style="font-weight:400">${esc(it.why)}${it.page ? ` (${place(it.page)})` : ""}</p>`)); } mark(it, a === it.a); });
        else s = tools[n].score();
        got += s; per.push([`${q[0]}/ ${q[1]}`, s, q[2]]);
        sheet.querySelector(`[data-q="${n}"] h3 i`).innerHTML = `<b class="pen">${s}/${q[2]}</b>`;
      });
      const pc = Math.round((100 * got) / total); P().papers.push({ d: day(), us: unitsT, pc }); P().papers = P().papers.slice(-20); P().days[day()] = (P().days[day()] || 0) + 1; save(); count("paper", us[us.length - 1], pc);
      const r = { got, total, pc, per, unitsT, sheet }; live = { show: () => result(r) }; result(r);
    }
  }
  const unitFrom = (w) => (D.units.find((U) => U.write === w) || {}).u;
  function orderBox(root, it, n, change) {
    const tiles = tilesOf(it.s), mixed = shuffle(tiles.map((_, k) => k)), put = []; let locked = false; const box = el(`<div style="margin-top:.9rem"><div class="slots" style="margin-bottom:.5rem"></div><div class="chips"></div></div>`); root.append(box);
    const paint = () => { box.querySelector(".slots").innerHTML = `<b class="en" style="align-self:center">${n + 1}.</b>` + put.map((k, j) => `<button class="chip" data-j="${j}">${esc(tiles[k])}</button>`).join("") + (put.length === tiles.length ? `<b class="en" style="font-size:1.4rem">${it.s.slice(-1)}</b>` : ""); box.querySelector(".chips").innerHTML = mixed.map((k) => `<button class="chip" data-k="${k}" ${put.includes(k) || locked ? "disabled" : ""}>${esc(tiles[k])}</button>`).join(""); if (locked) return; on("[data-k]", (b) => { put.push(+b.dataset.k); paint(); change(); }, box); on("[data-j]", (b) => { put.splice(+b.dataset.j, 1); paint(); change(); }, box); };
    paint(); return { full: () => put.length === tiles.length, any: () => put.length > 0, lock: () => { locked = true; paint(); const good = put.length === tiles.length && [it.s].concat(it.acc).some((s) => same(s, put.map((k) => tiles[k]).join(" "))); if (!good) box.append(el(`<p class="en pen" style="text-align:left;margin-top:.4rem">${esc(it.s)}</p>`)); return good; } };
  }
  function result(r) {
    const show = () => {
      screen(t("result"), t("exam"), `<div class="score">${I.ring}${r.got}/${r.total}</div><p class="cheer">${cheer(r.pc)}</p><table class="parts">${r.per.map((x) => `<tr><td class="en" style="text-align:left">${x[0]}</td><td style="${x[1] < x[2] * 0.6 ? "color:var(--red)" : ""}">${x[1]}/${x[2]}</td></tr>`).join("")}</table><p class="soft" style="margin-top:.8rem">${t("onPaper")}</p><div class="stack"><button class="go" id="f">${t("fix")}</button><button class="alt" id="s">${t("see")}</button><button class="alt" id="sh">${t("share")}</button><button class="alt" id="n">${t("another")}</button></div>`, { back: home });
      const f = document.getElementById("f"), wrong = Object.entries(P().err).filter(([id, e]) => e.at === day() && e.n === 0 && ITEMS.has(id)).map(([id]) => ITEMS.get(id)); if (!wrong.length) f.hidden = true;
      f.onclick = () => run({ title: t("errs"), sub: t("fix"), items: wrong.slice(0, 15), back: show, done: () => home() });
      document.getElementById("s").onclick = () => { screen(t("exam"), t("result"), "", { back: show, foot: `<button class="go" id="k">${t("back")}</button>` }); main.append(r.sheet); if (!r.sheet.querySelector(".mark")) r.sheet.prepend(el(`<div class="mark">${I.ring}${r.got}/${r.total}</div>`)); document.getElementById("k").onclick = show; };
      document.getElementById("n").onclick = () => go("#exam"); document.getElementById("sh").onclick = () => shareCard(r);
    };
    show();
  }
  // A picture of the result, made on the phone. No name on it, nothing sent by the page itself.
  async function shareCard(r) {
    const c = document.createElement("canvas"); c.width = 1080; c.height = 1080; const x = c.getContext("2d"), g = x.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, "#1c0838"); g.addColorStop(1, "#4b2475"); x.fillStyle = g; x.fillRect(0, 0, 1080, 1080);
    try { await document.fonts.load("700 80px Plex", "نتيجة"); await document.fonts.load("800 200px Archivo", "9"); } catch (e) { /* the phone's own letters */ }
    const put = (s, y, font, col, rtl = true) => { x.direction = rtl ? "rtl" : "ltr"; x.textAlign = "center"; x.font = font; x.fillStyle = col; x.fillText(s, 540, y); };
    x.fillStyle = "#fdfaf1"; x.fillRect(90, 250, 900, 560); x.strokeStyle = "#c8202b"; x.lineWidth = 12; x.lineCap = "round"; x.beginPath(); x.ellipse(540, 560, 300, 175, -0.09, 0.3, 6.75); x.stroke();
    put("إنكليزي المدرسة", 130, "700 76px Plex, Tahoma", "#ecc05f"); put(`امتحان تدريبي · الصف ${GN[S.g][0]}`, 205, "400 44px Plex, Tahoma", "#fff"); put(`${r.got}/${r.total}`, 620, "800 170px Archivo, Arial", "#c8202b", false); put(`يونت ${r.unitsT}`, 785, "400 40px Plex, Tahoma", "#1c2350");
    put("ادرس كتابك مجاناً:", 890, "400 44px Plex, Tahoma", "#fff"); put("skills-institute.vercel.app/school", 955, "700 46px Plex, Arial", "#ecc05f", false); put("مركز سكيلز لتدريب اللغات، كربلاء", 1025, "400 36px Plex, Tahoma", "#d9c9ee");
    const text = `نتيجتي في امتحان الإنكليزي التدريبي: ${r.got}/${r.total} (الصف ${GN[S.g][0]})\n${SITE}`;
    c.toBlob(async (b) => { const file = b && new File([b], "result.png", { type: "image/png" }); count("share"); try { if (file && navigator.canShare && navigator.canShare({ files: [file] })) return void (await navigator.share({ files: [file], text })); } catch (e) { if (e.name === "AbortError") return; } location.href = `https://wa.me/?text=${encodeURIComponent(text)}`; }, "image/png");
  }

  // ---------- notebook, dictionary, parents ----------
  const fixNow = (list) => run({ title: t("errs"), sub: list ? t("errNow") : t("todayT"), items: shuffle(list || due()).slice(0, 12), back: home, done: (sc) => { P().days[day()] = (P().days[day()] || 0) + 1; save(); count("fix", 0, sc.pc); home(); } });
  function errors() {
    const all = Object.entries(P().err).filter(([id]) => ITEMS.has(id)), d = due();
    screen(t("errs"), nQ(all.length).replace(/^0 .*/, ""), `<p>${t("errHow")}</p>${all.length ? (d.length ? "" : `<p class="soft">${t("errLater")}</p>`) : `<p class="cheer">${t("errsNone")}</p>`}<div class="stack">${all.slice(0, 60).map(([id]) => { const it = ITEMS.get(id); return `<div class="line"><span class="en" style="white-space:pre-line">${esc(it.word ? it.word.w : it.q || it.s || it.o.join(", "))}</span><span class="a">${t("unit")} ${it.u}${it.why ? ` · ${esc(it.why)}` : ""}</span></div>`; }).join("")}</div>`, { back: home, foot: d.length ? `<button class="go" id="f">${t("errDue")}<small>${nQ(d.length)}</small></button>` : all.length ? `<button class="go" id="f">${t("errNow")}</button>` : "" });
    const f = document.getElementById("f"); if (f) f.onclick = () => fixNow(d.length ? null : all.map(([id]) => ITEMS.get(id)));
  }
  // The words of the lessons first (with picture and sound), then 3,300 everyday words.
  let WORDS = null;
  function dict() {
    screen(t("dict"), GN[S.g][S.lang === "en" ? 1 : 0], `<input class="find" id="q" type="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${t("dictS")}" aria-label="${t("dictS")}"><div class="dict" id="r"></div>`, { back: home });
    const bare = (s) => s.toLowerCase().replace(/[\u064b-\u0652]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").replace(/’/g, "'"), q = document.getElementById("q"), r = document.getElementById("r"), mine = [...DICT.values()].sort((a, b) => a.w.localeCompare(b.w));
    const all = () => mine.concat((WORDS || []).filter(([w]) => !DICT.has(w.toLowerCase())).map(([w, ar]) => ({ w, ar })));
    const stems = (s) => [[/ies$/, "y"], [/s$/, ""], [/es$/, ""], [/ed$/, ""], [/ed$/, "e"], [/ing$/, ""], [/ing$/, "e"], [/(.)\1ing$/, "$1"], [/(.)\1ed$/, "$1"]].filter(([a]) => a.test(s)).map(([a, b]) => s.replace(a, b));
    const rank = (w, s, st) => { const e = bare(w.w), a = bare(w.ar).replace(/:.*$/, "").split(/[،(),/ ]+/); return e === s || a[0] === s ? 0 : st.includes(e) || a.includes(s) || a[0] === "ي" + s ? 1 : e.startsWith(s) ? 2 : s.length > 2 && a.some((x) => x.replace(/^ال/, "").startsWith(s)) ? 3 : s.length > 2 && e.includes(s) ? 4 : 9; };
    const paint = () => {
      const s = bare(q.value.trim()).replace(/^ال(?=.{3})/, ""), st = stems(s), hit = s ? all().map((w) => [rank(w, s, st), w]).filter((x) => x[0] < 9).sort((a, b) => a[0] - b[0] || a[1].w.length - b[1].w.length).map((x) => x[1]) : mine;
      r.innerHTML = hit.slice(0, 30).map((w) => `<div>${w.p ? `<img src="i/${w.p}.webp" alt="" loading="lazy" width="56" height="56">` : ""}<span><b>${esc(w.w)}</b> · ${esc(w.ar)}${w.en ? `<br><span class="en soft">${esc(w.en)}</span>` : ""}</span>${w.f ? `<button class="say" data-w="${esc(w.w)}" aria-label="${t("listen")}">${I.say}</button>` : ""}</div>`).join("") || `<p>${t("none")}</p>`; on("[data-w]", (b) => playWord(DICT.get(b.dataset.w.toLowerCase())), r);
    };
    q.oninput = paint; paint();
    if (!WORDS) fetch("d/words.json").then((x) => x.json()).then((x) => { WORDS = x; if (r.isConnected && q.value) paint(); }).catch(() => { /* the lesson words still work */ });
  }

  // Everything worth a last look, on one page: the child says the answer, then taps to check.
  function night() {
    const Us = D.units.filter((U) => U.u <= upto()), wrong = Object.keys(P().err).filter((id) => ITEMS.has(id)).map((id) => ITEMS.get(id)), en = S.lang === "en";
    const qa = (q, a, why) => `<button class="line" data-l><span class="en" style="white-space:pre-line">${esc(q)}</span><span class="a" hidden><b class="en pen">${esc(a)}</b>${why ? `<br>${esc(why)}` : ""}</span></button>`;
    const box = (name, sub, html) => `<details class="fold"><summary>${name}<small>${sub}</small></summary>${html}</details>`, u = (U) => `<h3 class="uh" style="--u:${COL[S.g][U.u - 1]}"><b>${U.u}</b> <span class="en">${esc(U.t)}</span></h3>`;
    const flat = (x) => x.slice(0, -1).replace(/,/g, "").toLowerCase();
    screen(t("night"), GN[S.g][en ? 1 : 0], `<p>${t("nightHow")}</p>
      ${wrong.length ? `<div class="stack"><button class="alt" id="f">${t("errNow")}<small>${t("errs")}: ${nQ(wrong.length)}</small></button></div>` : ""}
      ${Us.map((U) => box(t("nText"), `${t("unit")} ${U.u} · <span class="en">${esc(U.t)}</span>`, U.book.map((b) => `<h4><span class="en">${esc(b.t)}</span> <small>(${place(b.p)})</small></h4>${b.ask ? `<p class="soft">${t("ask")}. ${t("askHow")}</p>${b.ask.map((q) => `<div class="line"><span class="en">${esc(q)}</span></div>`).join("")}` : ""}${b.q.map((x) => (x.o[0] === "True" ? qa(`${x.q} (True / False)`, x.o[x.a], x.why) : qa(x.q, x.m || x.o[x.a]))).join("")}`).join(""))).join("")}
      ${box(t("pGram"), nAr(Us.reduce((a, U) => a + U.gram.length, 0), "قاعدة واحدة", "قاعدتان", "قواعد", "قاعدة").replace(/.*/, (x) => (en ? `${Us.reduce((a, U) => a + U.gram.length, 0)} rules` : x)), Us.map((U) => u(U) + U.gram.map((g) => `<div class="line"><span class="en"><b>${esc(g.rule)}</b></span><span class="en">${esc(g.eg[0][0])}</span><span class="a" dir="auto">${esc(g.trap)}</span></div>`).join("")).join(""))}
      ${box(t("pSpell").split(" ")[0], t("pairQ"), Us.map((U) => u(U) + U.pairs.map((x) => qa(`${x.a}\n${x.b}`, x.b.replace("____", x.o[x.a_]))).join("")).join(""))}
      ${box(t("nMarks"), t("punctQ"), `<p>✓ ${t("c1")}<br>✓ ${t("c2")}<br>✓ ${t("c3")}</p>` + Us.map((U) => u(U) + U.punct.slice(0, 4).map((x) => qa(flat(x), x)).join("")).join(""))}
      <h2>${t("nWrite")}</h2><div class="stack" style="margin-top:.4rem">${Us.map((U) => `<button class="row" data-h="#p${U.u}z"><span class="tick"></span><span><span class="en">${esc(U.write.t)}</span><small>${esc(U.write.ta)}</small></span></button>`).join("")}</div>
      <div class="trap"><b dir="auto">${en ? "Tonight" : "الليلة"}</b>${t("nEnd")}</div>`, { back: home, foot: `<button class="go" id="e">${hasPaper() ? t("exam") : t("home")}</button>` });
    on("[data-l]", (x) => { const a = x.querySelector(".a"); a.hidden = !a.hidden; }); on("[data-h]", (b) => go(b.dataset.h)); document.getElementById("e").onclick = () => (hasPaper() ? go("#exam") : home());
    const f = document.getElementById("f"); if (f) f.onclick = () => fixNow(wrong);
  }
  function parents() {
    const en = S.lang === "en", pr = P(), done = scopeParts().filter(isDone).length, all = scopeParts().length, days = Object.keys(pr.days).length;
    screen(t("par"), t("inst"), en ? `<p><b>What this is.</b> Your child's own school English book, explained and turned into short lessons: the words with pictures and sound, the grammar, the book's stories${hasPaper() ? ", and practice papers in the shape of the exam" : ""}.</p><h2>How to help</h2><p>1. Fifteen minutes a day, with the school book open. Not an hour once a week.</p>${hasPaper() ? "<p>2. Every Thursday, one practice paper. Ask to see the red mark.</p>" : ""}<p>${hasPaper() ? 3 : 2}. Let your child write the final paragraph in a notebook, and read it with them. The page cannot mark handwriting.</p><h2>On this phone</h2><p>${done} of ${all} exam lessons done, on ${days} day${days === 1 ? "" : "s"}. ${pr.papers.length ? `Last paper: ${pr.papers[pr.papers.length - 1].pc}%.` : hasPaper() ? "No practice paper yet." : ""}</p><h2>Privacy</h2><p>No name, no phone number, no account. Your child's answers stay on this phone. We only count how many times a lesson is opened and the average mark, for all children together.</p>`
      : `<p><b>ما هذه الصفحة؟</b> كتاب الإنكليزي المدرسي نفسه، مشروحاً في دروس قصيرة: الكلمات بالصورة والصوت، والقواعد، وقصص الكتاب${hasPaper() ? "، وأوراق تدريب على شكل الامتحان" : ""}.</p><h2>كيف تساعدون طفلكم؟</h2><p>1. ربع ساعة كل يوم والكتاب المدرسي مفتوح أمامه. هذا أنفع من ساعة كاملة مرة في الأسبوع.</p>${hasPaper() ? "<p>2. كل خميس ورقة امتحان تدريبية واحدة. اطلبوا أن تروا العلامة.</p>" : ""}<p>${hasPaper() ? 3 : 2}. يكتب الطفل الفقرة الأخيرة بدفتره وتقرؤونها معه، فالصفحة لا تصحح خط اليد.</p><h2>على هذا الهاتف</h2><p>أنهى طفلكم ${done} من ${all} من دروس الامتحان${days ? `، ودرس في ${nDays(days)}` : ""}. ${pr.papers.length ? `آخر ورقة: ${pr.papers[pr.papers.length - 1].pc}%.` : hasPaper() ? "لم يجرّب ورقة امتحان بعد." : ""}</p><h2>الخصوصية</h2><p>لا نطلب اسماً ولا رقم هاتف ولا تسجيلاً. تبقى إجابات طفلكم على هذا الهاتف. نحسب فقط عدد مرات فتح الدروس ومتوسط العلامات لكل الأطفال معاً.</p>`, { back: home });
    main.append(el(`<div class="stack"><button class="go" id="s">${en ? "Send this page to other parents" : "أرسلوا الصفحة إلى أهل آخرين"}</button><a class="alt" style="padding-top:.8rem" href="https://wa.me/${WA}" target="_blank" rel="noopener">${en ? "Message the institute on WhatsApp" : "راسلوا المركز على واتساب"}</a></div>`)); main.append(el(foot()));
    document.getElementById("s").onclick = async () => { count("share"); const text = en ? "Free English study page for Iraqi school Grades 4 to 8:" : "صفحة مجانية لدراسة الإنكليزي المدرسي، من الرابع الابتدائي إلى الثاني المتوسط، مع أوراق تدريب لامتحان نصف السنة:"; try { if (navigator.share) return void (await navigator.share({ text, url: SITE })); } catch (e) { return; } location.href = `https://wa.me/?text=${encodeURIComponent(`${text}\n${SITE}`)}`; };
  }

  // ---------- where am I ----------
  function route() {
    const h = location.hash.slice(1);
    if (!S.g) return door();
    load(S.g).then(() => { if ((h === "exam" || h === "paper") && !hasPaper()) homePage(); else if (h === "exam") examStart(); else if (h === "paper") live ? live.show() : examStart(); else if (h === "night") night(); else if (h === "errors") errors(); else if (h === "dict") dict(); else if (h === "parents") parents(); else if (h === "set") settings(); else if (/^u\d$/.test(h)) unitPage(+h[1]); else if (/^p\d/.test(h)) partPage(h.slice(1)); else homePage(); }, fail);
  }
  addEventListener("hashchange", route);
  const wanted = new URLSearchParams(location.search).get("g"); if (/^[4-8]$/.test(wanted || "")) { S.g = +wanted; save(); }
  route();
  if ("serviceWorker" in navigator && location.protocol !== "file:") addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
})();
