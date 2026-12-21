const grades = [
  'Pre-Primary 1 (PP1)', 'Pre-Primary 2 (PP2)',
  ...Array.from({ length: 9 }, (_, i) => `Grade ${i + 1}`),
  'Grade 10', 'Grade 11', 'Grade 12'
];

const learningAreas = {
  early: [
    ['Language Activities', '💬', '#f8eadc', ['Listening and speaking', 'Early reading', 'Pre-writing and writing']],
    ['Mathematical Activities', '🔢', '#e7edfa', ['Numbers and counting', 'Patterns and sorting', 'Shapes and measurement']],
    ['Environmental Activities', '🌱', '#e6f0df', ['Myself and my family', 'Our school and community', 'Living things']],
    ['Creative Activities', '🎨', '#f2e7f2', ['Drawing and painting', 'Music and movement', 'Creative play']],
    ['Religious Education', '☀️', '#fbf0d7', ['Values and good choices', 'Stories and belonging']],
    ['Psychomotor Activities', '⚽', '#e5f1ef', ['Movement and coordination', 'Healthy habits and safety']]
  ],
  primary: [
    ['English', '📖', '#f8eadc', ['Listening and speaking', 'Reading fluency and comprehension', 'Grammar and language use', 'Writing and composition']],
    ['Kiswahili / Kenya Sign Language', '🗣️', '#f2e7f2', ['Kusikiliza na kuzungumza', 'Kusoma', 'Sarufi na matumizi ya lugha', 'Kuandika']],
    ['Mathematics', '🔢', '#e7edfa', ['Numbers and operations', 'Fractions and decimals', 'Measurement', 'Geometry and spatial sense', 'Data handling']],
    ['Environmental Activities / Science & Technology', '🌿', '#e6f0df', ['Living things and their environment', 'Matter and energy', 'Our health and safety', 'Digital literacy']],
    ['Social Studies', '🌍', '#e5f1ef', ['People and relationships', 'Our county and Kenya', 'Citizenship and resources']],
    ['Religious Education', '☀️', '#fbf0d7', ['Christian Religious Education', 'Islamic Religious Education', 'Hindu Religious Education']],
    ['Creative Arts', '🎨', '#f4e7e0', ['Art and craft', 'Music', 'Movement and performance']],
    ['Agriculture', '🌱', '#e9f0df', ['Plants and crops', 'Soil and water', 'Care for animals']],
    ['Physical & Health Education', '⚽', '#e5f1ef', ['Movement skills and games', 'Personal health', 'Safety and first aid']]
  ],
  junior: [
    ['English', '📖', '#f8eadc', ['Listening and speaking', 'Reading and literature', 'Grammar and language use', 'Writing and creative expression']],
    ['Kiswahili / Kenya Sign Language', '🗣️', '#f2e7f2', ['Kusikiliza na kuzungumza', 'Kusoma na fasihi', 'Sarufi', 'Kuandika']],
    ['Mathematics', '🔢', '#e7edfa', ['Numbers and algebra', 'Patterns and relationships', 'Measurement', 'Geometry', 'Data handling and probability']],
    ['Integrated Science', '🧪', '#e6f0df', ['Living things', 'Matter and materials', 'Energy and forces', 'Earth and space', 'Scientific investigation']],
    ['Social Studies', '🌍', '#e5f1ef', ['Citizenship and governance', 'People and population', 'Resources and economic activities', 'Our environment']],
    ['Pre-Technical Studies', '⚙️', '#f4e7e0', ['Design and problem solving', 'Materials and making', 'Digital technology', 'Entrepreneurship']],
    ['Agriculture & Nutrition', '🌱', '#e9f0df', ['Crop and animal production', 'Food and nutrition', 'Agribusiness and sustainability']],
    ['Creative Arts & Sports', '🎭', '#f2e7f2', ['Visual arts and crafts', 'Music and dance', 'Drama', 'Physical education and sports']],
    ['Religious Education', '☀️', '#fbf0d7', ['Values and relationships', 'Faith traditions', 'Responsible choices']],
    ['Life Skills Education', '💚', '#e5f1ef', ['Self-awareness', 'Communication and relationships', 'Decision making and wellbeing']],
    ['Optional Language', '🌐', '#f8eadc', ['Language and communication', 'Reading and writing', 'Culture and expression']]
  ],
  senior: [
    ['English', '📖', '#f8eadc', ['Oral communication', 'Reading and literature', 'Language and grammar', 'Writing and research']],
    ['Kiswahili / Kenya Sign Language', '🗣️', '#f2e7f2', ['Mawasiliano', 'Fasihi', 'Sarufi na matumizi', 'Uandishi']],
    ['Mathematics', '🔢', '#e7edfa', ['Algebra and functions', 'Geometry and trigonometry', 'Statistics and probability', 'Mathematical modelling']],
    ['Biology', '🧬', '#e6f0df', ['Cell biology and organisation', 'Genetics and evolution', 'Ecology', 'Life processes']],
    ['Chemistry', '⚗️', '#e7edfa', ['Matter and atomic structure', 'Chemical reactions', 'Organic chemistry', 'Practical investigations']],
    ['Physics', '⚡', '#fbf0d7', ['Mechanics', 'Waves and optics', 'Electricity and magnetism', 'Modern physics']],
    ['History & Citizenship', '🏛️', '#f4e7e0', ['Kenya and African history', 'Governance and citizenship', 'World history and society']],
    ['Geography', '🌍', '#e5f1ef', ['Physical systems', 'Human and economic geography', 'Environment and sustainability']],
    ['Business Studies', '💼', '#f8eadc', ['Entrepreneurship', 'Business operations', 'Finance and markets']],
    ['Computer Studies', '💻', '#e7edfa', ['Computational thinking', 'Programming', 'Networks and digital citizenship']],
    ['Agriculture', '🌱', '#e9f0df', ['Crop and livestock production', 'Agricultural economics', 'Food systems and sustainability']],
    ['Creative Arts & Sports', '🎭', '#f2e7f2', ['Arts practice and appreciation', 'Performance', 'Physical education and sport']],
    ['Religious Education', '☀️', '#fbf0d7', ['Faith and values', 'Ethics and society', 'Religion in the modern world']]
  ]
};

