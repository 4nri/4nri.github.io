const lessons=[
 {id:'brief',title:'Прочитай заказ',explain:'Перед рисованием ответь на три вопроса. Кого зовут? Что человек сможет сделать? Какой шаг ему нужно сделать после чтения?',example:'<p>«В субботу дети 8–10 лет могут сделать воздушного змея и запустить его в парке. Запись у библиотекаря».</p>',why:'Я подчеркну «дети 8–10 лет», «сделать и запустить» и «запись у библиотекаря». Теперь я знаю, для кого пишу, чем заинтересую и куда направлю.',q:'Шахматный клуб приглашает новичков на первый бесплатный урок. Какую мысль вынести крупно?',a:[['Клуб основан в 2012 году','Это факт о клубе. Представь новичка: понял ли он, что сможет попробовать?'],['Сыграй свою первую партию бесплатно','Да! Новичок сразу понимает, что его ждут и что он сможет сделать.'],['В здании три этажа','Это может помочь найти зал, когда человек уже решил прийти. Что сначала его заинтересует?']],ok:1},
 {id:'name',title:'Придумай название',explain:'Название — это имя клуба, товара или события. Твой «РобоКлуб» отвечает на вопрос «Как это место называется?». Как придумать своё имя? Собери слова из двух корзинок: что здесь делают и что при этом представляешь. Соедини пару, произнеси вслух и проверь, легко ли другу повторить.',example:'<p>Делаем: мастерим, запускаем.</p><p>Видим: ветер, крылья, хвост.</p><p><b>Пробую название: «Крылья ветра».</b></p>',why:'Два знакомых слова вместе вызывают картинку. Название можно поставить рядом со знаком, а занятие объяснить в заголовке.',q:'Теперь у тебя мастерская комиксов. Какая пара слов даст подсказку для названия?',a:[['Кадр + карандаш','Верно. Оба слова связаны с рисованием истории. Попробуй вслух своё название из этой пары.'],['Суббота + этаж','Это время и место. Представь стол художника: какие слова ты возьмёшь оттуда?']],ok:0},
 {id:'slogan',title:'Напиши слоган',explain:'Слоган — короткая фраза, которая помогает запомнить идею рекламы. В твоей листовке «Собери своего робота!» сразу даёт представить занятие. Найди действие, добавь к нему интересный результат и произнеси на одном дыхании.',example:'<p>Действие: собрать змея. Результат: увидеть его в небе.</p><p><b>«Собери — и в небо!»</b></p>',why:'Фраза приглашает действовать. Рядом с рисунком змея она понятна, а адрес и время можно прочитать отдельно.',q:'Клуб анимации учит оживлять рисунки. Какая фраза покажет это ребёнку?',a:[['У нас очень интересно!','Так можно сказать почти о любом кружке. Что именно случится с рисунком?'],['Занятие в 15:00','Это важная подробность. Как сказать, ради чего приходить?'],['Нарисуй — и он оживёт!','Да. Читатель представляет, как его герой двигается.']],ok:2},
 {id:'logo',title:'Упрости логотип',explain:'Возьми один узнаваемый предмет. Оставь силуэт и одну характерную деталь. Мысленно уменьши знак до размера ногтя: что по-прежнему видно?',example:'<span class="kite" aria-label="Двухцветный ромб с хвостиком" role="img"></span><p><b>Змей = ромб + хвост.</b></p>',why:'Хвост подсказывает, что ромб летит. Для первого эскиза хватило двух деталей. На бумаге попробуй нарисовать его по памяти.',q:'Ты рисуешь знак велоклуба. Как проверишь, читается ли он в углу листовки?',a:[['Увеличу на весь экран и добавлю спицы','Вблизи видны мелочи. Но что останется, когда знак уменьшится?'],['Уменьшу и спрошу друга, что он видит','Да! Если велосипед пропал, попробуй сделать колёса крупнее или убрать мелкие детали.']],ok:1},
 {id:'layout',title:'Расставь блоки',explain:'Сначала реши, что глаз увидит с одного взгляда. Сделай это крупнее. Связанные подробности поставь рядом. Покажи читателю, где искать следующий шаг.',example:'<div class="poster"><small>Крылья ветра</small><strong>Запусти своего змея!</strong><span class="fact">Собери его в субботу в парке. Для ребят 8–10 лет.</span><span class="action">Запишись у библиотекаря</span></div>',why:'Прочитай только крупную строку — обещание уже понятно. Затем взгляд находит подробности и запись. Если цель заказа изменится, главным может стать другой блок.',q:'Участники гонки уже записались. Заказчик просит предупредить: старт перенесли с 12:00 на 14:00. Что выделишь?',a:[['Большой логотип клуба','Клуб уже знаком гонщикам. Какая новость повлияет на их планы?'],['Все строки одинаково крупно','Если всё одинаково заметно, человеку придётся искать новость. Выбери одну строку.'],['Новый старт — в 14:00','Верно. Здесь читателю важнее всего новое время. Рядом можно указать сбор и место.']],ok:2},
 {id:'export',title:'Собери в Supa',explain:'Сначала собери черновик из текстовых блоков. Потом добавь свой знак и рисунок. Уменьши листовку на экране и проверь, что читается первым.',example:'<p><b>1.</b> Открой пустой макет. Помести крупный заголовок.</p><p><b>2.</b> Ниже добавь подробности. Сгруппируй действие и контакты.</p><p><b>3.</b> Добавь логотип. Проверь отступы и скачай PNG.</p>',why:'Покажи макет на пять секунд и закрой. Спроси: «Куда тебя звали? Как туда попасть?» Ответ подскажет, какой блок доработать.',q:'Друг запомнил, что можно собрать змея, но не понял, как записаться. Что попробуешь во второй версии?',a:[['Соберу способ записи в отдельный заметный блок','Да. Обещание уже сработало. Проверь после правки, сможет ли друг найти следующий шаг.'],['Увеличу рисунок змея','Друг уже понял тему. Как помочь ему именно с записью?']],ok:0}
];

