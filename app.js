const activities = [
  {
    id: "troco",
    title: "Quanto é o troco?",
    icon: "R$",
    bncc: "EF05MA07",
    objective: "Resolver problemas de adição e subtração com números decimais em situações de dinheiro.",
    problem: "Lia comprou um caderno por R$ 18,50 e uma caneta por R$ 4,75. Ela pagou com uma nota de R$ 50,00. Quanto recebeu de troco?",
    answer: "26.75",
    hints: [
      "Vamos separar o que sabemos: quanto Lia gastou e quanto ela pagou.",
      "Primeiro some R$ 18,50 + R$ 4,75. Depois pense em quanto falta para chegar a R$ 50,00.",
      "A operação pode ser: R$ 50,00 - (R$ 18,50 + R$ 4,75)."
    ],
    reflection: "Você organizou os dados e decidiu as operações necessárias.",
    next: "Calcular valores de uma compra com mais de um item."
  },
  {
    id: "frações",
    title: "Pedaços da pizza",
    icon: "½",
    bncc: "EF05MA03",
    objective: "Relacionar frações à ideia de parte de um todo.",
    problem: "Uma pizza foi dividida igualmente em 8 pedaços. Laura comeu 3 pedaços. Que fração da pizza ela comeu?",
    answer: "3/8",
    hints: [
      "Em uma fração, o número de baixo indica em quantas partes o todo foi dividido.",
      "A pizza foi dividida em quantas partes? Quantas Laura comeu?",
      "Escreva uma fração com 8 no denominador e 3 no numerador."
    ],
    reflection: "Você relacionou quantidades de uma divisão à representação fracionária.",
    next: "Comparar frações de um mesmo todo."
  },
  {
    id: "porcentagem",
    title: "A promoção dos livros",
    icon: "%",
    bncc: "EF05MA06",
    objective: "Resolver problemas envolvendo porcentagens notáveis.",
    problem: "Uma livraria anunciou 25% de desconto em um livro que custa R$ 80,00. Qual é o valor do desconto?",
    answer: "20",
    hints: [
      "Vinte e cinco por cento representa uma quarta parte.",
      "Divida R$ 80,00 em 4 partes iguais.",
      "O desconto é o valor de uma dessas partes."
    ],
    reflection: "Você associou 25% a uma fração conhecida.",
    next: "Calcular 50% e 10% em novas situações."
  },
  {
    id: "multiplicacao",
    title: "Combinações da mochila",
    icon: "×",
    bncc: "EF05MA09",
    objective: "Resolver problemas simples de contagem pelo princípio multiplicativo.",
    problem: "Para uma atividade, Pedro pode escolher 3 tipos de caderno e 4 tipos de capa. Quantas combinações diferentes ele pode fazer?",
    answer: "12",
    hints: [
      "Para cada tipo de caderno, Pedro pode escolher quantos tipos de capa?",
      "Pense em 3 grupos com 4 opções cada.",
      "Multiplique o número de cadernos pelo número de capas."
    ],
    reflection: "Você usou a multiplicação para contar combinações.",
    next: "Resolver combinações com mais de duas opções."
  }
];

const state = {
  currentActivity: 0,
  hintIndex: 0,
  hintCount: 0,
  chat: [],
  completed: JSON.parse(localStorage.getItem("mentora-dani-completed") || "[]")
};

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function normalizeAnswer(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/^r\$\s*/, "")
    .replace(",", ".")
    .replace(/\s/g, "");
}

function showView(view) {
  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.view === view);
  });

  if (view === "student") renderStudent();
  if (view === "learning") renderLearning();
  if (view === "teacher") renderTeacher();
}

function renderStudent() {
  const app = document.getElementById("app");
  const progress = Math.round((state.completed.length / activities.length) * 100);
  app.innerHTML = `
    <section class="welcome">
      <div class="hero">
        <div>
          <span class="eyebrow">5º ano · Números e Operações</span>
          <h1>Olá! Vamos aprender juntos?</h1>
          <p>Você não precisa resolver tudo sozinho. A Dani vai te ajudar a pensar.</p>
        </div>
        <div class="hero-actions">
          <button class="primary" id="continueActivity">Continuar minha jornada</button>
        </div>
      </div>
      <aside class="progress-card">
        <div class="progress-ring" style="--progress:${progress}%"><strong>${progress}%</strong></div>
        <h3>Seu módulo</h3>
        <p style="text-align:center;color:var(--muted)">O que você já construiu nesta etapa</p>
      </aside>
    </section>

    <div class="section-title">
      <h2>Sua trilha de hoje</h2>
      <span class="tag">${activities.length} atividades disponíveis</span>
    </div>
    <section class="journey-grid">
      ${activities.map((activity, index) => `
        <article class="trail-card ${index === state.currentActivity ? "current" : ""}">
          <div>
            <div class="trail-icon">${activity.icon}</div>
            <h3>${activity.title}</h3>
            <p>${activity.objective}</p>
          </div>
          <button class="${state.completed.includes(activity.id) ? "secondary" : "primary"}"
                  data-open="${index}">
            ${state.completed.includes(activity.id) ? "Praticar novamente" : "Começar"}
          </button>
        </article>
      `).join("")}
    </section>
  `;

  document.getElementById("continueActivity").onclick = () => openActivity(state.currentActivity);
  document.querySelectorAll("[data-open]").forEach(button => {
    button.onclick = () => openActivity(Number(button.dataset.open));
  });
}