const practiceQuestions = {
  early: [
    { question: 'A basket has 5 mangoes. You add 2 more. How many mangoes are there?', options: ['6', '7', '8'], answer: 1, explanation: 'Count on from 5: 6, then 7. There are 7 mangoes.' },
    { question: 'Which shape has 3 sides?', options: ['Triangle', 'Circle', 'Square'], answer: 0, explanation: 'A triangle has three straight sides.' },
    { question: 'Which number comes after 9?', options: ['8', '10', '12'], answer: 1, explanation: 'When counting forward, 10 comes right after 9.' }
  ],
  primary: [
    { question: 'A chapati is cut into 4 equal pieces. You eat 1 piece. What fraction did you eat?', options: ['¼', '½', '¾'], answer: 0, explanation: 'One piece out of four equal pieces is one quarter, written ¼.' },
    { question: 'What is ½ of 8 mangoes?', options: ['2 mangoes', '4 mangoes', '6 mangoes'], answer: 1, explanation: 'Half means split into 2 equal groups. 8 ÷ 2 = 4.' },
    { question: 'Which fraction is equal to ½?', options: ['2/3', '2/4', '3/4'], answer: 1, explanation: 'Multiply the top and bottom of ½ by 2: 2/4. They name the same amount.' }
  ],
  junior: [
    { question: 'A KSh 80 item is discounted by 25%. How much is the discount?', options: ['KSh 10', 'KSh 20', 'KSh 25'], answer: 1, explanation: '25% is one quarter. One quarter of 80 is 80 ÷ 4 = KSh 20.' },
    { question: 'Solve: 3x = 18.', options: ['x = 6', 'x = 9', 'x = 15'], answer: 0, explanation: 'Divide both sides by 3: x = 18 ÷ 3 = 6.' },
    { question: 'A recipe uses 2 cups of flour for 5 people. How many cups for 10 people at the same rate?', options: ['3 cups', '4 cups', '5 cups'], answer: 1, explanation: '10 people is twice 5, so double the flour: 2 × 2 = 4 cups.' }
  ],
  senior: [
    { question: 'Solve: 2x + 5 = 17.', options: ['x = 6', 'x = 11', 'x = 22'], answer: 0, explanation: 'Subtract 5 from both sides: 2x = 12. Divide by 2: x = 6.' },
    { question: 'A matatu travels 120 km in 2 hours at a steady speed. What is its average speed?', options: ['60 km/h', '120 km/h', '240 km/h'], answer: 0, explanation: 'Average speed = distance ÷ time = 120 ÷ 2 = 60 km/h.' },
    { question: 'What is the gradient of the line y = 3x + 2?', options: ['2', '3', '5'], answer: 1, explanation: 'In y = mx + c, the coefficient m is the gradient. Here m = 3.' }
  ]
};