const by = id => document.getElementById(id);
const lessonStorageKey = 'maxim-school-v1';
const checkStorageKey = 'maxim-school-checks-v1';

function readSchoolData(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && typeof saved === 'object' && !Array.isArray(saved)) return saved;
  } catch {}
  return {};
}

function saveSchoolData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    by('school-save-status').textContent = '';
  } catch {
    by('school-save-status').textContent = 'Браузер не смог сохранить изменения.';
  }
}

const progress = readSchoolData(lessonStorageKey);
const checkProgress = readSchoolData(checkStorageKey);
let index;

function element(tag, text) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  return node;
}

function checkGrade(chapter) {
  return scoreChapterCheck(chapter, checkProgress[chapter]?.result?.answers);
}

function renderTabs() {
  by('topics').replaceChildren();
  let checked = 0;
  lessons.forEach((lesson, i) => {
    const completed = Boolean(checkGrade(lesson.id));
    if (completed) checked++;
    const tab = element('button', (completed ? '✓ ' : (i + 1) + '. ') + lesson.title);
    tab.type = 'button';
    if (i === index) tab.setAttribute('aria-current', 'step');
    tab.onclick = () => goToLesson(i);
    by('topics').append(tab);
  });
  by('school-progress').textContent = 'Пройдено ' + checked + ' из ' + lessons.length + ' проверок.';
}

function lessonPracticed(i) {
  progress[i] = true;
  saveSchoolData(lessonStorageKey, progress);
  by('open-check').hidden = !by('chapter-check').hidden;
}

function renderLesson(i) {
  index = i;
  const lesson = lessons[i];
  by('workbench').hidden = true;
  by('workbench').replaceChildren();
  renderTabs();
  by('number').textContent = 'Урок ' + (i + 1) + ' из ' + lessons.length;
  by('title').textContent = lesson.title;
  by('explain').textContent = lesson.explain;
  by('example').innerHTML = lesson.example;
  by('why').textContent = lesson.why;
  by('question').textContent = lesson.q;
  by('feedback').textContent = '';
  by('face').src = 'mascot/ready.webp';
  by('answers').replaceChildren();

  lesson.a.forEach(([option, response], choice) => {
    const button = element('button', option);
    button.type = 'button';
    button.onclick = () => {
      by('answers').querySelectorAll('button').forEach(node => node.classList.toggle('chosen', node === button));
      const correct = choice === lesson.ok;
      by('feedback').textContent = response;
      by('face').src = 'mascot/' + (correct ? 'happy' : 'think') + '.webp';
      if (correct && (lesson.id === 'name' || lesson.id === 'slogan')) creative(i);
      else if (correct) lessonPracticed(i);
      else by('workbench').hidden = true;
    };
    by('answers').append(button);
  });
  renderChapterExample(lesson.id, by('chapter-example'), checkProgress, () => saveSchoolData(checkStorageKey, checkProgress));
  renderCheck();
}

