const search = document.querySelector('input[type=search]');
const topics = document.querySelectorAll('.filters button');
const questions = document.querySelectorAll('[data-topic]');
const statusLine = document.querySelector('[role=status]');
const normalize = s => s.toLowerCase().replace(/\s+/g, '');
let topic = '전체';

function filterQuestions() {
  const term = normalize(search.value);
  let count = 0;
  for (const row of questions) {
    row.hidden = (topic !== '전체' && row.dataset.topic !== topic)
      || !normalize(row.textContent).includes(term);
    if (!row.hidden) count++;
  }
  statusLine.textContent = count ? '질문 ' + count + '개' : '일치하는 질문이 없습니다. 검색어나 주제를 바꿔 보세요.';
}

for (const button of topics) {
  button.addEventListener('click', () => {
    topic = button.textContent;
    for (const other of topics) other.setAttribute('aria-pressed', String(button === other));
    filterQuestions();
  });
}
search.addEventListener('input', filterQuestions);
filterQuestions();