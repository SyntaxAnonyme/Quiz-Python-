/* ===== Interface texts ===== */
const TEXTS = {
  ar: {
    navHome: "الرئيسية", navRules: "القواعد", navAbout: "حول",
    title: "اختبر معلوماتك في Python", intro: "اختر اللغة من القائمة في الأعلى، ثم اختر المستوى.",
    name: "الاسم (اختياري)", chooseLevel: "اختر المستوى",
    beginner: "مبتدئ", beginnerText: "المتغيرات والعمليات الأساسية",
    pro: "محترف", proText: "القوائم والدوال والقواميس",
    expert: "خبير", expertText: "مفاهيم متقدمة",
    rule1: "مدة الاختبار 10 دقائق، وكل لعبة فيها 10 أسئلة.",
    rule2: "50% من النقطة على الأجوبة الصحيحة.",
    rule3: "50% على السرعة: كاملة إذا أنهيت في دقيقتين أو أقل، ثم تنقص تدريجيا، وتحتسب حسب نسبة أجوبتك الصحيحة.",
    rule4: "لا يظهر التصحيح إلا في نهاية الاختبار.",
    rule5: "كل مستوى فيه 30 سؤالا، ولا يتكرر السؤال قبل المرور على البقية.",
    again: "العب مرة أخرى",
    aboutText: "موقع اختبارات في لغة Python بثلاث لغات. من إنجاز:",
    previous: "السابق", next: "التالي", finish: "إنهاء الاختبار", question: "السؤال",
    confirm: "بقيت أسئلة بدون جواب. هل تريد الإنهاء؟",
    leave: "سيضيع تقدمك في الاختبار. هل تريد المغادرة؟",
    resultTitle: "نتيجة الاختبار", player: "المتسابق", level: "المستوى", date: "التاريخ",
    correctCount: "الأجوبة الصحيحة", timeUsed: "المدة المستغرقة",
    answerScore: "نقطة الأجوبة", timeScore: "نقطة السرعة", total: "النتيجة النهائية",
    yourAnswer: "جوابك", goodAnswer: "الجواب الصحيح", explanation: "الشرح",
    noAnswer: "لم تجب", correct: "صحيح", wrong: "خطأ",
    download: "تحميل PDF", restart: "اختبار جديد",
    pdfHint: "في نافذة الطباعة اختر «حفظ بصيغة PDF» (Save as PDF)."
  },
  fr: {
    navHome: "Accueil", navRules: "Règles", navAbout: "À propos",
    title: "Testez vos connaissances en Python", intro: "Choisissez la langue dans le menu en haut, puis le niveau.",
    name: "Nom (facultatif)", chooseLevel: "Choisissez le niveau",
    beginner: "Débutant", beginnerText: "Variables et opérations de base",
    pro: "Professionnel", proText: "Listes, fonctions, dictionnaires",
    expert: "Expert", expertText: "Notions avancées",
    rule1: "Le quiz dure 10 minutes et chaque partie contient 10 questions.",
    rule2: "50 % de la note porte sur les bonnes réponses.",
    rule3: "50 % sur la rapidité : totale si vous terminez en 2 minutes ou moins, puis dégressive, et proportionnelle à vos bonnes réponses.",
    rule4: "La correction n'apparaît qu'à la fin du quiz.",
    rule5: "Chaque niveau compte 30 questions ; aucune ne revient avant que les autres soient passées.",
    again: "Rejouer",
    aboutText: "Site de quiz sur le langage Python en trois langues. Réalisé par :",
    previous: "Précédent", next: "Suivant", finish: "Terminer le quiz", question: "Question",
    confirm: "Certaines questions sont sans réponse. Voulez-vous terminer ?",
    leave: "Votre progression sera perdue. Voulez-vous quitter ?",
    resultTitle: "Résultat du quiz", player: "Participant", level: "Niveau", date: "Date",
    correctCount: "Bonnes réponses", timeUsed: "Temps utilisé",
    answerScore: "Note des réponses", timeScore: "Note de rapidité", total: "Note finale",
    yourAnswer: "Votre réponse", goodAnswer: "Bonne réponse", explanation: "Explication",
    noAnswer: "Sans réponse", correct: "Correct", wrong: "Faux",
    download: "Télécharger en PDF", restart: "Nouveau quiz",
    pdfHint: "Dans la fenêtre d'impression, choisissez « Enregistrer au format PDF »."
  },
  en: {
    navHome: "Home", navRules: "Rules", navAbout: "About",
    title: "Test your Python knowledge", intro: "Choose a language from the menu above, then pick a level.",
    name: "Name (optional)", chooseLevel: "Choose a level",
    beginner: "Beginner", beginnerText: "Variables and basic operations",
    pro: "Professional", proText: "Lists, functions, dictionaries",
    expert: "Expert", expertText: "Advanced concepts",
    rule1: "The quiz lasts 10 minutes and each game has 10 questions.",
    rule2: "50% of the score is for correct answers.",
    rule3: "50% is for speed: full if you finish within 2 minutes, then decreasing, and proportional to your correct answers.",
    rule4: "Corrections appear only at the end of the quiz.",
    rule5: "Each level has 30 questions; none repeats until the others have been used.",
    again: "Play again",
    aboutText: "A Python quiz website in three languages. Made by:",
    previous: "Previous", next: "Next", finish: "Finish quiz", question: "Question",
    confirm: "Some questions are unanswered. Finish anyway?",
    leave: "Your progress will be lost. Leave the quiz?",
    resultTitle: "Quiz result", player: "Participant", level: "Level", date: "Date",
    correctCount: "Correct answers", timeUsed: "Time used",
    answerScore: "Answers score", timeScore: "Speed score", total: "Final score",
    yourAnswer: "Your answer", goodAnswer: "Correct answer", explanation: "Explanation",
    noAnswer: "No answer", correct: "Correct", wrong: "Wrong",
    download: "Download PDF", restart: "New quiz",
    pdfHint: "In the print window, choose \"Save as PDF\"."
  }
};

