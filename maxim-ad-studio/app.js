const $=id=>document.getElementById(id);
const names=['Название','Слоган','Логотип','Листовка'];
const descriptions=['Найди своё слово','Скажи, зачем прийти','Нарисуй знак клуба','Собери макет в Supa'];
const icons=['Аа','« ! »','✎','▤'];
const colors=['#d6c4fb','#ffbf96','#bde2f5','#f8db7d'];
let s={};
try{s=JSON.parse(localStorage.getItem('maksim-studio-v1'))||{}}catch{}
let step=-1;
function save(){try{localStorage.setItem('maksim-studio-v1',JSON.stringify(s))}catch{$('msg').textContent='Браузер не смог сохранить работу на устройстве.'}}
function name(){return s['name'+(s.choice||1)]||''}
function done(i){return [()=>Boolean(name().trim()),()=>Boolean((s.slogan||'').trim()),()=>Boolean(s.strokes?.length && s.logoRead?.trim()),()=>checks.every((_,j)=>s['check'+j])][i]()}
const checks=['Вижу заголовок и подзаголовок.','Добавил свой логотип, рисунок или фото и элементы оформления.','Текст зовёт сделать что-то конкретное.','Адрес, телефон и нужное время легко найти.','Скачал файл и проверил имя Макет.png.'];
function cards(){let count=names.filter((_,i)=>done(i)).length;$('progress').textContent='Готово '+count+' из 4';$('cards').innerHTML=names.map((n,i)=>'<button class="card" aria-pressed="'+(step===i)+'" data-step="'+i+'"><span class="tile" style="background:'+colors[i]+'">'+icons[i]+'</span><em>'+(done(i)?'✓ Готово':'Шаг 0'+(i+1))+'</em><b>'+n+'</b><small>'+descriptions[i]+'</small></button>').join('');$('start').textContent=count===4?'Открыть свою работу →':count?'Продолжить занятие →':'Начать с названия →'}
$('cards').onclick=e=>{const b=e.target.closest('button');if(b)openLesson(+b.dataset.step)};
$('start').onclick=()=>{let i=names.findIndex((_,j)=>!done(j));openLesson(i<0?3:i)};
const field=(id,title)=>'<label for="'+id+'">'+title+'</label><input type="text" id="'+id+'" data-field maxlength="180">';
const goals=['Вечерние занятия с роботами','Настолки в выходные','День рождения в клубе','Абонемент на месяц'];
function openLesson(i){step=i;cards();const panel=$('lesson');panel.hidden=false;
const content=[
'<p>В клубе дети собирают роботов, играют в настолки и устраивают турниры. Выбери, на что ты хочешь их позвать.</p><label for="goal">Что рекламируем?</label><select data-field id="goal">'+goals.map(g=>'<option>'+g+'</option>').join('')+'</select>'+field('words','Какие предметы, действия и звуки ты представляешь?')+'<p>Попробуй три способа. Соедини два слова. Преврати звук в слово. Придумай прозвище для места, куда хочется вернуться.</p>'+[1,2,3].map(j=>field('name'+j,'Идея '+j)).join('')+'<label for="choice">Какое название ты запомнил бы на слух?</label><select data-field id="choice"><option value="1">Идея 1</option><option value="2">Идея 2</option><option value="3">Идея 3</option></select>',
'<p>Название отвечает на вопрос «Как зовут клуб?». Слоган — короткая фраза, от которой хочется туда попасть.</p><div class="note" id="carry"></div>'+field('action','Что сможет сделать ребёнок в клубе?')+field('feeling','Что ему захочется рассказать другу?')+'<p>Соедини действие и самое интересное ощущение в одну фразу. Прочитай вслух и убери слова, без которых смысл остаётся.</p>'+field('slogan','Мой слоган'),
'<p>Выбери один предмет, по которому друг догадается, чем вы занимаетесь. Нарисуй на бумаге три маленьких знака. Самый понятный повтори здесь пальцем или мышкой.</p><div class="tools"><label for="ink">Цвет линии</label><input type="color" value="#342c49" id="ink"><button class="alt" id="undo">Отменить штрих</button></div><canvas id="pad" width="800" height="440" aria-label="Поле для рисунка логотипа"></canvas><p>Отойди на шаг. Можно ли узнать знак издалека? Сохрани его для листовки.</p><button class="alt" id="png">Скачать логотип PNG</button>'+field('logoRead','Покажи маленький знак зрителю. Что он узнал?'),
'<p>Открой Supa в соседней вкладке. Оставь эту страницу рядом как памятку.</p><div class="note" id="carry"></div><ol><li>Создай пустой макет изображения. Для тренировки подойдёт вертикальный лист.</li><li>Добавь крупный заголовок и под ним короткий подзаголовок. Попробуй использовать своё название и слоган.</li><li>В разделе «Загрузки» добавь свой логотип в PNG. Расположи его рядом с названием. Повтори один цвет знака в оформлении.</li><li>Выбери предложение из задания клуба. Напиши, что сделать читателю, где находится клуб и как с ним связаться.</li><li>Покажи листовку на пять секунд кому-нибудь дома. Спроси: «Куда тебя позвали? Что ты запомнил?» Поправь то, что было трудно заметить.</li><li>Нажми «Скачать», выбери PNG и назови файл Макет.png.</li></ol><a class="linkbtn" href="https://supa.ru/" target="_blank" rel="noopener">Открыть Supa ↗</a><h3>Проверка листовки</h3>'+checks.map((c,j)=>'<label class="check"><input type="checkbox" data-field id="check'+j+'"> '+c+'</label>').join('')
];
panel.innerHTML='<small>Шаг '+(i+1)+' из 4</small><h2>'+names[i]+'</h2><p><a href="mission.html?stage='+[3,3,4,6][i]+'#race">Разобрать этот этап с Мини-Максимом →</a></p>'+content[i]+'<p id="msg" role="status"></p>'+(i<3?'<button id="next">Дальше · '+names[i+1]+' →</button>':'');
if($('carry'))$('carry').textContent='Твоя цель: '+(s.goal||goals[0])+'\nНазвание: '+(name()||'пока не выбрано')+(i===3?'\nСлоган: '+(s.slogan||'пока не записан'):'');
panel.querySelectorAll('[data-field]').forEach(el=>{if(el.type==='checkbox')el.checked=!!s[el.id];else if(s[el.id]!=null)el.value=s[el.id];el.oninput=()=>{s[el.id]=el.type==='checkbox'?el.checked:el.value;save();cards();if(i===3&&done(3))$('msg').textContent='Проверка пройдена. Твоя листовка готова!';else $('msg').textContent=''}});
if($('next'))$('next').onclick=()=>openLesson(i+1);if(i===2)draw();panel.focus({preventScroll:true});panel.scrollIntoView({block:'start'})}
function draw(){const c=$('pad'),ctx=c.getContext('2d');s.strokes||=[];let active=null,pointer=null;
function paint(){ctx.clearRect(0,0,c.width,c.height);for(const stroke of s.strokes){ctx.strokeStyle=ctx.fillStyle=stroke.color;ctx.lineWidth=7;ctx.lineCap=ctx.lineJoin='round';const pts=stroke.points;ctx.beginPath();ctx.arc(...pts[0],3.5,0,Math.PI*2);ctx.fill();ctx.beginPath();ctx.moveTo(...pts[0]);pts.slice(1).forEach(p=>ctx.lineTo(...p));ctx.stroke()}$('undo').disabled=$('png').disabled=!s.strokes.length}
function point(e){const r=c.getBoundingClientRect();return [Math.round((e.clientX-r.left)*c.width/r.width),Math.round((e.clientY-r.top)*c.height/r.height)]}
c.onpointerdown=e=>{if(active||e.button!==0)return;pointer=e.pointerId;c.setPointerCapture(pointer);active={color:$('ink').value,points:[point(e)]};s.strokes.push(active);paint()};
c.onpointermove=e=>{if(active&&e.pointerId===pointer){active.points.push(point(e));paint()}};
c.onpointerup=c.onpointercancel=e=>{if(e.pointerId===pointer){active=null;pointer=null;save();cards()}};
$('undo').onclick=()=>{s.strokes.pop();paint();save();cards()};$('png').onclick=()=>{let a=document.createElement('a');a.href=c.toDataURL('image/png');a.download='Логотип.png';a.click()};paint()}
cards();