function goToLesson(i) {
  history.replaceState(null, '', '#' + lessons[i].id);
  renderLesson(i);
  by('title').focus();
}

function beginCheck() {
  const chapter = lessons[index].id;
  const saved = checkProgress[chapter] ||= {};
  saved.draft = chapterChecks[chapter].map(() => null);
  saveSchoolData(checkStorageKey, checkProgress);
  renderCheck();
  by('chapter-check-title').focus();
}

function makeCheckForm(chapter, saved, status) {
  const form = element('form');
  const questions = chapterChecks[chapter];
  const choices = questions.map((question, i) => {
    const group = element('fieldset');
    group.className = 'check-question';
    group.append(element('legend', (i + 1) + '. ' + question.prompt));
    const inputs = question.options.map((option, choice) => {
      const label = element('label');
      label.className = 'check-option';
      const radio = element('input');
      radio.type = 'radio';
      radio.name = 'chapter-answer-' + i;
      radio.checked = saved.draft[i] === choice;
      radio.onchange = () => {
        saved.draft[i] = choice;
        status.textContent = '';
        saveSchoolData(checkStorageKey, checkProgress);
      };
      label.append(radio, element('span', option));
      group.append(label);
      return radio;
    });
    form.append(group);
    return inputs;
  });

  const submit = element('button', 'Проверить ответы');
  submit.type = 'submit';
  form.append(submit);
  form.onsubmit = event => {
    event.preventDefault();
    const answers = choices.map(options => options.findIndex(option => option.checked));
    const result = recordChapterCheck(chapter, answers, saved.result);
    if (!result) {
      status.textContent = 'Ответь на оба вопроса.';
      choices[answers.indexOf(-1)]?.[0]?.focus();
      return;
    }

    saved.result = result;
    delete saved.draft;
    saveSchoolData(checkStorageKey, checkProgress);
    renderTabs();
    renderCheck();
    status.focus();
  };
  return form;
}

function makeCheckReview(chapter, result, grade) {
  const list = element('ol');
  list.className = 'check-review';
  chapterChecks[chapter].forEach((question, i) => {
    const item = element('li');
    item.append(element('strong', question.prompt));
    if (!grade.correct[i]) {
      item.append(element('p', 'Ты выбрал «' + question.options[result.answers[i]] + '»'));
      item.append(element('p', 'Подходит вариант «' + question.options[question.answer] + '»'));
    }
    item.append(element('p', (grade.correct[i] ? 'Верно. ' : '') + question.explanation));
    list.append(item);
  });
  return list;
}

function renderPractice(chapter, saved) {
  const area = by('chapter-practice');
  const practice = chapterPractice[chapter];
  area.replaceChildren();
  area.hidden = !practice;
  if (!practice) return;

  const label = element('label', practice.label);
  label.htmlFor = 'practice-note';
  const field = element('textarea');
  field.id = label.htmlFor;
  field.rows = 3;
  field.maxLength = 450;
  field.value = typeof saved.practice === 'string' ? saved.practice : '';
  field.oninput = () => {
    saved.practice = field.value;
    saveSchoolData(checkStorageKey, checkProgress);
  };
  area.append(element('h3', 'Задание с эскизом'), element('p', practice.prompt), label, field);
}

function renderCheck() {
  const { id: chapter } = lessons[index];
  const saved = checkProgress[chapter];
  const grade = checkGrade(chapter);
  const editing = Array.isArray(saved?.draft);
  const visible = Boolean(grade) || editing;
  const lastLesson = index === lessons.length - 1;
  by('open-check').hidden = !progress[index] || visible;
  by('next').hidden = !grade || lastLesson;
  by('finish').hidden = !grade || !lastLesson;
  by('chapter-check').hidden = !visible;
  by('chapter-practice').hidden = true;

  const status = by('chapter-check-status');
  const content = by('chapter-check-content');
  status.textContent = '';
  content.replaceChildren();
  if (!visible) return;

  if (editing) {
    content.append(makeCheckForm(chapter, saved, status));
    return;
  }

  const total = chapterChecks[chapter].length;
  status.textContent = 'Верно ' + grade.score + ' из ' + total + '.';
  if (saved.result.firstScore !== grade.score) {
    status.textContent += ' С первой попытки было ' + saved.result.firstScore + ' из ' + total + '.';
  }
  const retry = element('button', 'Попробовать ещё раз');
  retry.className = 'alt';
  retry.type = 'button';
  retry.onclick = beginCheck;
  content.append(makeCheckReview(chapter, saved.result, grade), retry);
  renderPractice(chapter, saved);
}

