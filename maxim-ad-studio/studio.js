const el = id => document.getElementById(id);
const cases = [
  {title:'Планетарий', brief:'Планетарий приглашает ребят 8–11 лет на вечер наблюдения Луны. Встреча 12 апреля в 19:00, зал «Орбита». Телескопы выдадут на месте. Вход свободный, место нужно забронировать на стойке музея.', goal:'Помоги семье выбрать вечер и забронировать место.', verify:'Узнал ли зритель, когда приходить и где забронировать место?'},
  {title:'Обмен книгами', brief:'Школьная библиотека устраивает обмен комиксами 18 мая на большой перемене. Вход через читальный зал. Каждый приносит один прочитанный комикс и выбирает другой. Запись не нужна.', goal:'Помоги однокласснику прийти подготовленным.', verify:'Понял ли зритель, что принести и на какой перемене прийти?'},
  {title:'Старт гонки', brief:'Клуб картинга перенёс старт детской гонки с 12:00 на 14:00. День и место прежние: 7 июня, картодром «Вираж». Участникам нужно отметиться у судьи к 13:40. Шлемы выдаёт клуб.', goal:'Помоги уже записанным гонщикам приехать вовремя.', verify:'Какое время запомнил гонщик? Знает ли он, к кому подойти до старта?'}
];
const roles=['Главная мысль','Важные подробности','Действие и ориентир'];
const places=['Верх','Середина','Низ'];
let data={};
try {data=JSON.parse(localStorage.getItem('studio-practice-v1'))||{}}catch{}
function persist(){try{localStorage.setItem('studio-practice-v1',JSON.stringify(data))}catch{el('stored').textContent='Браузеру не удалось сохранить заметки.'}}
document.querySelectorAll('[data-note]').forEach(node=>{
  node.value=data[node.id]||'';
  node.addEventListener('input',()=>{data[node.id]=node.value;persist()});
});
function show(){const training=location.hash==='#training';
  el('training').hidden=!training;el('revision').hidden=training;
  document.querySelectorAll('.switch a').forEach(a=>{if(a.hash===(training?'#training':'#revision'))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
}
window.addEventListener('hashchange',show);show();
let objectUrl;
el('file').onchange=()=>{
  const file=el('file').files[0];el('compare').hidden=true;el('filemsg').textContent='';
  if(objectUrl)URL.revokeObjectURL(objectUrl);
  if(!file)return;
  if(file.type!=='image/png'){el('filemsg').textContent='Выбери листовку в формате PNG.';return}
  el('second').onload=()=>{el('compare').hidden=false;el('filemsg').textContent='Картинка открыта на этом устройстве. После перезагрузки выбери файл снова.'};
  el('second').onerror=()=>{el('filemsg').textContent='Не получилось открыть изображение. Проверь файл PNG.'};
  objectUrl=URL.createObjectURL(file);el('second').src=objectUrl;
};
cases.forEach((c,i)=>el('case').add(new Option(c.title,i)));
el('case').value=data.current||0;
function current(){return cases[Number(el('case').value)]}
function draft(){const key='case'+el('case').value;
  return data[key] ||= {order:[0,1,2],texts:['','',''],focus:0};
}
function preview(){const d=draft();el('mock').replaceChildren();d.order.forEach(role=>{
  const box=document.createElement('section'), label=document.createElement('small'), text=document.createElement('div');
  label.textContent=roles[role];text.textContent=d.texts[role]||'…';if(d.focus===role)text.className='dominant';
  box.append(label,text);el('mock').append(box);
})}
function resetCoach(){el('coach-face').src='mascot/think.webp';el('feedback').textContent='Какой блок мне прочитать первым? Выдели его крупнее.'}
function render(){
  const c=current(), d=draft();el('order').replaceChildren();
  for(const str of [c.brief,c.goal]){const p=document.createElement('p');p.textContent=str;el('order').append(p)}
  el('slots').replaceChildren();resetCoach();
  d.order.forEach((role,index)=>{
    const row=document.createElement('fieldset'), title=document.createElement('legend');title.textContent=places[index];row.append(title);
    const select=document.createElement('select');select.setAttribute('aria-label','Какой блок поместить '+['наверх','в середину','вниз'][index]);
    roles.forEach((r,j)=>select.add(new Option(r,j)));select.value=role;
    select.onchange=()=>{const target=d.order.indexOf(Number(select.value));[d.order[index],d.order[target]]=[d.order[target],d.order[index]];persist();render()};
    const input=document.createElement('textarea');input.setAttribute('aria-label',roles[role]+': текст для листовки');input.placeholder='Напиши текст для читателя';input.maxLength=220;input.value=d.texts[role];
    input.oninput=()=>{d.texts[role]=input.value;persist();preview();resetCoach()};
    const emphasis=document.createElement('label'), radio=document.createElement('input');radio.type='radio';radio.name='focus';radio.checked=d.focus===role;
    radio.onchange=()=>{d.focus=role;persist();preview();resetCoach()};emphasis.append(radio,' Выделить крупнее');row.append(select,input,emphasis);el('slots').append(row);
  });preview()
}
el('case').onchange=()=>{data.current=Number(el('case').value);persist();render()};
el('test').onclick=()=>{
  const d=draft();const missing=d.order.filter(r=>!d.texts[r].trim());
  const full=d.texts.join(' '), race=el('case').value==='2';
  if(!missing.length && race && (!/14[:.]00/.test(full)||!/13[:.]40/.test(full)||(/12[:.]00/.test(d.texts[d.focus])&&!/14[:.]00/.test(d.texts[d.focus])))){
    el('coach-face').src='mascot/think.webp';el('feedback').textContent='Сверь выделенную строку с заказом: когда теперь старт и к какому времени нужно подойти к судье?';return
  }
  el('coach-face').src=missing.length?'mascot/think.webp':'mascot/happy.webp';
  el('feedback').textContent=missing.length?'Допиши блоки: '+missing.map(r=>roles[r]).join(', ')+'.':'Первым в глаза бросается «'+d.texts[d.focus]+'». Покажи эскиз кому-нибудь на пять секунд. '+current().verify+' Если ответ удивил тебя, попробуй другое расположение или размер.';
};
render();