const gradeSelect = document.querySelector('#grade-select');
const syllabusGrade = document.querySelector('#syllabus-grade');
const subjectGrid = document.querySelector('#subject-grid');
const syllabusList = document.querySelector('#syllabus-list');
let selectedStyle = 'simple';
let quizIndex = 0;
let quizScore = 0;
let answeredQuestion = false;
let currentQuestions = practiceQuestions.primary;

function practiceBand(value) {
  const number = gradeNumber(value);
  if (value.startsWith('Pre-Primary')) return 'early';
  if (number <= 6) return 'primary';
  if (number <= 9) return 'junior';
  return 'senior';
}

function renderQuestion() {
  const questionElement = document.querySelector('#quiz-question');
  const optionsElement = document.querySelector('#answer-options');
  const feedback = document.querySelector('#answer-feedback');
  const nextButton = document.querySelector('#quiz-next');
  const step = document.querySelector('#quiz-step');
  const progress = document.querySelector('#quiz-progress-fill');
  const scoreElement = document.querySelector('#quiz-score');
  const bestElement = document.querySelector('#best-score');
  const grade = gradeSelect.value;
  const best = Number(localStorage.getItem(`shule-best-${grade}`) || 0);
  bestElement.textContent = `${best} / ${currentQuestions.length}`;
  scoreElement.textContent = `Score: ${quizScore}`;
  feedback.textContent = '';
  optionsElement.replaceChildren();

  if (quizIndex >= currentQuestions.length) {
    const bestKey = `shule-best-${grade}`;
    const best = Number(localStorage.getItem(bestKey) || 0);
    const newBest = Math.max(best, quizScore);
    if (newBest > best) localStorage.setItem(bestKey, String(newBest));
    bestElement.textContent = `${newBest} / ${currentQuestions.length}`;
    step.textContent = 'PRACTICE COMPLETE';
    progress.style.width = '100%';
    questionElement.textContent = `You scored ${quizScore} out of ${currentQuestions.length}.`;
    const summary = document.createElement('p');
    summary.className = 'quiz-summary';
    summary.textContent = quizScore === currentQuestions.length
      ? 'Excellent work! You got every question right.'
      : 'Nice effort. Review the explanations, then have another go.';
    optionsElement.append(summary);
    nextButton.disabled = false;
    nextButton.innerHTML = 'Try again <span>↻</span>';
    return;
  }

  const question = currentQuestions[quizIndex];
  step.textContent = `QUESTION ${quizIndex + 1} OF ${currentQuestions.length}`;
  progress.style.width = `${((quizIndex + 1) / currentQuestions.length) * 100}%`;
  questionElement.textContent = question.question;
  question.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'answer-option';
    button.type = 'button';
    button.textContent = option;
    button.dataset.answer = String(index);
    optionsElement.append(button);
  });
  nextButton.disabled = true;
  nextButton.innerHTML = 'Check answer <span>→</span>';
}

