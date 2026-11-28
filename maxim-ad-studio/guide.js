// Each demonstration uses a separate practice brief. Mission answers stay the child's own.
const stageGuides = [
 ['Разбери письмо','Найдём читателя, событие и действие. Тогда станет ясно, что написать крупно и какие подробности оставить.','Прочитай письмо один раз целиком. Потом найди ответы на три вопроса и проверь каждый по словам заказчика.'],
 ['Направь взгляд','Решим, что человек заметит, проходя мимо. У него может хватить времени всего на одну строку.','Сначала выбери главную новость. Покажи её крупнее, отойди от экрана и посмотри, что ещё можно прочитать.'],
 ['Найди имя и приглашение','Название помогает узнать клуб. Слоган помогает представить, зачем туда идти. Вместе они отвечают на разные вопросы читателя.','Для имени собери слова про занятие. Для слогана возьми действие и его результат. Испытай каждый вариант вслух.'],
 ['Упрости рисунок','Сделаем небольшой знак, по которому клуб можно узнать даже в углу листовки.','Выбери один знакомый предмет. Нарисуй его силуэт, уменьши и оставь детали, по которым предмет легко угадать.'],
 ['Собери эскиз','Расположим части листовки так, чтобы можно было быстро понять предложение и найти следующий шаг. Эскиз легко переделать до работы в редакторе.','Сначала размести главную мысль. Потом положи рядом сведения, которые читатель использует вместе. Проверь порядок глазами гостя.'],
 ['Перенеси эскиз в Supa','Превратим черновик в листовку, которую можно показать зрителю. По его ответу ты поймёшь, что стоит доработать.','Начни с пустого макета. Перенеси заголовок и блоки, добавь свой знак. Посмотри на скачанный PNG, покажи его зрителю и сохрани правку отдельной версией.']
];
function stageGuide(stage, guided) {
 const root=document.getElementById('stage-guide');
 root.replaceChildren();root.open=guided;
 const [title,why,how]=stageGuides[stage];
 function add(parent,tag,text='',cls=''){const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;parent.append(e);return e}
 add(root,'summary','Разбор с Мини-Максимом · '+title);
 const box=add(root,'div','','guide-inner');
 add(box,'h3','Что делаем и зачем');add(box,'p',why);
 add(box,'h3','Как это сделать');add(box,'p',how);
 const area=add(box,'div','','guide-demo');
 const feedback=add(box,'p','','guide-feedback');feedback.setAttribute('role','status');
 function control(parent,label,fn){const b=add(parent,'button',label);b.type='button';b.onclick=fn;return b}
 const result=msg=>{feedback.textContent=msg};
 function options(labels,fn){const group=add(area,'div','','guide-controls');labels.forEach((label,i)=>control(group,label,()=>fn(i)))}
 if(stage===0){
  add(area,'p','Письмо: «Ждём третьеклассников на запуск бумажных самолётов. На площадке есть флажки. Возьмите лист бумаги».');
  const prompts=['Кого зовут?','Что произойдёт?','Что нужно сделать до выхода?'];
  const fragments=['Третьеклассников','Запуск самолётов','На площадке есть флажки','Взять лист бумаги'];
  const answers=[0,1,3];let n=0;const question=add(area,'b',prompts[n]);
  const chosen=add(area,'div','','guide-controls');
  fragments.forEach((word,i)=>control(chosen,word,()=>{
   if(i!==answers[n]){result(['Ищи людей, которым адресовано письмо.','Какое занятие обещает клуб?','Представь свой рюкзак. Что положишь внутрь?'][n]);return}
   const previous=n++;result(['Верно. Теперь понятно, с кем мы разговариваем.','Да. Это причина прийти.','Теперь можно пересказать заказ своими словами. Найди эти три вещи в письме своей миссии.'][previous]);
   question.textContent=prompts[n]||'Третьеклассники → запуск самолётов → взять бумагу';if(n===3)chosen.hidden=true
  }));
 }else if(stage===1){
  add(area,'p','Запуск перенесли в зал. Выбери, что сделать самым заметным. Смотри, как меняется одна и та же афиша.');
  const p=add(area,'div','','guide-poster'),icon=add(p,'span','✈'),headline=add(p,'span','Сегодня запускаем в зале'),detail=add(p,'span','Встречаемся после уроков');
  const parts=[icon,headline,detail];icon.className='spot';options(['Самолёт','Новое место','Время встречи'],i=>{parts.forEach((e,j)=>e.classList.toggle('spot',i===j));result(['Самолёт заметен, но по рисунку трудно понять, куда идти. Попробуй выделить новость.','Теперь зритель первым увидит, куда идти. При другой цели главным может стать другой блок.','Время видно издалека. Но клуб изменил место. Что поможет гостям найти зал?'][i])});
 }else if(stage===2){
  add(area,'p','Я назвал клуб «Бумажное крыло». Пусть друг услышит эти слова в двух разных фразах. Выбери, что лучше подходит в каждый пропуск.');
  let round=0;const question=add(area,'b','«Я занимаюсь в клубе …»');const group=add(area,'div','','guide-controls');
  function draw(){group.replaceChildren();['Бумажное крыло','Сложи — и в полёт!'].forEach((v,i)=>control(group,v,()=>{if(i!==round){result(round?'Ты назвал клуб. Попробуй фразу, которая позовёт друга действовать.':'Это уже приглашение! Какими словами друг сможет назвать клуб?');return}if(!round){round++;question.textContent='«Как позовём друга попробовать?»';result('Слова «бумажное» и «крыло» подсказали имя. Теперь подбери слоган.');draw()}else{group.hidden=true;question.textContent='Бумажное крыло · Сложи — и в полёт!';result('«Сложи» подсказывает действие, «в полёт» — что будет потом. Проговори две свои пары: имя клуба и приглашение другу.')}}))}draw();
 }else if(stage===3){
  add(area,'p','Один самолётик в двух размерах. Нажимай на детали и смотри прежде всего на маленький знак.');
  const row=add(area,'div','','guide-signs');
  const signs=[false,true].map(tiny=>{const frame=add(row,'div','',tiny?'guide-symbol tiny':'guide-symbol');const shape=add(frame,'div','','plane-shape');add(shape,'i');return frame});
  options(['Силуэт','Добавить иллюминаторы','Убрать крыло'],i=>{signs.forEach(e=>e.dataset.mode=String(i));result(['Острый нос и крыло видны даже на маленьком знаке. Какие две части важны для твоего рисунка?','На большом рисунке точки видны. Посмотри на маленький: помогает ли эта деталь узнать самолёт?','Без крыла осталось что-то похожее на стрелку. Верни силуэт и сравни.'][i])});
 }else if(stage===4){
  add(area,'p','Представь, что ты уже решил прийти. Тебе нужно записаться. Проверь, легко ли найти нужные сведения рядом.');
  const poster=add(area,'div','','guide-poster');add(poster,'b','Запусти самолётик!');const blocks=add(poster,'div');
  function arrange(join){blocks.replaceChildren();(join?['Покажем, как сложить крыло','Запись у учителя · кабинет 12']:['Запись у учителя','Покажем, как сложить крыло','Кабинет 12']).forEach(t=>add(blocks,'p',t))}
  arrange(false);options(['Поставить кабинет рядом с записью','Разнести по листовке'],i=>{arrange(i===0);result(i===0?'Теперь в одной строке видно, к кому идти и где его найти. Прочитай только эту строку.':'Глаз перескакивает через рассказ о крыле. Найди в своём заказе две детали, которые стоит держать рядом.')});
 }else{
  add(area,'p','Репетиция перед редактором. В гости к клубу придёт новый ученик. Собери листовку и проверь, сможет ли он найти кабинет.');
  const card=add(area,'div','','guide-poster');let n=0;const prompt=add(area,'b','С чего начнём?');const group=add(area,'div','','guide-controls');
  const rounds=[
   [['Перенести блоки эскиза','Выбирать узор фона'],'Сначала нам нужны главная строка и сведения для гостя. Фон можно выбрать позже.',0],
   [['Скачать сразу','Добавить свой знак'],'Заголовок уже есть. Добавь знак из своей работы, чтобы читатель узнал клуб.',1],
   [['Проверить PNG глазами гостя','Закрыть проект'],'Открой экспорт: что увидит гость на готовой картинке?',0],
   [['Увеличить самолёт','Укрупнить адрес'],'Гость уже понял тему, но пропустил кабинет. Какую строку ему нужно увидеть?',1]
  ];
  function paint(){group.replaceChildren();rounds[n][0].forEach((v,i)=>control(group,v,()=>{if(i!==rounds[n][2]){result(rounds[n][1]);return}if(n===0){add(card,'strong','Запусти самолётик!');add(card,'small','Запись у учителя · кабинет 12');prompt.textContent='Что добавим из своей работы?'}if(n===1){add(card,'span','✈');prompt.textContent='Как проверить экспорт?'}if(n===2)prompt.textContent='Зритель сказал: «Хочу прийти, но куда?» Что поправишь?';if(n===3){card.querySelector('small').className='address-fix';prompt.textContent='Вторая версия готова'}n++;if(n===4){group.hidden=true;result('Теперь запись и кабинет легко прочитать. В Supa сохрани обе версии, чтобы сравнить результат правки.')}else{result('Посмотри, что изменилось, и выбери следующий шаг.');paint()}}))}paint();
 }
 const foot=add(box,'div','','guide-controls');control(foot,'Попробовать заново',()=>stageGuide(stage,true));control(foot,'Перейти к своему заданию ↓',()=>{root.open=false;const target=document.getElementById('body');target.tabIndex=-1;target.focus();target.scrollIntoView({block:'start'})})
}