function openActivity(index) {
  state.currentActivity = index;
  state.hintIndex = 0;
  state.hintCount = 0;
  state.chat = [];
  const activity = activities[index];
  const app = document.getElementById("app");

  app.innerHTML = `
    <div class="section-title">
      <button class="secondary" id="backButton">← Minha jornada</button>
      <span class="tag">Habilidade ${activity.bncc}</span>
    </div>
    <section class="activity-layout">
      <article class="activity-panel">
        <div class="activity-top">
          <span class="tag">Compreender e resolver</span>
          <strong>${index + 1} de ${activities.length}</strong>
        </div>
        <p class="problem">${activity.problem}</p>
        <div class="prompt-grid">
          <div class="prompt-card">
            <label for="known">O que você já sabe?</label>
            <textarea id="known" placeholder="Separe os dados que estão no problema..."></textarea>
          </div>
          <div class="prompt-card">
            <label for="asks">O que precisa descobrir?</label>
            <textarea id="asks" placeholder="Explique o que a pergunta está pedindo..."></textarea>
          </div>
        </div>
        <div class="answer-row">
          <input id="answer" inputmode="decimal" aria-label="Sua resposta" placeholder="Digite sua resposta">
          <button class="primary" id="checkAnswer">Conferir</button>
        </div>
        <p class="feedback" id="feedback" role="status"></p>
      </article>

      <aside class="chat-panel">
        <div class="chat-header">
          <div class="avatar">D</div>
          <div><strong>Mentora Dani</strong><br><small>Sua guia de aprendizagem</small></div>
        </div>
        <div class="chat-messages" id="chatMessages"></div>
        <div class="chat-controls">
          <button class="hint-button" id="hintButton">Preciso de uma pista</button>
          <button class="secondary" id="strategyButton">Qual estratégia posso usar?</button>
        </div>
      </aside>
    </section>
  `;

  document.getElementById("backButton").onclick = renderStudent;
  document.getElementById("hintButton").onclick = giveHint;
  document.getElementById("strategyButton").onclick = () => {
    addChat("Você pode organizar os dados em palavras, esquemas ou números. Qual parte do problema parece mais importante?", "dani");
  };
  document.getElementById("checkAnswer").onclick = checkAnswer;
  document.getElementById("answer").addEventListener("keydown", event => {
    if (event.key === "Enter") checkAnswer();
  });

  addChat("Vamos por partes. Primeiro, leia o problema e me diga: o que você já sabe?", "dani");
}

function addChat(text, sender = "dani") {
  const message = document.createElement("div");
  message.className = `chat-message ${sender}`;
  message.innerHTML = `
    <div class="avatar">${sender === "dani" ? "D" : "Você"}</div>
    <div class="bubble">${escapeHtml(text)}</div>
  `;
  const container = document.getElementById("chatMessages");
  container.appendChild(message);
  container.scrollTop = container.scrollHeight;
  state.chat.push({ text, sender });
}

function giveHint() {
  const activity = activities[state.currentActivity];
  if (state.hintIndex >= activity.hints.length) {
    addChat("Você já recebeu as pistas principais. Agora tente explicar qual estratégia faz sentido.", "dani");
    return;
  }
  addChat(activity.hints[state.hintIndex], "dani");
  state.hintIndex++;
  state.hintCount++;
  document.getElementById("hintButton").textContent =
    state.hintIndex < activity.hints.length ? "Quero outra pista" : "Rever o raciocínio";
}

