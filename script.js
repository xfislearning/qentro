// ===== Mobile menu =====
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

function closeMenu() {
  if (!navLinks) return;
  navLinks.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}
if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const open = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', (e) => {
    if (!navLinks.classList.contains('open')) return;
    if (navLinks.contains(e.target) || menuToggle.contains(e.target)) return;
    closeMenu();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });
  window.addEventListener('resize', () => { if (window.innerWidth > 960) closeMenu(); });
}

// ===== Footer year =====
document.querySelectorAll('.year').forEach(el => { el.textContent = new Date().getFullYear(); });

// ===== Ask AI widget =====
const askAiWidget = document.createElement('section');
askAiWidget.className = 'ask-ai-widget';
askAiWidget.innerHTML = `
  <button class="ask-ai-toggle" type="button" aria-expanded="false" aria-controls="ask-ai-panel">
    <span class="ask-ai-spark">AI</span>
    <span>Ask AI</span>
  </button>
  <div class="ask-ai-panel" id="ask-ai-panel" aria-hidden="true">
    <div class="ask-ai-head">
      <div>
        <p>Qentro Assistant</p>
        <strong>Ask about private AI</strong>
      </div>
      <button class="ask-ai-close" type="button" aria-label="Close Ask AI">×</button>
    </div>
    <div class="ask-ai-messages" aria-live="polite">
      <div class="ask-ai-message bot">Hi, I can help you explore where private AI may fit your business.</div>
    </div>
    <div class="ask-ai-prompts" aria-label="Suggested questions">
      <button type="button">What can AI do for my business?</button>
      <button type="button">How do privacy levels work?</button>
      <button type="button">Where should I start?</button>
    </div>
    <form class="ask-ai-form">
      <input type="text" name="question" placeholder="Ask a question..." aria-label="Ask a question" autocomplete="off" />
      <button type="submit">Send</button>
    </form>
  </div>
`;
document.body.appendChild(askAiWidget);

const askAiToggle = askAiWidget.querySelector('.ask-ai-toggle');
const askAiPanel = askAiWidget.querySelector('.ask-ai-panel');
const askAiClose = askAiWidget.querySelector('.ask-ai-close');
const askAiMessages = askAiWidget.querySelector('.ask-ai-messages');
const askAiForm = askAiWidget.querySelector('.ask-ai-form');
const askAiInput = askAiWidget.querySelector('.ask-ai-form input');

function setAskAiOpen(open) {
  askAiWidget.classList.toggle('open', open);
  askAiToggle.setAttribute('aria-expanded', String(open));
  askAiPanel.setAttribute('aria-hidden', String(!open));
  if (open) askAiInput.focus();
}

function addAskAiMessage(text, type = 'bot') {
  const message = document.createElement('div');
  message.className = `ask-ai-message ${type}`;
  message.textContent = text;
  askAiMessages.appendChild(message);
  askAiMessages.scrollTop = askAiMessages.scrollHeight;
}

function answerAskAi(question) {
  const q = question.toLowerCase();
  if (q.includes('privacy') || q.includes('local') || q.includes('cloud') || q.includes('hybrid')) {
    return 'Qentro offers three privacy levels: Fully Local for your own infrastructure, Private Cloud for a dedicated secure cloud environment, and Hybrid for a balanced mix of on-premises and cloud AI.';
  }
  if (q.includes('price') || q.includes('cost') || q.includes('pricing')) {
    return 'Most engagements start with a free assessment. Ongoing partnership starts from $500/month, and fixed-scope projects are quoted upfront.';
  }
  if (q.includes('start') || q.includes('assessment') || q.includes('begin')) {
    return 'The best first step is the 2-minute self-assessment. It helps identify where AI is most likely to create value first.';
  }
  if (q.includes('product') || q.includes('engineering') || q.includes('operations') || q.includes('support')) {
    return 'Qentro focuses on practical AI for product innovation, engineering, operations, maintenance, inventory, supply chain, customer support, and leadership workflows.';
  }
  return 'A good starting question is: where is your team losing the most time today? Qentro can help turn that into a secure AI use case with the right privacy level.';
}

askAiToggle.addEventListener('click', () => setAskAiOpen(!askAiWidget.classList.contains('open')));
askAiClose.addEventListener('click', () => setAskAiOpen(false));
askAiWidget.querySelectorAll('.ask-ai-prompts button').forEach(button => {
  button.addEventListener('click', () => {
    const question = button.textContent.trim();
    addAskAiMessage(question, 'user');
    addAskAiMessage(answerAskAi(question));
  });
});
askAiForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const question = askAiInput.value.trim();
  if (!question) return;
  askAiInput.value = '';
  addAskAiMessage(question, 'user');
  addAskAiMessage(answerAskAi(question));
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && askAiWidget.classList.contains('open')) setAskAiOpen(false);
});

// ===== Self-assessment quiz (assessment.html) =====
const quiz = document.querySelector('.quiz-card');
if (quiz) {
  const questions = Array.from(quiz.querySelectorAll('.quiz-q'));
  const bar = quiz.querySelector('.quiz-progress i');
  const counter = quiz.querySelector('.quiz-count');
  const answers = {};
  let index = 0;

  function show(i) {
    index = Math.max(0, Math.min(i, questions.length - 1));
    questions.forEach((q, n) => q.classList.toggle('current', n === index));
    bar.style.width = Math.round(((index + 1) / questions.length) * 100) + '%';
    counter.textContent = index < questions.length - 1
      ? `Question ${index + 1} of ${questions.length - 1}`
      : 'Last step';
  }

  quiz.querySelectorAll('.quiz-opts button').forEach(btn => {
    btn.addEventListener('click', () => {
      const q = btn.closest('.quiz-q');
      answers[q.dataset.key] = btn.textContent.trim();
      show(index + 1);
    });
  });
  quiz.querySelectorAll('.quiz-back').forEach(btn => {
    btn.addEventListener('click', () => show(index - 1));
  });

  const submitBtn = quiz.querySelector('#quiz-submit');
  const statusEl = quiz.querySelector('.quiz-status');
  if (submitBtn) {
    submitBtn.addEventListener('click', async () => {
      const name = quiz.querySelector('#q-name').value.trim();
      const company = quiz.querySelector('#q-company').value.trim();
      const email = quiz.querySelector('#q-email').value.trim();
      if (!name || !company || !email) {
        statusEl.textContent = 'Please fill in name, company, and email.';
        statusEl.className = 'quiz-status err';
        return;
      }
      submitBtn.disabled = true;
      statusEl.textContent = 'Sending…';
      statusEl.className = 'quiz-status';
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            access_key: 'YOUR_WEB3FORMS_ACCESS_KEY', // TODO: replace with your Web3Forms access key
            subject: 'Qentro Self-Assessment Submission',
            from_name: name,
            name: name,
            company: company,
            email: email,
            ...answers
          })
        });
        const data = await res.json();
        if (data.success) {
          statusEl.textContent = 'Sent. We\u2019ll reply with your written recommendation shortly.';
          statusEl.className = 'quiz-status ok';
          submitBtn.textContent = 'Sent \u2713';
        } else { throw new Error(data.message || 'Submission failed'); }
      } catch (err) {
        statusEl.textContent = 'Something went wrong sending the form. Please email us instead: customerfirst@qentrotech.com';
        statusEl.className = 'quiz-status err';
        submitBtn.disabled = false;
      }
    });
  }

  show(0);
}