function resetQuiz() {
  quizIndex = 0;
  quizScore = 0;
  answeredQuestion = false;
  currentQuestions = practiceQuestions[practiceBand(gradeSelect.value)];
  document.querySelector('#practice-level').textContent = `${gradeSelect.value.toUpperCase()} · MATHEMATICS`;
  renderQuestion();
}

function gradeNumber(value) {
  const match = value.match(/Grade (\d+)/);
  return match ? Number(match[1]) : 0;
}

document.querySelector('#today-date').textContent = new Intl.DateTimeFormat('en-KE', {
  weekday: 'long',
  day: 'numeric',
  month: 'long'
}).format(new Date());

function curriculumFor(value) {
  const number = gradeNumber(value);
  if (value.startsWith('Pre-Primary')) return learningAreas.early;
  if (number <= 6) return learningAreas.primary;
  if (number <= 9) return learningAreas.junior;
  return learningAreas.senior;
}

function fillGradeOptions(select) {
  select.innerHTML = grades.map(grade => `<option>${grade}</option>`).join('');
  select.value = 'Grade 6';
}

function refreshGrade(value) {
  gradeSelect.value = value;
  syllabusGrade.value = value;
  const areas = curriculumFor(value);
  subjectGrid.innerHTML = areas.slice(0, 8).map(([name, emoji, color, topics], index) => `
    <button class="subject-card" data-area="${name}">
      <span class="subject-emoji" style="background:${color}">${emoji}</span>
      <strong>${name}</strong><small>${topics.length} learning strands</small><span class="subject-arrow">↗</span>
    </button>`).join('');
  document.querySelector('#lesson-grade').textContent = value;
  document.querySelector('#tutor-grade').textContent = value;
  resetQuiz();
  syllabusList.innerHTML = areas.map(([name, emoji, color, topics]) => `
    <article class="syllabus-item">
      <button class="syllabus-toggle" aria-expanded="false">
        <span class="syllabus-icon" style="background:${color}">${emoji}</span>
        <span class="syllabus-title"><b>${name}</b><small>${topics.length} learning strands · ${value}</small></span>
        <span class="syllabus-chevron">⌄</span>
      </button>
      <div class="topic-list"><ul>${topics.map(topic => `<li>${topic}</li>`).join('')}</ul></div>
    </article>`).join('');
}