function checkAnswer() {
  const activity = activities[state.currentActivity];
  const answer = document.getElementById("answer").value;
  const known = document.getElementById("known").value.trim();
  const asks = document.getElementById("asks").value.trim();
  const feedback = document.getElementById("feedback");

  if (!known || !asks) {
    feedback.className = "feedback error";
    feedback.textContent = "Antes de conferir, diga o que você sabe e o que precisa descobrir.";
    addChat("Separe os dados conhecidos e a pergunta. Isso ajuda a enxergar o caminho.", "dani");
    return;
  }

  if (!answer) {
    feedback.className = "feedback error";
    feedback.textContent = "Digite uma resposta para poder conferir.";
    return;
  }

  if (normalizeAnswer(answer) === normalizeAnswer(activity.answer)) {
    feedback.className = "feedback success";
    feedback.textContent = "Resposta correta! Vamos registrar o que você construiu.";
    addChat(`Muito bem! ${activity.reflection}`, "dani");

    if (!state.completed.includes(activity.id)) {
      state.completed.push(activity.id);
      localStorage.setItem("mentora-dani-completed", JSON.stringify(state.completed));
    }

    saveStudentAttempt(activity, true, state.hintCount);
    setTimeout(() => showLearningFor(activity), 800);
  } else {
    feedback.className = "feedback error";
    feedback.textContent = "Ainda não. Volte aos dados do problema e confira uma etapa.";
    addChat("Sem problema. Qual parte você pode conferir agora: os dados, a operação ou o resultado?", "dani");
    saveStudentAttempt(activity, false, state.hintCount);
  }
}

function saveStudentAttempt(activity, correct, hintsUsed) {
  const attempts = JSON.parse(localStorage.getItem("mentora-dani-attempts") || "[]");
  attempts.push({
    activityId: activity.id,
    title: activity.title,
    bncc: activity.bncc,
    correct,
    hintsUsed,
    date: new Date().toISOString()
  });
  localStorage.setItem("mentora-dani-attempts", JSON.stringify(attempts));
}

function showLearningFor(activity) {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="section-title">
      <div>
        <span class="eyebrow">Síntese da aprendizagem</span>
        <h2>Veja o caminho que você fez</h2>
      </div>
    </div>
    <section class="learning-grid">
      <article class="learning-card">
        <h3>Você já sabia</h3>
        <p class="status">Interpretar dados e selecionar informações.</p>
        <p>Você conseguiu identificar o que o problema informa e o que ele pergunta.</p>
      </article>
      <article class="learning-card">
        <h3>Você construiu hoje</h3>
        <p class="status-building">${activity.reflection}</p>
        <p>Habilidade trabalhada: <strong>${activity.bncc}</strong>.</p>
      </article>
      <article class="learning-card">
        <h3>Próximo passo</h3>
        <p class="status">${activity.next}</p>
        <button class="primary" id="returnJourney">Voltar à jornada</button>
      </article>
    </section>
  `;
  document.getElementById("returnJourney").onclick = renderStudent;
}

function renderLearning() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <div class="section-title">
      <div>
        <span class="eyebrow">Minha aprendizagem</span>
        <h2>O que já sei e o que estou construindo</h2>
      </div>
    </div>
    <section class="learning-grid">
      ${activities.map(activity => {
        const done = state.completed.includes(activity.id);
        return `
          <article class="learning-card">
            <span class="tag">${activity.bncc}</span>
            <h3>${activity.title}</h3>
            <p>${activity.objective}</p>
            <p class="${done ? "status" : "status-building"}">
              ${done ? "Construída com evidências" : "Em construção"}
            </p>
          </article>
        `;
      }).join("")}
    </section>
  `;
}

function renderTeacher() {
  const app = document.getElementById("app");
  const attempts = JSON.parse(localStorage.getItem("mentora-dani-attempts") || "[]");
  app.innerHTML = `
    <div class="section-title">
      <div>
        <span class="eyebrow">Visão da professora</span>
        <h2>Turma · 5º ano</h2>
      </div>
      <button class="secondary" id="clearData">Limpar dados locais</button>
    </div>
    <section class="panel">
      <h3>Evidências recentes</h3>
      ${attempts.length ? `
        <table class="teacher-table">
          <thead>
            <tr>
              <th>Atividade</th>
              <th>Habilidade</th>
              <th>Resultado</th>
              <th>Pistas</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            ${attempts.slice(-10).reverse().map(attempt => `
              <tr>
                <td>${attempt.title}</td>
                <td>${attempt.bncc}</td>
                <td>${attempt.correct ? "Concluiu" : "Precisa continuar"}</td>
                <td>${attempt.hintsUsed}</td>
                <td>${new Date(attempt.date).toLocaleString("pt-BR", { dateStyle: "short", timeStyle: "short" })}</td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      ` : `<p>Nenhuma tentativa registrada neste navegador.</p>`}
    </section>
  `;
  document.getElementById("clearData").onclick = () => {
    if (confirm("Deseja apagar as tentativas e o progresso deste navegador?")) {
      localStorage.removeItem("mentora-dani-completed");
      localStorage.removeItem("mentora-dani-attempts");
      state.completed = [];
      renderTeacher();
    }
  };
}

document.querySelectorAll(".nav-link").forEach(button => {
  button.onclick = () => showView(button.dataset.view);
});

showView("student");
