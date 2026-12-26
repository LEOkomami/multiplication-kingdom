(() => {
  'use strict';
  // Keep equations and sequences in reading order within Hebrew text, including in the review.
  const math = text => '\u2066' + text.replaceAll(' ', '\u00a0') + '\u2069';
  const exercise = expression => 'מה תוצאת התרגיל? ' + math(expression + ' = □');
  const sequence = numbers => 'איזה מספר חסר בסדרה? קראו משמאל לימין. ' + math(numbers);

  // The first option is correct. The quiz shuffles the options before displaying them.
  function question(prompt, options, hint, explanation) {
    return { prompt, options, hint, explanation };
  }

  const topics = [
    {id:'words', name:'מספרים במילים', icon:'🔤', questions:[
      question('איך כותבים בספרות את המספר ״שלוש מאות שבעים ושמונה״?',
        ['378','387','308','370'],
        'חפשו מספר שיש בו 3 מאות ו־7 עשרות. מהי ספרת היחידות?',
        'מחברים 3 מאות, 7 עשרות ו־8 יחידות. ' + math('300 + 70 + 8 = 378') + '.'),
      question('איך כותבים את המספר 2,406 במילים?',
        ['אלפיים ארבע מאות ושש','אלפיים ארבעים ושש','מאתיים ארבעים ושש','אלפיים ארבע מאות ושישים'],
        'הספרה 4 נמצאת במקום של המאות. שימו לב גם לאפס במקום של העשרות.',
        'מפרקים את המספר כך ' + math('2,406 = 2,000 + 400 + 6') + '. קוראים אותו ״אלפיים ארבע מאות ושש״.'),
      question('איך כותבים בספרות את המספר ״חמשת אלפים ושלושים״?',
        ['5,030','5,300','5,003','530'],
        'התחילו ב־5,000. באיזה מקום כותבים את הספרה 3 כדי להוסיף שלושים?',
        'שלושים הם 3 עשרות. כותבים 3 במקום של העשרות ו־0 במקום של היחידות. ' + math('5,000 + 30 = 5,030') + '.'),
      question('איך כותבים את המספר 1,215 במילים?',
        ['אלף מאתיים וחמש עשרה','אלף מאתיים וחמישים','אלף מאה ועשרים וחמש','מאתיים וחמש עשרה'],
        'קראו קודם את 1,200 ואחר כך את 15.',
        'את 1,200 קוראים ״אלף מאתיים״. מוסיפים ״וחמש עשרה״ ומקבלים ״אלף מאתיים וחמש עשרה״.')
    ]},
    {id:'even', name:'מספרים זוגיים', icon:'👫', questions:[
      question('איזה מהמספרים הבאים הוא מספר זוגי?',
        ['3,248','3,247','3,245','3,241'],
        'בדקו את ספרת היחידות. מספר זוגי מסתיים באחת הספרות 0, 2, 4, 6 או 8.',
        'המספר 3,248 מסתיים ב־8, ולכן הוא זוגי.'),
      question('מהו המספר הזוגי הבא אחרי 5,678?',
        ['5,680','5,679','5,681','5,688'],
        'ממספר זוגי אחד למספר הזוגי הבא מתקדמים בשניים.',
        'אחרי 5,678 מגיע 5,679, שהוא אי־זוגי. אחריו מגיע 5,680, שהוא זוגי.'),
      question('איזה מהמספרים הבאים הוא מספר אי־זוגי?',
        ['4,503','4,502','4,508','4,510'],
        'חפשו מספר שמסתיים באחת הספרות 1, 3, 5, 7 או 9.',
        'המספר 4,503 מסתיים ב־3, ולכן הוא אי־זוגי.'),
      question('איזו ספרה מתאימה לריבוע ב־' + math('1,23□') + ' כדי שהמספר יהיה זוגי?',
        ['6','1','5','9'],
        'הריבוע נמצא במקום של היחידות. חפשו ספרה זוגית בין התשובות.',
        'כשכותבים 6 בריבוע מקבלים 1,236. המספר מסתיים ב־6, ולכן הוא זוגי.')
    ]},
    {id:'place', name:'המבנה העשרוני', icon:'🧱', questions:[
      question('איך מפרקים את המספר 378 למאות, לעשרות וליחידות?',
        ['3 מאות, 7 עשרות ו־8 יחידות','3 מאות, 8 עשרות ו־7 יחידות','7 מאות, 3 עשרות ו־8 יחידות','8 מאות, 7 עשרות ו־3 יחידות'],
        'התחילו מימין. הספרה הראשונה מימין מציינת יחידות, השנייה עשרות והשלישית מאות.',
        'הספרה 3 מייצגת 300, הספרה 7 מייצגת 70 והספרה 8 מייצגת 8 יחידות. ' + math('300 + 70 + 8 = 378') + '.'),
      question('יש 17 חבילות של מדבקות. בכל חבילה יש 10 מדבקות. כמה מדבקות יש בסך הכול?',
        ['170','17','1,700','107'],
        'בחבילה אחת יש 10 מדבקות ובשתי חבילות יש 20. המשיכו לספור בקפיצות של 10.',
        'יש 17 קבוצות של 10 מדבקות, כלומר 17 עשרות. ' + math('17 × 10 = 170') + '. בסך הכול יש 170 מדבקות.'),
      question('מהי ספרת העשרות במספר 170?',
        ['7','17','70','1'],
        'ספרת העשרות היא הספרה השנייה מימין.',
        'במספר 170 יש מאה אחת, 7 עשרות ו־0 יחידות. ספרת העשרות היא 7. המאה שווה ל־10 עשרות, ולכן יש במספר 17 עשרות בסך הכול.'),
      question('מהי ספרת המאות במספר 4,326?',
        ['3','4','2','6'],
        'ספרו שלוש ספרות מימין. התחילו ביחידות, עברו לעשרות ואז למאות.',
        'במספר 4,326 הספרה השלישית מימין היא 3. היא מייצגת 3 מאות, כלומר 300.')
    ]},
    {id:'line', name:'ציר המספרים', icon:'📏', questions:[
      question('איזה מספר נמצא בדיוק באמצע הדרך בין 5,650 ל־5,660 על ציר המספרים?',
        ['5,655','5,654','5,660','5,670'],
        'המרחק בין המספרים הוא 10. התקדמו מ־5,650 חצי מהמרחק.',
        'חצי מ־10 הוא 5. מתקדמים 5 צעדים מ־5,650 ומגיעים ל־5,655. משם נשארים עוד 5 צעדים עד 5,660.'),
      question('איזה מהמספרים הבאים נמצא בין 2,190 ל־2,200 על ציר המספרים?',
        ['2,195','2,189','2,201','2,210'],
        'חפשו מספר גדול מ־2,190 וקטן מ־2,200.',
        'המספר 2,195 גדול מ־2,190 ב־5 וקטן מ־2,200 ב־5. לכן הוא נמצא ביניהם.'),
      question('מתחילים ב־3,450 על ציר המספרים וקופצים 100 יחידות ימינה. לאיזה מספר מגיעים?',
        ['3,550','3,460','3,350','4,450'],
        'כשמתקדמים ימינה המספרים גדלים. הוסיפו מאה אחת למספר ההתחלתי.',
        'מוסיפים 100 ל־3,450. ' + math('3,450 + 100 = 3,550') + '.'),
      question('איזה מספר נמצא בדיוק באמצע הדרך בין 800 ל־1,000 על ציר המספרים?',
        ['900','850','950','1,100'],
        'המרחק בין המספרים הוא 200. כמה זה חצי מ־200?',
        'חצי מ־200 הוא 100. מ־800 עד 900 יש 100 צעדים, ומ־900 עד 1,000 יש עוד 100 צעדים.')
    ]},
    {id:'series', name:'סדרות', icon:'🔢', questions:[
      question(sequence('1,200 → 1,300 → 1,400 → □'),
        ['1,500','1,410','1,450','1,600'],
        'בכמה גדל המספר מ־1,200 ל־1,300? המשיכו באותה קפיצה.',
        'בכל קפיצה מוסיפים 100. ' + math('1,400 + 100 = 1,500') + '.'),
      question(sequence('750 → 740 → 730 → □'),
        ['720','735','730','710'],
        'המספרים הולכים וקטנים. בכמה קטן 740 מ־750?',
        'בכל קפיצה מחסרים 10. ' + math('730 − 10 = 720') + '.'),
      question(sequence('2 → 4 → 6 → □ → 10'),
        ['8','7','9','12'],
        'בדקו מה מוסיפים בכל קפיצה. אותו מספר צריך להתאים גם לקפיצה האחרונה.',
        'בכל קפיצה מוסיפים 2. מ־6 מגיעים ל־8, ומ־8 מגיעים ל־10.'),
      question(sequence('3,050 → 3,100 → 3,150 → □'),
        ['3,200','3,160','3,250','3,100'],
        'בכמה גדל המספר מ־3,100 ל־3,150? הוסיפו שוב את אותו המספר.',
        'בכל קפיצה מוסיפים 50. ' + math('3,150 + 50 = 3,200') + '.')
    ]},
    {id:'addition', name:'חיבור עד 10,000', icon:'➕', questions:[
      question(exercise('2,345 + 1,234'),
        ['3,579','3,569','3,679','3,479'],
        'חברו יחידות עם יחידות, עשרות עם עשרות, מאות עם מאות ואלפים עם אלפים.',
        'מקבלים 9 יחידות, 7 עשרות, 5 מאות ו־3 אלפים. ' + math('2,345 + 1,234 = 3,579') + '.'),
      question(exercise('4,680 + 320'),
        ['5,000','4,900','4,910','5,100'],
        'פרקו את 320 ל־300 ועוד 20. הוסיפו קודם 300 ואז 20.',
        'אחרי שמוסיפים 300 מקבלים 4,980. מוסיפים עוד 20 ומגיעים ל־5,000.'),
      question(exercise('3,756 + 2,489'),
        ['6,245','6,135','5,245','6,145'],
        'אפשר להוסיף את 2,489 בחלקים. הוסיפו קודם 2,000, אחר כך 400 ואז 89.',
        'מוסיפים 2,000 ומקבלים 5,756. מוסיפים 400 ומקבלים 6,156. לבסוף מוסיפים 89 ומקבלים 6,245.'),
      question(exercise('8,500 + 1,500'),
        ['10,000','9,000','9,500','10,500'],
        'הוסיפו קודם 1,000 ואחר כך עוד 500.',
        'מתחילים ב־8,500. מוסיפים 1,000 ומגיעים ל־9,500. עוד 500 משלימים ל־10,000.')
    ]},
    {id:'order', name:'סדר פעולות חשבון', icon:'🧮', questions:[
      question(exercise('3 + 4 × 2'),
        ['11','14','10','9'],
        'בתרגיל הזה פותרים את הכפל לפני החיבור.',
        'קודם כופלים ' + math('4 × 2 = 8') + '. אחר כך מחברים ' + math('3 + 8 = 11') + '.'),
      question(exercise('(3 + 4) × 2'),
        ['14','11','10','9'],
        'התחילו בחיבור שבתוך הסוגריים.',
        'קודם פותרים את מה שבסוגריים ' + math('3 + 4 = 7') + '. אחר כך כופלים ' + math('7 × 2 = 14') + '.'),
      question(exercise('20 − 12 ÷ 3'),
        ['16','4','8','12'],
        'בתרגיל הזה פותרים את החילוק לפני החיסור.',
        'קודם מחלקים ' + math('12 ÷ 3 = 4') + '. אחר כך מחסרים ' + math('20 − 4 = 16') + '.'),
      question(exercise('18 − 5 + 2'),
        ['15','11','13','9'],
        'כשיש רק חיבור וחיסור ואין סוגריים, פותרים משמאל לימין.',
        'מתחילים משמאל ומחסרים ' + math('18 − 5 = 13') + '. אחר כך מחברים ' + math('13 + 2 = 15') + '.')
    ]},
    {id:'problems', name:'בעיות מילוליות', icon:'📚', questions:[
      question('בספרייה היו 1,250 ספרים. הספרייה קיבלה עוד 340 ספרים. כמה ספרים יש עכשיו בספרייה?',
        ['1,590','1,490','1,600','1,540'],
        'למספר הספרים שהיו בספרייה הוסיפו את מספר הספרים שהגיעו.',
        'מחברים את הספרים שהיו ואת הספרים שהגיעו. ' + math('1,250 + 340 = 1,590') + '. עכשיו יש בספרייה 1,590 ספרים.'),
      question('בבוקר נכנסו לגן החיות 2,375 מבקרים. אחר הצהריים נכנסו עוד 1,425 מבקרים. כמה מבקרים נכנסו לגן החיות בסך הכול?',
        ['3,800','3,700','3,900','2,800'],
        'חברו את מספר המבקרים שנכנסו בבוקר למספר המבקרים שנכנסו אחר הצהריים.',
        'מחברים את שתי הקבוצות. ' + math('2,375 + 1,425 = 3,800') + '. בסך הכול נכנסו 3,800 מבקרים.'),
      question('לנועה היו 480 מדבקות. היא קיבלה עוד 75 מדבקות. כמה מדבקות יש לה עכשיו?',
        ['555','545','505','565'],
        'התחילו ב־480 והוסיפו 75. אפשר להוסיף קודם 70 ואז עוד 5.',
        'אחרי שמוסיפים 70 יש לנועה 550 מדבקות. מוסיפים עוד 5 ומקבלים 555 מדבקות.'),
      question('בחנות היו 3,600 עפרונות. לחנות הגיעו עוד 950 עפרונות. כמה עפרונות יש עכשיו בחנות?',
        ['4,550','4,450','4,500','3,695'],
        'למספר העפרונות שהיו בחנות הוסיפו קודם 900 ואחר כך עוד 50.',
        'מחברים את העפרונות שהיו ואת אלה שהגיעו. ' + math('3,600 + 950 = 4,550') + '. עכשיו יש בחנות 4,550 עפרונות.')
    ]},
    {id:'angles', name:'זיהוי זוויות', icon:'📐', questions:[
      question('איך קוראים לזווית שקטנה מזווית ישרה וגדולה מאפס מעלות?',
        ['זווית חדה','זווית קהה','זווית ישרה','זווית שטוחה'],
        'דמיינו פינה של דף מלבני. מה השם של זווית צרה יותר מהפינה הזאת?',
        'זווית חדה גדולה מ־0 מעלות וקטנה מ־90 מעלות. זווית של 45 מעלות היא דוגמה לזווית חדה.'),
      question('כמה מעלות יש בזווית ישרה?',
        ['90 מעלות','45 מעלות','180 מעלות','120 מעלות'],
        'זווית ישרה היא רבע סיבוב. בסיבוב שלם יש 360 מעלות.',
        'בזווית ישרה יש 90 מעלות. שתי זוויות ישרות יחד יוצרות זווית שטוחה של 180 מעלות.'),
      question('איך קוראים לזווית של 120 מעלות?',
        ['זווית קהה','זווית חדה','זווית ישרה','זווית שטוחה'],
        'חפשו זווית גדולה מזווית ישרה וקטנה מזווית שטוחה.',
        'זווית של 120 מעלות גדולה מזווית ישרה (90 מעלות) וקטנה מזווית שטוחה (180 מעלות). לכן היא זווית קהה.'),
      question('איזו זווית יש בכל פינה של דף מלבני?',
        ['זווית ישרה','זווית חדה','זווית קהה','זווית שטוחה'],
        'בכל פינה של מלבן יש זווית של 90 מעלות. איך קוראים לזווית כזאת?',
        'בכל אחת מארבע הפינות של מלבן יש זווית ישרה של 90 מעלות.')
    ]}
  ];
  let api, view, toggle, game, current = null, activeProfile = null;
  const shuffle = arr => arr.map(v=>({v,sort:Math.random()})).sort((a,b)=>a.sort-b.sort).map(x=>x.v);
  const el = (tag, text, cls) => { const n=document.createElement(tag); if(text!==undefined)n.textContent=text; if(cls)n.className=cls; return n; };
  function button(text, fn, cls='btn') { const b=el('button',text,cls); b.type='button'; b.addEventListener('click',fn); return b; }
  const sheets = window.createMathWorksheets({math, el, button});
  const missions = [...topics, ...sheets.sets];
  const sample = items => items[Math.floor(Math.random() * items.length)];

  function progress() {
    const profile = api.getProfile();
    if (!profile.mathExam2712) profile.mathExam2712 = { completed: {}, best: 0 };
    return profile.mathExam2712;
  }

  function board() {
    current = null;
    view.replaceChildren();
    const p = progress();
    const done = missions.filter(t => p.completed[t.id]).length;
    view.append(el('h2', 'הכנה למבחן במתמטיקה · 27.12'));
    const summary = el('div', undefined, 'examSummary');
    summary.append(
      el('span', 'משימות שהושלמו: ' + math(done + '/' + missions.length)),
      el('span', 'השיא במבחן: ' + math(p.best + '/' + topics.length)),
      button('מבחן תרגול מעורב · 9 שאלות', () => start('mock'), 'btn warn')
    );
    view.append(summary, el('h3', 'מתרגלים כמו בכיתה'));
    const sets = el('div', undefined, 'examSheets');
    const descriptions = {
      blocks: 'מוסיפים מאות, עשרות ויחידות וכותבים תרגיל',
      notebook: 'כותבים את 5,936 במילים, משלימים סדרות ומפרקים את 276',
      draw: 'מסמנים שלוש נקודות ובודקים את הזווית'
    };
    for (const set of sheets.sets) {
      const b = button('', () => start(set.id), 'btn examSet');
      b.append(el('strong', set.name + (p.completed[set.id] ? ' ✓' : '')), el('span', descriptions[set.id]));
      sets.append(b);
    }
    view.append(sets, el('h3', 'תרגול לפי נושא'));
    const grid = el('div', undefined, 'mathExamGrid');
    for (const topic of topics) {
      const title = topic.icon + ' ' + topic.name + (p.completed[topic.id] ? ' ✓' : '');
      grid.append(button(title, () => start(topic.id), 'btn mathTopic'));
    }
    view.append(grid);
  }

  function start(id) {
    let questions;
    if (id === 'mock') {
      // Keep the original nine-topic score scale, mixing written and visual work into each test.
      questions = shuffle(topics.map(topic => {
        const extra = sheets.byTopic[topic.id];
        const pool = extra && (['place', 'series', 'angles'].includes(topic.id) || Math.random() < 0.5)
          ? extra : topic.questions;
        return {topic: topic.name, q: sample(pool)};
      }));
    } else {
      const mission = missions.find(t => t.id === id);
      const extra = sheets.byTopic[id] || [];
      // Keep the worksheets in teaching order. Short topic drills use a sample of longer sets.
      const practice = id === 'angles'
        ? [sample(extra.filter(q => q.degrees)), sample(extra.filter(q => q.draw))]
        : shuffle(extra).slice(0, 2);
      const items = sheets.sets.includes(mission) ? mission.questions :
        shuffle([...mission.questions, ...practice]);
      questions = items.map(q => ({topic: mission.name, q}));
    }
    current = {id, questions, index: 0, first: 0, wrong: false, review: []};
    renderQuestion();
  }

  function renderQuestion() {
    const c = current;
    const {topic, q} = c.questions[c.index];
    const nav = el('div', undefined, 'examNav');
    nav.append(button('חזרה לנושאים', board),
      el('span', 'שאלה ' + (c.index + 1) + ' מתוך ' + c.questions.length));
    const heading = el('h2', c.id === 'mock' ? 'מבחן תרגול · ' + topic : topic);
    const prompt = el('div', q.prompt, 'mathPrompt');
    view.replaceChildren(nav, heading, prompt);
    if (q.offset || q.degrees) view.append(sheets.diagram(q));
    const feedback = el('p', '', 'mathFeedback');
    feedback.setAttribute('aria-live', 'polite');
    let locked = false;
    let controls;

    function warn(text) {
      feedback.textContent = text;
      feedback.className = 'mathFeedback mathBad';
    }

    function submit(correct, detail = '') {
      if (locked || c !== current) return;
      if (!correct) {
        if (!c.wrong) c.review.push({topic, q});
        const guidance = c.wrong && !q.draw ? 'בואו נפתור יחד. ' + q.explanation : 'נסו שוב. ' + q.hint;
        warn(detail + guidance);
        c.wrong = true;
        return;
      }
      locked = true;
      if (!c.wrong) c.first++;
      controls.querySelectorAll('button, input').forEach(control => control.disabled = true);
      feedback.textContent = 'נכון! ' + q.explanation;
      feedback.className = 'mathFeedback mathGood';
      const next = button(c.index + 1 === c.questions.length ? 'לסיכום' : 'לשאלה הבאה', () => {
        c.index++;
        c.wrong = false;
        if (c.index < c.questions.length) renderQuestion();
        else finish();
      }, 'btn warn');
      view.append(next);
      next.focus({preventScroll:true});
      next.scrollIntoView({block:'nearest'});
    }

    if (q.options) {
      controls = el('div', undefined, 'mathChoices');
      for (const label of shuffle(q.options)) {
        controls.append(button(label, () => submit(label === q.options[0]), 'btn mathChoice'));
      }
    } else {
      controls = sheets.render(q, submit, warn);
    }
    view.append(controls, feedback);
    if (nav.getBoundingClientRect().top < 0) nav.scrollIntoView({block:'start'});
  }

  function finish() {
    const c = current;
    const p = progress();
    const first = !p.completed[c.id];
    const points = c.id === 'mock' ? 35 : 20;
    p.completed[c.id] = true;
    if (c.id === 'mock') p.best = Math.max(p.best, c.first);
    if (first) {
      api.getProfile().stats.points += points;
      api.updateUI();
    }
    api.save();
    view.replaceChildren(el('h2', 'כל הכבוד! 🌟'),
      el('p', 'עניתם נכון בניסיון הראשון על ' + c.first + ' מתוך ' + c.questions.length + ' שאלות.', 'mathPrompt'),
      el('p', first ? 'קיבלתם ' + points + ' נקודות!' : 'המשימה כבר הושלמה בעבר.', 'note'));
    const actions = el('div', undefined, 'examActions');
    actions.append(button('חזרה לנושאים', board, 'btn warn'), button('תרגול נוסף', () => start(c.id)));
    view.append(actions);
    if (c.review.length) {
      view.append(el('h3', 'כדאי לחזור על השאלות האלה'));
      const list = el('ol', undefined, 'examReview');
      for (const {topic, q} of c.review) {
        const item = el('li');
        item.append(el('strong', topic + ' · ' + q.prompt));
        if (q.offset || q.degrees) item.append(sheets.diagram(q));
        item.append(el('div', q.explanation));
        list.append(item);
      }
      view.append(list);
    }
  }

  window.MathExam = {
    reset() { if (view && !view.hidden) board(); },
    profileChanged() {
      if (!api) return;
      const profile = api.getProfile();
      if (profile !== activeProfile) {
        activeProfile = profile;
        if (view && !view.hidden) board();
      }
    },
    init(bridge) {
      api = bridge;
      activeProfile = api.getProfile();
      view = document.getElementById('mathExamView');
      game = document.getElementById('mathGameView');
      toggle = document.getElementById('mathExamBtn');
      if (!view || !game || !toggle) return;
      view.lang = 'he';
      toggle.addEventListener('click', () => {
        const show = view.hidden;
        view.hidden = !show;
        game.hidden = show;
        toggle.textContent = show ? '🎮 חזרה למשחק הכפל' : '📝 הכנה למבחן במתמטיקה 27.12';
        if (show) board();
        else current = null;
      });
      if (new URLSearchParams(location.search).get('mode') === 'exam') toggle.click();
    }
  };
})();
