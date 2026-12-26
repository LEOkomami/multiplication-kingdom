// Written and visual exercises shared by the review sheets, topics and mixed exam.
'use strict';
window.createMathWorksheets = function ({ math, el, button }) {

  const places = ['מאות', 'עשרות', 'יחידות'];
  const digits = n => [Math.floor(n / 100), Math.floor(n / 10) % 10, n % 10];
  const number = n => n.toLocaleString('en-US');
  const equation = (a, b) => math(number(a) + ' + ' + number(b) + ' = ' + number(a + b));

  // Commas are optional, but a misplaced separator must not change the answer.
  function readNumber(value) {
    const text = value.trim();
    if (!/^(?:0|[1-9]\d*|[1-9]\d{0,2}(?:,\d{3})+)$/.test(text)) return null;
    return Number(text.replaceAll(',', ''));
  }

  function written(prompt, fields, answer, hint, explanation) {
    return {
      prompt, fields, hint, explanation,
      check: typeof answer === 'function' ? answer : values => answer.every((n, i) => values[i] === n)
    };
  }

  function wordAnswer(text) {
    const words = text.normalize('NFD').replace(/[\u0591-\u05BD\u05BF\u05C1\u05C2\u05C7]/g, '')
      .replace(/[-־,]/g, ' ').trim().replace(/\s+/g, ' ').replace(/[.!]$/, '');
    return /^חמשת אלפים ו?תשע מאות ו?שלו?שים ושש$/.test(words);
  }

  const inWords = {
    ...written('כתבו במילים את המספר 5,936.', ['המספר במילים'], ([text]) => wordAnswer(text),
      'קראו כל חלק לפי הסדר. ' + math('5,000 + 900 + 30 + 6') + '.',
      'את המספר 5,936 כותבים ״חמשת אלפים תשע מאות שלושים ושש״.'),
    hebrew: true,
    tiles: ['שש', 'תשע', 'אלפים', 'ושש', 'שלושים', 'חמשת', 'מאות', 'שישים']
  };
  const more = written('איזה מספר גדול מ־5,936 ב־100 בדיוק?', ['המספר הגדול יותר'], [6036],
    'הוסיפו מאה אחת. מה קורה כשמוסיפים מאה ל־9 מאות?',
    'עשר מאות הן אלף אחד. ' + equation(5936, 100) + '.');
  const less = written('איזה מספר קטן מ־5,936 ב־37 בדיוק?', ['המספר הקטן יותר'], [5899],
    'חסרו קודם 30 ואחר כך עוד 7.',
    'אחרי חיסור 30 מקבלים 5,906. כעת ' + math('5,906 − 7 = 5,899') + '.');
  const rearrange = written('כתבו מספר זוגי גדול מ־5,936. השתמשו בכל אחת מהספרות 5, 9, 3 ו־6 פעם אחת בלבד.',
    ['מספר זוגי'], ([n]) => n > 5936 && n % 2 === 0 && String(n).split('').sort().join('') === '3569',
    'רק 6 יכולה להיות ספרת היחידות. נסו לשים את הספרה הגדולה ביותר במקום האלפים.',
    'המספרים 9,356 ו־9,536 מתאימים. שניהם גדולים מ־5,936, מסתיימים ב־6 ומשתמשים בכל ספרה פעם אחת.');
  const expanded = written('השלימו את המספר החסר בפירוק של 1,634.', ['המספר החסר'], [600],
    'בדקו איזו ספרה נמצאת במקום המאות. מה הערך שלה?',
    '6 מאות שוות 600. ' + math('1,634 = 1,000 + 600 + 30 + 4') + '.');
  expanded.row = ['1,634 = 1,000 +', null, '+ 30 + 4'];

  const byTen = written('השלימו את שלושת המספרים הבאים בסדרה. קראו משמאל לימין.',
    ['המספר השלישי', 'המספר הרביעי', 'המספר החמישי'], [2274, 2284, 2294],
    'בדקו בכמה גדל המספר מ־2,254 ל־2,264. המשיכו באותה קפיצה.',
    'מוסיפים 10 בכל פעם. ' + math('2,254 → 2,264 → 2,274 → 2,284 → 2,294') + '.');
  byTen.row = ['2,254 → 2,264 →', null, '→', null, '→', null];
  const neighbors = written('השלימו את המספר שלפני 1,279 ואת שני המספרים שאחרי 1,280. קראו משמאל לימין.',
    ['לפני 1,279', 'אחרי 1,280', 'המספר האחרון'], [1278, 1281, 1282],
    'המספרים עולים ב־1 בכל צעד. כדי למצוא את המספר הראשון, חזרו צעד אחד אחורה.',
    'אלה מספרים עוקבים. ' + math('1,278 → 1,279 → 1,280 → 1,281 → 1,282') + '.');
  neighbors.row = [null, '→ 1,279 → 1,280 →', null, '→', null];

  const standard = written('פרקו את 276 למאות, לעשרות וליחידות. כתבו ספרה אחת בכל מקום.', places, [2, 7, 6],
    'כל ספרה במספר מתאימה למקום שלה. התחילו בספרת היחידות מימין.',
    'ב־276 יש 2 מאות, 7 עשרות ו־6 יחידות. ' + math('200 + 70 + 6 = 276') + '.');
  const sixteen = written('יש לנו 16 יחידות. כמה מאות וכמה עשרות נוסיף כדי לקבל 276? מספיק למצוא דרך אחת.',
    ['מאות', 'עשרות'], ([h, t]) => 100 * h + 10 * t + 16 === 276,
    'החסירו 16 מ־276. פרקו את מה שנשאר למאות ולעשרות.',
    'אפשר להוסיף 2 מאות ו־6 עשרות. ' + math('200 + 60 + 16 = 276') + '. אפשר גם להחליף כל מאה ב־10 עשרות.');
  const seventeen = written('יש לנו 17 עשרות. כמה יחידות נוסיף כדי להגיע ל־276 אם מותר להוסיף רק יחידות?',
    ['יחידות להוספה'], [106], '17 עשרות הן 170. כמה חסר מ־170 עד 276?',
    'מחסרים ' + math('276 − 170 = 106') + '. צריך להוסיף 106 יחידות. אפשר גם לקבץ 100 מהן למאה אחת.');
  const regroup = written('כבר יש לנו 17 עשרות. כמה מאות וכמה יחידות נוסיף כדי לקבל 276? השאירו פחות מ־10 יחידות בודדות.',
    ['מאות', 'יחידות בודדות'], [1, 6], '17 עשרות הן 170. בדקו כמה חסר ל־276 ופרקו את ההפרש למאות וליחידות.',
    'חסרות 106 יחידות. מקבצים אותן למאה אחת ו־6 יחידות. ' + math('100 + 170 + 6 = 276') + '.');

  const notebook = [inWords, more, less, rearrange, expanded, byTen, neighbors, standard, sixteen, seventeen, regroup];

  function blockQuestion(base, add) {
    const parts = digits(add).map((n, i) => n ? n + ' ' + places[i] : '').filter(Boolean);
    const description = parts.length === 1 ? parts[0] : parts.slice(0, -1).join(', ') + ' ו־' + parts.at(-1);
    const q = written('הוסיפו למספר ' + base + ' עוד ' + description + '. השלימו את הציור ואת התרגיל.',
      ['כמה הוספתם?', 'מה הסכום?'], [add, base + add],
      'כל ריבוע שווה 100, כל קו ארוך שווה 10 וכל קו קצר שווה 1. ספרו רק את הסימנים שהוספתם כדי למצוא את המחובר השני.',
      'מוסיפים ' + description + ', כלומר ' + add + '. התרגיל הוא ' + equation(base, add) + '.');
    q.row = [String(base) + ' +', null, '=', null];
    q.blocks = { base, add };
    return q;
  }

  const blocks = [[230,40], [312,3], [433,50], [503,200], [210,304], [201,333],
    [421,230], [222,55], [400,223]].map(([base, add]) => blockQuestion(base, add));

  const line = [3, 5, 8].map(offset => ({
    ...written('איזה מספר מסומן בסימן שאלה על ציר המספרים? כל קפיצה שווה ל־1.', ['המספר המסומן'], [5650 + offset],
      'התחילו ב־5,650 וספרו את הקפיצות ימינה עד לסימן השאלה.',
      'מתקדמים ' + offset + ' צעדים מ־5,650. ' + equation(5650, offset) + '.'),
    offset
  }));
  const angleNames = ['חדה', 'ישרה', 'קהה'];
  const angles = [45, 90, 135].map((degrees, i) => ({
    prompt: 'איזו זווית מסומנת בציור?',
    options: [angleNames[i], ...angleNames.filter(name => name !== angleNames[i]), 'שטוחה'].map(name => 'זווית ' + name),
    degrees,
    hint: 'השוו את הפתח המסומן לפינה של דף מלבני. האם הוא צר יותר, שווה לה או רחב יותר?',
    explanation: ['הפתח צר מפינה של דף, ולכן הזווית חדה.', 'הפתח שווה לפינה של דף. זו זווית ישרה של 90 מעלות.',
      'הפתח רחב מזווית ישרה וקטן מזווית שטוחה, ולכן הזווית קהה.'][i]
  }));
  const drawings = angleNames.map((type, i) => ({
    draw: type,
    prompt: 'שרטטו זווית ' + type + ' בעזרת שלוש נקודות שונות.',
    hint: ['צרו פתח קטן מפינה של דף.','נסו לצייר קו אופקי וקו אנכי שנפגשים בקודקוד.',
      'צרו פתח רחב מפינה של דף, אבל אל תציירו קו ישר.'][i],
    explanation: ['זווית חדה קטנה מ־90 מעלות.', 'בזווית ישרה יש 90 מעלות.',
      'זווית קהה גדולה מ־90 מעלות וקטנה מ־180 מעלות.'][i]
  }));

  function diagram(q) {
    if (q.offset) {
      const axis = el('div', undefined, 'examAxis');
      axis.dir = 'ltr';
      axis.setAttribute('role', 'img');
      axis.setAttribute('aria-label', 'ציר מ־5,650 עד 5,660. סימן השאלה נמצא ' + q.offset + ' צעדים מימין ל־5,650.');
      for (let i = 0; i <= 10; i++) {
        const label = i === 0 ? '5,650' : i === 10 ? '5,660' : i === q.offset ? '?' : '';
        axis.append(el('span', label, i === q.offset ? 'examMarker' : ''));
      }
      return axis;
    }

    const canvas = el('canvas', undefined, 'examAngle');
    canvas.width = 540;
    canvas.height = 290;
    const ctx = canvas.getContext('2d');
    const a = q.degrees * Math.PI / 180;
    ctx.translate(270, 244);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 70, -a, 0);
    ctx.fillStyle = '#ffd16644';
    ctx.fill();
    ctx.strokeStyle = '#ffd166';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(0, 0, 70, -a, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(205, 0);
    ctx.lineTo(0, 0);
    ctx.lineTo(205 * Math.cos(a), -205 * Math.sin(a));
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#e8ecff';
    ctx.stroke();
    canvas.setAttribute('aria-label', 'קרן אחת פונה ימינה והשנייה ' +
      ({45:'באלכסון ימינה ולמעלה', 90:'ישר למעלה', 135:'באלכסון שמאלה ולמעלה'})[q.degrees]);
    return canvas;
  }

  // An integer grid makes an exact right angle achievable with a finger or keyboard.
  function classify([p, v, r]) {
    const ax = p.x - v.x, ay = p.y - v.y, bx = r.x - v.x, by = r.y - v.y;
    if (ax * by === ay * bx) return null;
    const dot = ax * bx + ay * by;
    return dot === 0 ? 'ישרה' : dot > 0 ? 'חדה' : 'קהה';
  }

  function drawAngle(q, submit, warn) {
    const box = el('div', undefined, 'examSketch');
    const stage = el('div', undefined, 'examDots');
    stage.dir = 'ltr';
    const points = [];
    const status = el('p', '', 'examGuide');
    status.setAttribute('aria-live', 'polite');
    const dots = [];
    const canvas = el('canvas');
    canvas.width = 720;
    canvas.height = 400;
    const ctx = canvas.getContext('2d');
    stage.append(canvas);
    const undo = button('ביטול נקודה', () => { points.pop(); refresh(); });
    const reset = button('ניקוי השרטוט', () => { points.length = 0; refresh(); });
    const check = button('בדיקה', () => {
      const actual = classify(points);
      if (!actual) return warn('שלוש הנקודות נמצאות על קו ישר. בטלו נקודה ובחרו נקודה מחוץ לקו.');
      submit(actual === q.draw, 'שרטטתם זווית ' + actual + '. נסו לשרטט זווית ' + q.draw + '. ');
    }, 'btn warn');
    function refresh() {
      warn('');
      status.textContent = ['בחרו נקודה להתחלת הקו הראשון.', 'בחרו את הקודקוד, הפינה שבה ייפגשו הקווים.',
        'בחרו נקודה לסיום הקו השני.', 'בדקו את הזווית או שנו את השרטוט.'][points.length];
      check.disabled = points.length !== 3;
      undo.disabled = reset.disabled = !points.length;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.beginPath();
      points.forEach(({x,y}, i) => i ? ctx.lineTo(x*80+40, y*80+40) : ctx.moveTo(x*80+40, y*80+40));
      ctx.strokeStyle = '#ffd166';
      ctx.lineWidth = 7;
      ctx.stroke();
      dots.forEach((dot, i) => {
        const order = points.findIndex(p => p.y * 9 + p.x === i);
        dot.setAttribute('aria-pressed', String(order >= 0));
        dot.disabled = order >= 0 || points.length === 3;
        dot.classList.toggle('vertex', order === 1);
      });
    }
    for (let y = 0; y < 5; y++) {
      for (let x = 0; x < 9; x++) {
        const dot = button('', () => { points.push({x,y}); refresh(); }, 'examDot');
        dot.setAttribute('aria-label', 'שורה ' + (y+1) + ', עמודה ' + (x+1) + ' משמאל');
        stage.append(dot);
        dots.push(dot);
      }
    }
    const controls = el('div', undefined, 'examActions');
    controls.append(check, undo, reset);
    box.append(status, stage, controls);
    refresh();
    return box;
  }
  function blockBuilder(form, {base, add}) {
    const start = digits(base);
    const added = [0, 0, 0];
    const target = digits(add);
    const grid = el('div', undefined, 'examBlocks');
    grid.dir = 'ltr';
    const example = el('details', undefined, 'blockExample');
    example.append(el('summary', 'איך מציירים בקיצור?'),
      el('p', 'ריבוע שווה 100, קו ארוך שווה 10 וקו קצר שווה 1. כדי להוסיף 2 עשרות ל־156 מוסיפים שני קווים ארוכים. ' + equation(156, 20) + '.'));
    form.append(el('p', 'המספר ההתחלתי מסומן בלבן. הוסיפו סימנים בעזרת כפתורי הפלוס ואז כתבו כמה הוספתם ומה הסכום.', 'examGuide'), example, grid);
    places.forEach((label, i) => {
      const column = el('div', undefined, 'blockColumn');
      const marks = el('div', undefined, 'blockMarks');
      const tools = el('div', undefined, 'blockTools');
      const minus = button('−', () => { added[i]--; refresh(); });
      const plus = button('+', () => { added[i]++; refresh(); });
      minus.setAttribute('aria-label', 'הפחתה בעמודת ' + label);
      plus.setAttribute('aria-label', 'הוספה בעמודת ' + label);
      function refresh() {
        marks.replaceChildren();
        for (let k = 0; k < start[i] + added[i]; k++) {
          marks.append(el('i', undefined, 'blockMark block' + i + (k >= start[i] ? ' extra' : '')));
        }
        marks.setAttribute('aria-label', label + ' בהתחלה ' + start[i] + ', נוספו ' + added[i]);
        minus.disabled = !added[i];
        plus.disabled = start[i] + added[i] >= 9;
      }
      marks.setAttribute('role', 'img');
      marks.setAttribute('aria-live', 'polite');
      tools.append(minus, plus);
      column.append(el('strong', label + ' (' + [100,10,1][i] + ')'), marks, tools);
      grid.append(column);
      refresh();
    });
    return () => added.every((count, i) => count === target[i]);
  }

  function render(q, submit, warn) {
    if (q.draw) return drawAngle(q, submit, warn);
    const form = el('form', undefined, 'examEntry');
    const checkBlocks = q.blocks && blockBuilder(form, q.blocks);
    const row = el('div', undefined, 'entryRow');
    row.dir = q.hebrew || !q.row ? 'rtl' : 'ltr';
    const inputs = q.fields.map(label => {
      const input = el('input');
      input.type = 'text';
      input.dir = q.hebrew ? 'rtl' : 'ltr';
      input.inputMode = q.hebrew ? 'text' : 'numeric';
      input.autocomplete = 'off';
      input.spellcheck = false;
      input.maxLength = q.hebrew ? 90 : 7;
      input.setAttribute('aria-label', label);
      return input;
    });
    if (q.row) {
      let i = 0;
      for (const part of q.row) row.append(part === null ? inputs[i++] : el('span', part));
    } else {
      inputs.forEach((input, i) => {
        const label = el('label', q.fields[i]);
        label.append(input);
        row.append(label);
      });
    }
    if (q.hebrew) {
      row.classList.add('wordEntry');
      form.append(el('p', 'אפשר להקליד או לבחור מילים לפי הסדר.', 'examGuide'));
    }
    form.append(row);
    if (q.tiles) {
      const input = inputs[0];
      const bank = el('div', undefined, 'examActions');
      for (const word of q.tiles) {
        bank.append(button(word, () => { input.value = (input.value.trim() + ' ' + word).trim(); }));
      }
      bank.append(button('מחיקת מילה', () => { input.value = input.value.trim().split(/\s+/).slice(0,-1).join(' '); }));
      form.append(bank);
    }
    const check = el('button', 'בדיקה', 'btn warn');
    check.type = 'submit';
    form.append(check);
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (check.disabled) return;
      const values = inputs.map(input => q.hebrew ? input.value.trim() : readNumber(input.value));
      const missing = values.findIndex(v => v === null || v === '');
      if (missing >= 0) {
        warn(q.hebrew ? 'כתבו את המספר במילים או בחרו מילים.' : 'מלאו כל משבצת במספר שלם בספרות.');
        inputs[missing].focus();
        return;
      }
      const drawingOK = !checkBlocks || checkBlocks();
      const answerOK = q.check(values);
      let detail = '';
      if (!drawingOK && answerOK) detail = 'התרגיל נכון. השלימו גם את הציור. ';
      if (checkBlocks && drawingOK && !answerOK) detail = 'הציור נכון. בדקו את המספרים בתרגיל. ';
      submit(answerOK && drawingOK, detail);
    });
    return form;
  }

  return {
    sets: [
      {id:'blocks', name:'ציור בקיצור וחיבור', questions:blocks},
      {id:'notebook', name:'דף החזרה במחברת', questions:notebook},
      {id:'draw', name:'שרטוט זוויות', questions:drawings}
    ],
    byTopic: {
      words:[inWords], even:[rearrange], place:[standard, sixteen, seventeen, regroup, expanded],
      line, series:[byTen, neighbors], addition:[more, ...blocks], angles:[...angles, ...drawings]
    },
    diagram, render
  };
};
