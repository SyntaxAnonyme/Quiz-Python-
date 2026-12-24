<p align="center">
  <img src="logo.png" alt="Quiz Python logo" width="160">
</p>

<h1 align="center">Quiz Python</h1>

<p align="center">
  <a href="https://syntaxanonyme.github.io/Quiz-Python-/"><img src="https://img.shields.io/badge/Live_Demo-2563EB?style=for-the-badge&logo=githubpages&logoColor=white" alt="Live Demo"></a>
  <a href="https://syntaxanonyme.github.io/Quiz-Python-/"><img src="https://img.shields.io/badge/Python-Quiz-FACC15?style=for-the-badge&logo=python&logoColor=white" alt="Python Quiz"></a>
  <img src="https://img.shields.io/badge/Languages-AR_%7C_FR_%7C_EN-16A34A?style=for-the-badge" alt="Languages">
  <img src="https://img.shields.io/badge/HTML_%7C_CSS_%7C_JS-0F172A?style=for-the-badge" alt="Stack">
</p>

<p align="center">
  <b>Try it online:</b> <a href="https://syntaxanonyme.github.io/Quiz-Python-/">syntaxanonyme.github.io/Quiz-Python-</a>
</p>

A multilingual quiz website about the Python language, built with plain HTML, CSS and JavaScript.
Players choose a language (Arabic, French or English) and a level, answer 10 multiple-choice
questions against a 10-minute timer, then see a full correction and can download it as a PDF.

## Features

- **3 levels:** Beginner, Professional, Expert
- **3 languages:** Arabic (right-to-left), French, English. Code and technical terms are never translated.
- **Question bank:** 30 questions per level (90 in total). Each game picks 10 of them.
- **No repeated questions:** the site remembers which questions were already asked, so a new game
  uses new ones first. When all 30 were used, the oldest ones come back in a new order.
- **Answers are hidden until the end:** no right/wrong feedback while playing.
- **Correction page:** every question is listed with the player's answer, the correct answer
  and a short explanation.
- **PDF export:** the result list can be saved as PDF, in the language chosen for the quiz.
- **Timer:** 10 minutes. The quiz ends by itself at 00:00.
- **Dark mode** and a responsive layout for phones, tablets and computers.
- Beginner questions follow the "Guide de traduction: Algorithmique & Pseudo-code vers Python".

## Scoring

The final score is out of 100:

| Part | Points | How it is computed |
|------|--------|--------------------|
| Answers | 50 | `correct answers / 10 * 50` |
| Speed | 50 | Full points if finished in 2 minutes or less, then decreasing until 10 minutes. Multiplied by the ratio of correct answers. |

The speed part depends on the correct answers on purpose, so handing in an empty quiz
quickly does not give points.

## Project structure

```
Quiz Python/
├── index.html      Page structure: home, rules, about, quiz and result sections
├── style.css       Design, light/dark themes, responsive rules and print (PDF) style
├── questions.js    The question bank (90 questions)
├── script.js       Quiz logic: languages, timer, scoring, results, theme
├── app.py          Optional small local server
├── README.md       This file
└── img/            Logo, favicon and the code pictures used in some questions
```

`questions.js` must be loaded **before** `script.js` (see the end of `index.html`).

## Run it

**Option 1:** double-click `index.html`.

**Option 2:** with Python installed, run this in the project folder:

```
python app.py
```

It starts a local server and opens `http://127.0.0.1:8000` in the browser.
Press `Ctrl + C` in the terminal to stop it.

## Add or edit questions

Open `questions.js` and add an object to the `QUESTIONS` list (do not forget the comma between items):

```js
{
  "id": "b31",
  "level": "beginner",
  "text": { "ar": "السؤال", "fr": "La question", "en": "The question" },
  "code": "print(1 + 1)",
  "options": ["2", "11", "1", "Error"],
  "explanation": { "ar": "الشرح", "fr": "Explication", "en": "Explanation" }
}
```

- `id`: a unique name. Used to avoid repeating questions.
- `level`: `"beginner"`, `"pro"` or `"expert"`.
- `options`: **the first option is always the correct answer.** The website shuffles them on screen.
  A plain string is shown as is in every language (good for code); `{ar, fr, en}` is translated.
- `code` (optional): code shown in a code box.
- `image` (optional): a picture from the `img` folder, for example `"img/my-photo.png"`.

## Technologies

- HTML5, CSS3 (variables, flexbox, grid, media queries)
- JavaScript (no framework, no library)
- `localStorage` to remember the language, theme and already asked questions
- Python (`http.server`) only for the optional local server

## Deploy

The project is made only of static files, so it can be hosted for free on GitHub Pages,
Netlify or any static hosting. Just upload the folder content.

## Limitations

- The correct answers are inside `questions.js`, so someone who reads the code can find them.
  That is fine for practice. An official exam would need a server to check the answers.
- The list of already asked questions is saved per browser. If the browser data is cleared, it restarts.
- The PDF is created with the browser's print window: choose **Save as PDF** as the printer.

## Author

**Aymane Lamjammal**

[![LinkedIn](https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aymane-lamjammal-0a30a4430)
[![Instagram](https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white)](https://www.instagram.com/aymane_lamj)

&copy; 2026 Aymane Lamjammal