by('open-check').onclick = beginCheck;
by('next').onclick = () => goToLesson(index + 1);
const lessonFromHash = () => lessons.findIndex(lesson => '#' + lesson.id === location.hash);
window.addEventListener('hashchange', () => {
  const i = lessonFromHash();
  if (i >= 0) renderLesson(i);
});
const firstUnchecked = lessons.findIndex(lesson => !checkGrade(lesson.id));
const requestedLesson = lessonFromHash();
renderLesson(requestedLesson >= 0 ? requestedLesson : firstUnchecked >= 0 ? firstUnchecked : lessons.length - 1);


function creative(i){
 const isName=i===1;
 const key='maxim-creative-'+i;
 const draft=readSchoolData(key);
 const store=()=>saveSchoolData(key,draft);
 const box=by('workbench');box.hidden=false;box.innerHTML='';
 function add(tag,text){const n=document.createElement(tag);n.textContent=text;box.append(n);return n}
 add('h3',isName?'Миссия «Ловец имён»':'Миссия «Мастер фразы»');
 add('p','Новый заказ: школьная радиостудия. Здесь дети записывают смешные истории для одноклассников.');
 const lines=isName?[
 ['one','Какие предметы видит ведущий? Запиши одно слово.'],
 ['two','Что слышит слушатель? Запиши слово или звук.'],
 ['idea','Соедини или измени слова. Как бы ты назвал радиостудию?'],
 ['reason','Произнеси: «Привет! В эфире …». Какое слово в названии напоминает о студии?']
 ]:[
 ['one','Что сможет сделать ребёнок у микрофона? Начни с глагола.'],
 ['two','Что произойдёт, когда одноклассники услышат историю?'],
 ['idea','А теперь позови друга на радио одной короткой фразой.'],
 ['reason','Прочитай вслух. Что слушатель представит, услышав твою фразу?']
 ];
 lines.splice(3,0,['alternative',isName?'Попробуй другое имя: придумай студии прозвище.':'Попробуй вторую фразу: что почувствует слушатель?']);
 for(const [k,label] of lines){const l=add('label',label),f=add('input','');f.id='creative-'+k;l.htmlFor=f.id;f.type='text';f.maxLength=180;f.value=draft[k]||'';f.oninput=()=>{draft[k]=f.value;store();msg.textContent=''}}
 const pick=add('select','');pick.setAttribute('aria-label','Какой вариант положить в коллекцию?');pick.add(new Option('Мой первый вариант','idea'));pick.add(new Option('Мой второй вариант','alternative'));pick.value=draft.pick||'idea';pick.onchange=()=>{draft.pick=pick.value;store();msg.textContent=''};
 const hint=add('details',''),title=document.createElement('summary'),tip=document.createElement('p');title.textContent='Застрял? Мини-Максим даст подсказку';tip.textContent=isName?'Оглянись в воображаемой студии: что стоит на столе? Потом закрой глаза: что доносится из наушников? Замени половинку одного слова и послушай, как звучит.':'Вообрази, что друг уже у микрофона. Что бы ты сказал ему перед записью? Убери одно слово и проверь, остался ли смысл.';hint.append(title,tip);
 const btn=add('button','Положить идею в коллекцию'),msg=add('p','');msg.setAttribute('role','status');
 function award(){const missing=lines.find(([k])=>!(draft[k]||'').trim());if(missing){msg.textContent='Остался шаг: '+missing[1];by('creative-'+missing[0]).focus();return}
 if(draft.idea.trim().toLowerCase()===draft.alternative.trim().toLowerCase()){msg.textContent='Попробуй другой образ или другое действие для второго варианта.';return}
 draft.saved=draft[pick.value];store();lessonPracticed(i);msg.textContent='★ '+(isName?'Ловец имён':'Мастер фразы')+' · В твоей коллекции: «'+draft.saved+'».';
 by('face').src='mascot/happy.webp'}
 btn.onclick=award;
 if(draft.saved && draft.saved===draft[pick.value] && lines.every(([k])=>draft[k]?.trim())){msg.textContent='★ Твоя сохранённая идея: «'+draft.saved+'»'}
}