const DURATION = 600;    // 10 minutes, in seconds
const FULL_SPEED = 120;  // finishing within 2 minutes gives full speed points
const QUIZ_SIZE = 10;    // questions in one game

/* ===== Saved settings (the site still works if the browser blocks storage) ===== */
function load(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // storage is not available: nothing to do
  }
}

/* ===== State ===== */
let lang = load("quizLang", "ar");
let level = "";
let quiz = [];       // questions of the current quiz
let answers = [];    // chosen option for each question (null = none)
let current = 0;
let endTime = 0;
let timerId = null;  // not null while a quiz is running
let usedSeconds = 0;
let finishDate = null;
let history = load("quizHistory", []); // ids already asked, oldest first

const $ = (id) => document.getElementById(id);
const t = (key) => TEXTS[lang][key];

/* A value is either plain text (code, not translated) or an object {ar, fr, en} */
const tr = (value) => (typeof value === "string" ? value : value[lang]);

/* Create an element with text (textContent keeps <, > and code safe) */
function make(tag, text, className) {
  const element = document.createElement(tag);
  if (text !== undefined) element.textContent = text;
  if (className) element.className = className;
  return element;
}

/* Code is always left to right; translated text follows the language */
function makeValue(tag, value) {
  const element = make(tag, tr(value));
  // without this, an Arabic sentence starting with a Python word would be shown left to right
  element.dir = typeof value === "string" || lang !== "ar" ? "ltr" : "rtl";
  return element;
}

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, "0");
  const s = String(seconds % 60).padStart(2, "0");
  return m + ":" + s;
}

function showPage(id) {
  document.querySelectorAll(".page").forEach((page) => (page.hidden = page.id !== id));
  window.scrollTo(0, 0);
}

function applyLanguage() {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = t(el.dataset.i18n)));
}

/* ===== Quiz ===== */
/* New questions come first; when all were used, the oldest ones return */
function pickQuestions(chosenLevel) {
  const pool = shuffle(QUESTIONS.filter((q) => q.level === chosenLevel));
  const lastUse = (q) => history.indexOf(q.id); // -1 = never asked
  pool.sort((a, b) => lastUse(a) - lastUse(b));
  const picked = pool.slice(0, QUIZ_SIZE);
  const ids = picked.map((q) => q.id);
  history = history.filter((id) => !ids.includes(id)).concat(ids);
  save("quizHistory", history);
  return shuffle(picked);
}

function startQuiz(chosenLevel) {
  level = chosenLevel;
  // The first option in questions.js is the correct one, so options are shuffled here
  quiz = pickQuestions(level).map((q) => ({
    ...q,
    choices: shuffle(q.options.map((value, index) => ({ value, correct: index === 0 })))
  }));
  answers = quiz.map(() => null);
  current = 0;
  endTime = Date.now() + DURATION * 1000;
  $("language").disabled = true; // the quiz is done in one language
  timerId = setInterval(updateTimer, 250);
  updateTimer();
  showQuestion();
  showPage("quiz");
}

function updateTimer() {
  const remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
  $("timer").textContent = formatTime(remaining);
  $("timer").classList.toggle("warning", remaining <= 60);
  if (remaining === 0) finishQuiz();
}