function showView(name) {
  document.querySelectorAll('.view').forEach(view => view.classList.toggle('active-view', view.id === `${name}-view`));
  document.querySelectorAll('[data-view]').forEach(button => button.classList.toggle('active', button.dataset.view === name));
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function sendMessage(text) {
  const input = document.querySelector('#tutor-input');
  const message = text.trim();
  if (!message) return;
  const messages = document.querySelector('#chat-messages');
  const user = document.createElement('div');
  user.className = 'message user-message';
  const bubble = document.createElement('div');
  bubble.textContent = message;
  user.append(bubble);
  messages.append(user);
  input.value = '';
  const tutor = document.createElement('div');
  tutor.className = 'message tutor-message';
  const avatar = document.createElement('span');
  avatar.className = 'message-avatar';
  avatar.textContent = '✳';
  const response = document.createElement('div');
  const topic = message.replace(/^explain(?: it)?(?: like a .+?)?/i, '').trim() || 'this idea';
  const styleText = selectedStyle === 'movie'
    ? `Imagine ${topic} as a scene in a movie: our hero starts with a challenge, gathers the clues one by one, and uses each clue to reach the answer. That's what learning ${topic} is like—you connect small ideas until the big picture makes sense.`
    : selectedStyle === 'show'
      ? `Welcome to “The ${topic} Show”! In this episode, we meet the main idea, see how it works in a real-life example, then recap the key point. Think of ${topic} as something you can explore one episode at a time.`
      : `Let's make ${topic} easier. Start by saying what you already know about it. Then break the new idea into smaller parts and connect each part to something familiar. For example, try finding a real-life example of ${topic} around you. What part feels confusing so far?`;
  response.innerHTML = '<b>Let’s break it down 🌱</b>';
  const paragraph = document.createElement('p');
  paragraph.textContent = styleText;
  response.append(paragraph);
  tutor.append(avatar, response);
  messages.append(tutor);
  messages.scrollTop = messages.scrollHeight;
}

fillGradeOptions(gradeSelect);
fillGradeOptions(syllabusGrade);
refreshGrade(gradeSelect.value);

document.querySelectorAll('[data-view]').forEach(button => button.addEventListener('click', () => showView(button.dataset.view)));
document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => showView(button.dataset.open.replace('-view', ''))));
gradeSelect.addEventListener('change', () => refreshGrade(gradeSelect.value));
syllabusGrade.addEventListener('change', () => refreshGrade(syllabusGrade.value));
syllabusList.addEventListener('click', event => {
  const button = event.target.closest('.syllabus-toggle');
  if (!button) return;
  const item = button.closest('.syllabus-item');
  item.classList.toggle('open');
  button.setAttribute('aria-expanded', item.classList.contains('open'));
});
subjectGrid.addEventListener('click', event => {
  const card = event.target.closest('.subject-card');
  if (!card) return;
  showView('tutor');
  document.querySelector('#tutor-input').value = `Help me learn ${card.dataset.area}`;
  document.querySelector('#tutor-input').focus();
});
document.querySelector('#tutor-form').addEventListener('submit', event => {
  event.preventDefault();
  sendMessage(document.querySelector('#tutor-input').value);
});
document.querySelectorAll('[data-prompt]').forEach(button => button.addEventListener('click', () => sendMessage(button.dataset.prompt)));
document.querySelectorAll('.style-option').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.style-option').forEach(option => option.classList.remove('selected'));
  button.classList.add('selected');
  selectedStyle = button.dataset.style;
}));
document.querySelector('#answer-options').addEventListener('click', event => {
  const answer = event.target.closest('.answer-option');
  if (!answer || answeredQuestion) return;
  answeredQuestion = true;
  const question = currentQuestions[quizIndex];
  const selected = Number(answer.dataset.answer);
  const correct = selected === question.answer;
  if (correct) quizScore += 1;
  document.querySelectorAll('.answer-option').forEach((option, index) => {
    option.disabled = true;
    if (index === question.answer) option.classList.add('correct');
    else if (index === selected) option.classList.add('incorrect');
  });
  const feedback = document.querySelector('#answer-feedback');
  const title = document.createElement('b');
  title.textContent = correct ? 'That’s right! ' : 'Not quite. ';
  feedback.append(title, document.createTextNode(question.explanation));
  document.querySelector('#quiz-score').textContent = `Score: ${quizScore}`;
  const nextButton = document.querySelector('#quiz-next');
  nextButton.disabled = false;
  nextButton.innerHTML = quizIndex === currentQuestions.length - 1
    ? 'See results <span>→</span>'
    : 'Next question <span>→</span>';
});
document.querySelector('#quiz-next').addEventListener('click', () => {
  if (quizIndex >= currentQuestions.length) {
    resetQuiz();
    return;
  }
  if (!answeredQuestion) return;
  quizIndex += 1;
  answeredQuestion = false;
  renderQuestion();
});
document.querySelector('[data-start-lesson]').addEventListener('click', () => {
  showView('tutor');
  sendMessage('Help me understand fractions in everyday life');
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch(error => {
      console.error('Could not register the offline app worker.', error);
    });
  });
}
