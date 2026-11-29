const chapterExamples = {
  logo: {
    title: 'Собери знак для клуба садоводов',
    instruction: 'Перетаскивай детали между двумя полями или используй кнопки. Смотри на маленький знак. Что помогает узнать растение?',
    items: { leaf: 'Лист', stem: 'Стебель', dots: 'Точки' },
    initial: ['leaf', 'dots'],
  },
  layout: {
    title: 'Расставь блоки листовки',
    instruction: 'Клуб зовёт новичков построить первый поезд. Перетащи блоки или нажимай «Выше» и «Ниже». Что новичок должен увидеть первым?',
    items: {
      headline: ['Приглашение', 'Построй свой первый поезд!'],
      details: ['Подробности', 'Суббота, 12:00 · кабинет 8'],
      action: ['Действие', 'Запишись у учителя'],
    },
    initial: ['action', 'details', 'headline'],
  },
};

function attachPieceDrag(piece, handle, board, onDrop) {
  let active;
  const targetAt = event => {
    const target = document.elementFromPoint(event.clientX, event.clientY)?.closest('[data-drop]');
    return board.contains(target) ? target : null;
  };
  const track = event => {
    const { ghost, offsetX, offsetY } = active;
    ghost.style.transform = 'translate3d(' + (event.clientX - offsetX) + 'px,' + (event.clientY - offsetY) + 'px,0)';
    const target = targetAt(event);
    if (target !== active.target) {
      active.target?.classList.remove('move-over');
      target?.classList.add('move-over');
      active.target = target;
    }
  };
  const cancel = () => {
    if (!active) return;
    active.ghost.remove();
    active.target?.classList.remove('move-over');
    piece.classList.remove('move-source');
    active = null;
  };

  handle.onpointerdown = event => {
    if (active || !event.isPrimary || event.button !== 0) return;

    const bounds = piece.getBoundingClientRect();
    const ghost = piece.cloneNode(true);
    ghost.classList.add('move-ghost');
    ghost.setAttribute('aria-hidden', 'true');
    ghost.inert = true;
    ghost.style.width = bounds.width + 'px';
    document.body.append(ghost);
    active = {
      pointerId: event.pointerId,
      ghost,
      offsetX: event.clientX - bounds.left,
      offsetY: event.clientY - bounds.top,
      target: null,
    };
    piece.classList.add('move-source');
    handle.setPointerCapture(event.pointerId);
    track(event);
  };
  handle.onpointermove = event => {
    if (active?.pointerId === event.pointerId) track(event);
  };
  handle.onpointerup = event => {
    if (active?.pointerId !== event.pointerId) return;
    const target = targetAt(event);
    cancel();
    if (target) onDrop(target.dataset.drop);
  };
  handle.onpointercancel = handle.onlostpointercapture = event => {
    if (active?.pointerId === event.pointerId) cancel();
  };
}

function moveHandle(label) {
  const handle = element('span');
  handle.className = 'move-handle';
  const grip = element('span', '⠿');
  grip.setAttribute('aria-hidden', 'true');
  handle.append(grip);
  if (label) handle.append(element('span', label));
  else handle.setAttribute('aria-hidden', 'true');
  return handle;
}

function moveButton(text, label, action) {
  const button = element('button', text);
  button.type = 'button';
  button.className = 'move-command alt';
  button.setAttribute('aria-label', label);
  button.onclick = action;
  return button;
}

function renderLogoBoard(board, items, positions, update) {
  const previews = element('div');
  previews.className = 'sign-previews';
  for (const [size, title] of [['large', 'Крупно'], ['small', 'На листовке']]) {
    const preview = element('div');
    const frame = element('div');
    frame.className = 'sign-preview sign-preview-' + size;
    frame.setAttribute('role', 'img');
    frame.setAttribute('aria-label', positions.length ? positions.map(id => items[id]).join(', ') : 'Пустой знак');
    for (const id of positions) {
      const part = element('span');
      part.className = 'sign-part sign-' + id;
      part.setAttribute('aria-hidden', 'true');
      frame.append(part);
    }
    preview.append(element('small', title), frame);
    previews.append(preview);
  }

  const zones = element('div');
  zones.className = 'move-zones';
  function move(id, to) {
    const onSign = positions.includes(id);
    if ((to === 'sign') === onSign) return;
    update(onSign ? positions.filter(part => part !== id) : [...positions, id], id);
  }

  for (const [zone, title] of [['sign', 'На знаке'], ['tray', 'Запас деталей']]) {
    const area = element('section');
    area.className = 'move-zone';
    area.dataset.drop = zone;
    area.append(element('h4', title));
    for (const [id, label] of Object.entries(items)) {
      const onSign = positions.includes(id);
      if ((zone === 'sign') !== onSign) continue;
      const piece = element('div');
      piece.className = 'move-piece sign-piece';
      piece.dataset.item = id;
      const handle = moveHandle(label);
      const command = onSign ? 'Убрать' : 'В знак';
      const destination = onSign ? 'tray' : 'sign';
      piece.append(handle, moveButton(command, command + ' · ' + label, () => move(id, destination)));
      attachPieceDrag(piece, handle, board, to => move(id, to));
      area.append(piece);
    }
    zones.append(area);
  }
  board.append(previews, zones);
}