function showQuestion() {
  const q = quiz[current];
  $("progress").textContent = `${t("question")} ${current + 1} / ${quiz.length}`;
  $("question").textContent = tr(q.text);

  $("question-image").hidden = !q.image;
  if (q.image) $("question-image").src = q.image;

  $("code").hidden = !q.code;
  $("code").textContent = q.code || "";

  $("options").replaceChildren();
  $("bar-fill").style.width = (answers.filter((x) => x !== null).length / quiz.length) * 100 + "%";
  q.choices.forEach((choice, index) => {
    const button = make("button");
    button.append(make("span", "ABCD"[index], "letter"), makeValue("bdi", choice.value));
    if (answers[current] === index) button.className = "selected";
    button.onclick = () => {
      answers[current] = index;
      showQuestion();
    };
    $("options").appendChild(button);
  });

  $("previous").disabled = current === 0;
  $("next").disabled = current === quiz.length - 1;
}

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

function finishQuiz() {
  if (timerId === null) return;
  stopTimer();
  usedSeconds = Math.min(DURATION, Math.round((Date.now() - (endTime - DURATION * 1000)) / 1000));
  finishDate = new Date();
  showResult();
}

/* ===== Score ===== */
function calculateScore() {
  const correct = quiz.filter((q, i) => answers[i] !== null && q.choices[answers[i]].correct).length;
  const ratio = correct / quiz.length;
  const speed = Math.min(1, (DURATION - usedSeconds) / (DURATION - FULL_SPEED));
  const answerPoints = Math.round(ratio * 50);
  const timePoints = Math.round(speed * ratio * 50);
  return { correct, answerPoints, timePoints, total: answerPoints + timePoints };
}

/* ===== Results ===== */
function showResult() {
  const score = calculateScore();
  const card = make("div", undefined, "score");
  card.append(make("bdi", score.total + "%", "big"), make("span", t("total")));
  const info = [
    [t("player"), $("player").value.trim() || "-"],
    [t("level"), t(level)],
    [t("date"), finishDate.toLocaleDateString("en-GB")],
    [t("correctCount"), `${score.correct} / ${quiz.length}`],
    [t("timeUsed"), formatTime(usedSeconds)],
    [t("answerScore"), `${score.answerPoints} / 50`],
    [t("timeScore"), `${score.timePoints} / 50`],
    [t("total"), `${score.total} %`]
  ];
  const table = make("table");
  info.forEach(([label, value]) => {
    const row = table.insertRow();
    row.insertCell().textContent = label;
    row.insertCell().appendChild(make("bdi", value));
  });
  $("summary").replaceChildren(card, table);

  $("review").replaceChildren();
  quiz.forEach((q, i) => {
    const chosen = answers[i] === null ? null : q.choices[answers[i]];
    const good = q.choices.find((c) => c.correct);
    const isRight = chosen !== null && chosen.correct;

    const item = make("div", undefined, isRight ? "item" : "item wrong");
    item.appendChild(make("h3", `${i + 1}. ${tr(q.text)} (${isRight ? "✔ " + t("correct") : "✘ " + t("wrong")})`));
    if (q.image) {
      const image = make("img", undefined, "question-image");
      image.src = q.image;
      item.appendChild(image);
    }
    if (q.code) {
      const code = make("pre", q.code);
      code.dir = "ltr";
      item.appendChild(code);
    }
    item.appendChild(makeLine(t("yourAnswer"), chosen ? chosen.value : TEXTS[lang].noAnswer, !chosen));
    item.appendChild(makeLine(t("goodAnswer"), good.value));
    const note = makeLine(t("explanation"), q.explanation);
    note.className = "note";
    item.appendChild(note);
    $("review").appendChild(item);
  });
  showPage("result");
}

function makeLine(label, value, plain) {
  const line = make("p");
  line.appendChild(make("strong", label + ": "));
  const content = makeValue("bdi", value);
  if (plain) content.dir = lang === "ar" ? "rtl" : "ltr";
  line.appendChild(content);
  return line;
}

/* ===== Events ===== */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $("theme").textContent = theme === "dark" ? "☀️" : "🌙";
}

$("theme").onclick = () => {
  const theme = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(theme);
  save("quizTheme", theme);
};

$("language").onchange = (event) => {
  lang = event.target.value;
  save("quizLang", lang);
  applyLanguage();
};

document.querySelectorAll("[data-level]").forEach((button) => {
  button.onclick = () => startQuiz(button.dataset.level);
});

document.querySelectorAll("[data-page]").forEach((link) => {
  link.onclick = (event) => {
    event.preventDefault();
    if (timerId !== null && !confirm(t("leave"))) return;
    stopTimer();
    $("language").disabled = false;
    showPage(link.dataset.page);
  };
});

$("previous").onclick = () => { current--; showQuestion(); };
$("next").onclick = () => { current++; showQuestion(); };
$("finish").onclick = () => {
  if (answers.includes(null) && !confirm(t("confirm"))) return;
  finishQuiz();
};
$("restart").onclick = () => {
  $("language").disabled = false;
  showPage("home");
};
$("again").onclick = () => startQuiz(level);
$("download").onclick = () => window.print();

const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(load("quizTheme", systemDark ? "dark" : "light"));
$("language").value = lang;
applyLanguage();
