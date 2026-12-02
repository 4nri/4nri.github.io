const briefArticles = Array.from(document.querySelectorAll('.training-brief'));
const briefLinks = Array.from(document.querySelectorAll('.brief-tabs a'));
const briefActions = document.getElementById('brief-actions');
const briefStatus = document.getElementById('brief-status');
const copyText = document.getElementById('brief-copy-text');
const briefResult = document.getElementById('brief-result');
const briefDisclaimer = document.getElementById('brief-disclaimer');
let currentBrief;

function showBrief() {
  const requestedHash = location.hash === '#shelter' ? '#toy-repair' : location.hash;
  currentBrief = briefArticles.find(brief => '#' + brief.id === requestedHash) ?? briefArticles[0];

  for (const brief of briefArticles) {
    brief.hidden = brief !== currentBrief;
  }
  for (const link of briefLinks) {
    if (link.hash === '#' + currentBrief.id) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  }

  briefStatus.textContent = '';
  copyText.hidden = true;
}

document.getElementById('copy-brief').addEventListener('click', async () => {
  const selected = currentBrief;
  const text = [
    'Тренировка «Мастерята». Реклама для 3-го и 4-го классов.',
    selected.innerText,
    briefResult.innerText,
    briefDisclaimer.innerText
  ].join('\n\n').replace(/\n{3,}/g, '\n\n');

  try {
    await navigator.clipboard.writeText(text);
    if (selected === currentBrief) {
      copyText.hidden = true;
      briefStatus.textContent = 'Задание скопировано.';
    }
  } catch {
    if (selected === currentBrief) {
      copyText.value = text;
      copyText.hidden = false;
      copyText.focus();
      copyText.select();
      briefStatus.textContent = 'Скопируйте выделенный текст через меню браузера.';
    }
  }
});

document.getElementById('print-brief').addEventListener('click', () => window.print());
window.addEventListener('hashchange', showBrief);
showBrief();
briefActions.hidden = false;