function renderPosterBoard(board, items, positions, update) {
  const poster = element('div');
  poster.className = 'move-poster';
  function move(id, to) {
    const from = positions.indexOf(id);
    if (to < 0 || to >= positions.length || to === from) return;
    const next = positions.slice();
    next.splice(from, 1);
    next.splice(to, 0, id);
    update(next, id);
  }

  positions.forEach((id, i) => {
    const [label, text] = items[id];
    const piece = element('div');
    piece.className = 'move-piece poster-piece';
    piece.dataset.item = piece.dataset.drop = id;
    piece.tabIndex = -1;
    piece.setAttribute('aria-label', label);
    const handle = moveHandle();
    const copy = element('div');
    copy.className = 'poster-copy';
    copy.append(element('small', label), element('strong', text));
    const controls = element('div');
    controls.className = 'move-buttons';
    const up = moveButton('Выше', label + ' выше', () => move(id, i - 1));
    const down = moveButton('Ниже', label + ' ниже', () => move(id, i + 1));
    up.disabled = i === 0;
    down.disabled = i === positions.length - 1;
    controls.append(up, down);
    piece.append(handle, copy, controls);
    attachPieceDrag(piece, handle, board, target => move(id, positions.indexOf(target)));
    poster.append(piece);
  });
  board.append(poster);
}

function exampleFeedback(chapter, positions) {
  if (chapter === 'logo') {
    if (!positions.includes('leaf')) return 'В маленьком знаке пропал лист. Попробуй вернуть его и снова посмотри на миниатюру.';
    if (!positions.includes('stem')) return 'Лист виден. Добавь деталь, по которой лист будет похож на росток.';
    if (positions.includes('dots')) return 'Лист и стебель уже видны. Попробуй убрать точки и посмотреть, изменился ли смысл.';
    return 'В миниатюре остались лист и стебель. Вместе они похожи на росток.';
  }

  if (positions[0] !== 'headline') return 'Новичок ещё не знает, куда его зовут. Подними приглашение на первое место.';
  if (positions[1] !== 'details') return 'Приглашение уже видно. Поставь время и кабинет следом, а способ записаться оставь последним.';
  return 'Сначала видно приглашение. Следом легко найти время и кабинет, а затем способ записаться.';
}

function renderChapterExample(chapter, root, progress, save) {
  const example = chapterExamples[chapter];
  root.replaceChildren();
  root.hidden = !example;
  if (!example) return;

  const saved = progress[chapter] ||= {};
  const previous = saved.movement;
  const positions = previous?.positions;
  const valid = Array.isArray(positions) && new Set(positions).size === positions.length
    && positions.every(id => Object.hasOwn(example.items, id))
    && (chapter === 'logo' || positions.length === example.initial.length);
  const movement = valid ? previous : { positions: example.initial.slice() };
  saved.movement = movement;

  const title = element('h3', example.title);
  title.id = 'chapter-example-title';
  const board = element('div');
  const status = element('p', movement.checked ? exampleFeedback(chapter, movement.positions) : '');
  status.className = 'move-status';
  status.setAttribute('role', 'status');
  const check = element('button', 'Проверить пример');
  check.type = 'button';
  check.onclick = () => {
    if (!movement.moved) {
      status.textContent = 'Передвинь хотя бы одну деталь или блок.';
      return;
    }
    movement.checked = true;
    status.textContent = exampleFeedback(chapter, movement.positions);
    save();
  };
  root.append(title, element('p', example.instruction), board, check, status);

  function renderBoard() {
    board.replaceChildren();
    const render = chapter === 'logo' ? renderLogoBoard : renderPosterBoard;
    render(board, example.items, movement.positions, update);
  }

  function update(next, id) {
    const focused = board.contains(document.activeElement);
    movement.positions = next;
    movement.moved = true;
    movement.checked = false;
    status.textContent = '';
    save();
    renderBoard();
    if (focused) {
      board.querySelector('[data-item="' + id + '"] button:not(:disabled)')?.focus({ preventScroll: true });
    }
  }

  renderBoard();
}
