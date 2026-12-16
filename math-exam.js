(() => {
  'use strict';
  const topics = [
    {id:'words', name:'מספרים במילים', icon:'🔤', questions:[
      ['איזה מספר כתוב במילים: שלוש מאות שבעים ושמונה?', ['378','387','308','370'],0,'שלוש מאות = 300, שבעים = 70, ושמונה = 8.'],
      ['איך כותבים במילים את המספר 2,406?', ['אלפיים ארבע מאות ושש','אלפיים ארבעים ושש','מאתיים ארבעים ושש','אלפיים ארבע מאות שישים'],0,'2 אלפים, 4 מאות ו־6 יחידות.'],
      ['איזה מספר הוא חמשת אלפים ושלושים?', ['5,030','5,300','5,003','530'],0,'חמשת אלפים ועוד שלושים.'],
      ['איך כותבים במילים 1,215?', ['אלף מאתיים וחמש עשרה','אלף מאתיים וחמישים','אלף מאה ועשרים וחמש','מאתיים וחמש עשרה'],0,'אלף, מאתיים וחמש עשרה.']]},
    {id:'even', name:'מספרים זוגיים', icon:'👫', questions:[
      ['איזה מספר זוגי?', ['3,248','3,247','3,245','3,241'],0,'מספר המסתיים ב־0, 2, 4, 6 או 8 הוא זוגי.'],
      ['מהו המספר הזוגי הבא אחרי 5,678?', ['5,680','5,679','5,681','5,688'],0,'מוסיפים 2 למספר זוגי.'],
      ['איזה מספר אינו זוגי?', ['4,503','4,502','4,508','4,510'],0,'ספרת היחידות 3 היא אי־זוגית.'],
      ['השלימו מספר זוגי: 1,23□', ['6','1','5','9'],0,'ספרת היחידות 6 זוגית.']]},
    {id:'place', name:'המבנה העשרוני', icon:'🧱', questions:[
      ['במספר 378, כמה מאות, עשרות ויחידות?', ['3 מאות, 7 עשרות, 8 יחידות','3 מאות, 8 עשרות, 7 יחידות','37 מאות ו־8 יחידות','3 מאות ו־78 עשרות'],0,'378 = 300 + 70 + 8.'],
      ['יש 17 חבילות של מדבקות. בכל חבילה יש 10 מדבקות. כמה מדבקות יש בסך הכול?', ['170','17','1,700','107'],0,'כל חבילה היא קבוצה של 10 מדבקות. יש 17 קבוצות כאלה, כלומר 17 עשרות. בסך הכול יש 170 מדבקות (\u206617 × 10 = 170\u2069).'],
      ['מהי ספרת העשרות במספר 170?', ['7','17','70','1'],0,'במספר 170 יש מאה אחת, 7 עשרות ו־0 יחידות. ספרת העשרות היא 7. המאה שווה ל־10 עשרות, ולכן יש במספר 17 עשרות בסך הכול.'],
      ['כמה מאות יש במספר 4,326 לפי ספרת המאות?', ['3','4','2','32'],0,'ספרת המאות היא 3: שלוש מאות.']]},
    {id:'line', name:'ציר המספרים', icon:'📏', questions:[
      ['איזה מספר נמצא בדיוק באמצע בין 5,650 ל־5,660?', ['5,655','5,654','5,660','5,670'],0,'המרחק הוא 10, והמחצית היא 5.'],
      ['איזה מספר נמצא בין 2,190 ל־2,200?', ['2,195','2,189','2,201','2,210'],0,'2,195 גדול מ־2,190 וקטן מ־2,200.'],
      ['מה נמצא 100 אחרי 3,450 על ציר המספרים?', ['3,550','3,460','3,350','4,450'],0,'3,450 + 100 = 3,550.'],
      ['איזה מספר נמצא בדיוק באמצע בין 800 ל־1,000?', ['900','850','950','1,100'],0,'המרחק הוא 200; מחציתו 100.']]},
    {id:'series', name:'סדרות', icon:'🔢', questions:[
      ['השלימו: 1,200, 1,300, 1,400, ___', ['1,500','1,410','1,450','1,600'],0,'בכל צעד מוסיפים 100.'],
      ['השלימו: 750, 740, 730, ___', ['720','735','730','710'],0,'בכל צעד מחסרים 10.'],
      ['השלימו: 2, 4, 6, ___, 10', ['8','7','9','12'],0,'בכל צעד מוסיפים 2.'],
      ['השלימו: 3,050, 3,100, 3,150, ___', ['3,200','3,160','3,250','3,100'],0,'בכל צעד מוסיפים 50.']]},
    {id:'addition', name:'חיבור עד 10,000', icon:'➕', questions:[
      ['כמה הם 2,345 + 1,234?', ['3,579','3,569','3,679','3,479'],0,'מחברים יחידות, עשרות, מאות ואלפים לפי הסדר.'],
      ['כמה הם 4,680 + 320?', ['5,000','4,900','4,910','5,100'],0,'4,680 + 300 = 4,980; מוסיפים עוד 20.'],
      ['כמה הם 3,756 + 2,489?', ['6,245','6,135','5,245','6,145'],0,'שימו לב להעברה בין היחידות, העשרות והמאות.'],
      ['כמה הם 8,500 + 1,500?', ['10,000','9,000','9,500','10,500'],0,'8,500 ועוד 1,500 שווים 10,000.']]},
    {id:'order', name:'סדר פעולות חשבון', icon:'🧮', questions:[
      ['כמה הם 3 + 4 × 2?', ['11','14','10','9'],0,'קודם כפל: 4 × 2 = 8, ואז מוסיפים 3.'],
      ['כמה הם (3 + 4) × 2?', ['14','11','10','9'],0,'קודם סוגריים: 3 + 4 = 7, ואז כופלים ב־2.'],
      ['כמה הם 20 − 12 ÷ 3?', ['16','4','8','12'],0,'קודם חילוק: 12 ÷ 3 = 4, ואז 20 − 4.'],
      ['כמה הם 18 − 5 + 2?', ['15','11','13','9'],0,'חיבור וחיסור באותה דרגה, לכן פותרים משמאל לימין.']]},
    {id:'problems', name:'בעיות מילוליות', icon:'📚', questions:[
      ['בספרייה 1,250 ספרים. הוסיפו 340 ספרים. כמה ספרים יש עכשיו?', ['1,590','1,490','1,600','1,540'],0,'מחברים: 1,250 + 340 = 1,590.'],
      ['בגן חיות 2,375 מבקרים בבוקר ו־1,425 אחר הצהריים. כמה מבקרים בסך הכול?', ['3,800','3,700','3,900','2,800'],0,'מחברים את המבקרים בשני חלקי היום.'],
      ['נועה אספה 480 מדבקות וקיבלה עוד 75. כמה מדבקות יש לה?', ['555','545','505','565'],0,'480 + 75 = 555.'],
      ['בחנות היו 3,600 עפרונות והגיעו עוד 950. כמה יש עכשיו?', ['4,550','4,450','4,500','3,695'],0,'3,600 + 950 = 4,550.']]},
    {id:'angles', name:'זיהוי זוויות', icon:'📐', questions:[
      ['איזו זווית קטנה מזווית ישרה?', ['זווית חדה','זווית קהה','זווית ישרה','זווית שטוחה'],0,'זווית חדה קטנה מ־90 מעלות.'],
      ['כמה מעלות יש בזווית ישרה?', ['90°','45°','180°','120°'],0,'זווית ישרה היא בת 90 מעלות.'],
      ['זווית של 120° היא:', ['קהה','חדה','ישרה','אפס'],0,'120° גדולה מ־90° וקטנה מ־180°, לכן היא קהה.'],
      ['איזו זווית מתאימה לפינה של דף מלבני?', ['זווית ישרה','זווית חדה','זווית קהה','זווית שטוחה'],0,'בפינה של מלבן יש זווית ישרה.']]}
  ];
  let api, view, toggle, game, current = null, activeProfile = null;
  const shuffle = arr => arr.map(v=>({v,sort:Math.random()})).sort((a,b)=>a.sort-b.sort).map(x=>x.v);
  const el = (tag, text, cls) => { const n=document.createElement(tag); if(text!==undefined)n.textContent=text; if(cls)n.className=cls; return n; };
  function button(text, fn, cls='btn') { const b=el('button',text,cls); b.type='button'; b.addEventListener('click',fn); return b; }
  function progress() { const p=api.getProfile(); if(!p.mathExam2712) p.mathExam2712={completed:{},best:0}; return p.mathExam2712; }
  function board() {
    current=null; view.replaceChildren(); const p=progress();
    view.append(el('h2','הכנה למבחן במתמטיקה · 27.12'),el('p','בחרו נושא לתרגול, ואז נסו את מבחן התרגול. כל התשובות כוללות הסבר.','note'));
    const grid=el('div',undefined,'mathExamGrid');
    topics.forEach(t=>{ const b=button(`${t.icon} ${t.name}${p.completed[t.id]?' ✓':''}`,()=>start(t.id),'btn mathTopic'); grid.append(b); });
    grid.append(button('📝 מבחן תרגול מעורב',()=>start('mock'),'btn warn mathTopic'),button('✏️ שרטוט זוויות',drawing,'btn mathTopic')); view.append(grid);
    view.append(el('p',`משימות שהושלמו: ${Object.keys(p.completed).filter(k=>k!=='mock').length}/${topics.length} · השיא במבחן: ${p.best}/9`,'note'));
  }
  function start(id) {
    const isMock=id==='mock'; let questions=isMock?topics.map(t=>({topic:t.name,q:t.questions[Math.floor(Math.random()*t.questions.length)]})):shuffle(topics.find(t=>t.id===id).questions).map(q=>({topic:topics.find(t=>t.id===id).name,q}));
    if(isMock) questions=shuffle(questions); current={id,questions,index:0,first:0,wrong:false,review:[]}; renderQuestion();
  }
  function renderQuestion() {
    const c=current, item=c.questions[c.index], q=item.q; view.replaceChildren();
    view.append(button('← חזרה לנושאים',board),el('h2',c.id==='mock'?'מבחן תרגול מעורב':item.topic),el('p',`שאלה ${c.index+1} מתוך ${c.questions.length} · ${item.topic}`,'note'));
    view.append(el('div',q[0],'mathPrompt')); const choices=el('div',undefined,'mathChoices'), feedback=el('p','','mathFeedback'); feedback.setAttribute('aria-live','polite');
    shuffle(q[1].map((label,i)=>({label,correct:i===q[2]}))).forEach(choice=>choices.append(button(choice.label,()=>{
      if(choice.correct){ if(!c.wrong)c.first++; choices.querySelectorAll('button').forEach(b=>b.disabled=true); feedback.textContent='נכון! '+q[3]; feedback.className='mathFeedback mathGood'; view.append(button(c.index+1===c.questions.length?'לסיכום':'לשאלה הבאה',()=>{c.index++;c.wrong=false;c.index<c.questions.length?renderQuestion():finish();},'btn warn')); }
      else {if(!c.wrong)c.review.push(`${item.topic}: ${q[0]} ${q[3]}`); c.wrong=true; feedback.textContent='כמעט! נסו שוב. '+q[3]; feedback.className='mathFeedback mathBad';}
    },'btn mathChoice'))); view.append(choices,feedback);
  }
  function finish() {
    const c=current,p=progress(),first=!p.completed[c.id]; p.completed[c.id]=true; if(c.id==='mock')p.best=Math.max(p.best,c.first); if(first){api.getProfile().stats.points+=c.id==='mock'?35:20; api.updateUI();} api.save();
    view.replaceChildren(el('h2','כל הכבוד! 🌟'),el('p',`עניתם נכון בניסיון הראשון על ${c.first} מתוך ${c.questions.length} שאלות.`,'mathPrompt'),el('p',first?`קיבלתם ${c.id==='mock'?35:20} נקודות!`:'המשימה כבר הושלמה בעבר.','note'));
    if(c.review.length){view.append(el('h3','כדאי לחזור על:')); const list=el('ul'); c.review.forEach(x=>list.append(el('li',x))); view.append(list);}
    view.append(button('חזרה לנושאים',board,'btn warn'));
  }
  function drawing() {
    current=null; view.replaceChildren(); view.append(button('← חזרה לנושאים',board),el('h2','משרטטים זוויות'),el('p','בחרו זווית, ואז סמנו שלוש נקודות: קצה הקרן הראשונה, קודקוד, וקצה הקרן השנייה. בדקו בעצמכם בעזרת הרמז.','note'));
    const select=el('select'); ['חדה','ישרה','קהה'].forEach(x=>select.append(new Option('זווית '+x,x))); view.append(select);
    const canvas=el('canvas',undefined,'mathCanvas'); canvas.width=600;canvas.height=300;canvas.setAttribute('aria-label','משטח לשרטוט זווית'); view.append(canvas); const context=canvas.getContext('2d');let points=[];
    const hint=el('p','זווית חדה קטנה מ־90°.','note'); view.append(hint); select.addEventListener('change',()=>{hint.textContent=({חדה:'זווית חדה קטנה מ־90°.',ישרה:'זווית ישרה היא בת 90°, כמו פינה של דף.',קהה:'זווית קהה גדולה מ־90° וקטנה מ־180°.'})[select.value];});
    canvas.addEventListener('pointerdown',e=>{if(points.length===3)points=[];const rect=canvas.getBoundingClientRect();points.push([(e.clientX-rect.left)*canvas.width/rect.width,(e.clientY-rect.top)*canvas.height/rect.height]); context.clearRect(0,0,canvas.width,canvas.height);context.strokeStyle='#ffd166';context.fillStyle='#ffd166';context.lineWidth=5;context.lineCap='round';context.beginPath(); points.forEach((p,i)=>i?context.lineTo(...p):context.moveTo(...p));context.stroke();points.forEach(p=>{context.beginPath();context.arc(...p,5,0,Math.PI*2);context.fill();});});
    view.append(button('ניקוי השרטוט',()=>{points=[];context.clearRect(0,0,canvas.width,canvas.height);}));view.append(el('p','השרטוט לבדיקה עצמית ואינו נבדק או נשמר אוטומטית.','note'));
  }
  window.MathExam={reset(){if(view && !view.hidden)board();},profileChanged(){if(!api)return; const p=api.getProfile(); if(p!==activeProfile){activeProfile=p; if(view && !view.hidden)board();}},init(bridge){api=bridge;activeProfile=api.getProfile();view=document.getElementById('mathExamView');game=document.getElementById('mathGameView');toggle=document.getElementById('mathExamBtn');if(!view||!game||!toggle)return;toggle.addEventListener('click',()=>{const show=view.hidden; view.hidden=!show;game.hidden=show;toggle.textContent=show?'🎮 חזרה למשחק הכפל':'📝 הכנה למבחן במתמטיקה 27.12';if(show)board();});if(new URLSearchParams(location.search).get('mode')==='exam')toggle.click();}};
})();
