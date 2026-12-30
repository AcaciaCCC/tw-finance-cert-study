<div align="center">

# Taiwan Finance Certification Study Pages (tw-finance-cert-study)

### Official question banks and past papers, turned into pages for studying by topic, practising and mock exams

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
![Web](https://img.shields.io/badge/plain_web_pages-no_install-orange)
![Languages](https://img.shields.io/badge/UI-繁中%20%7C%20English-green)

[繁體中文](./README.md) · **English**

</div>

> The Traditional Chinese README is the reference version; this English page is translated from it. If they differ, the Chinese version wins.

Study pages for three Taiwanese finance certifications. They only include questions that the exam organisers have **officially published**:

- **Financial Market Knowledge & Professional Ethics**: the 2027 (ROC 116) question bank published by the Securities & Futures Institute (SFI), valid from 2027-01-01, 1,174 questions
- **Basic Risk Management Test**: past papers published by the Taiwan Academy of Banking and Finance (TABF), rounds 12–18 and 21–23, 600 questions
- **Basic Sustainability Test**: TABF past papers from 2026 (ROC 115) sittings #2 and #5, 160 questions

Every page has notes by topic, keywords, concept maps, comparison tables, question practice, mock exams, a mistakes list and stars. They are plain web pages: nothing to install, no tokens used, and your progress stays in your own browser.

<p align="center"><img src="docs/images/screenshots/home-en.png" width="640" alt="Overview page of the Financial Market Knowledge & Ethics study page, English interface"></p>
<p align="center"><sub>Overview page of Financial Market Knowledge & Ethics (English interface)</sub></p>

---

## Why this exists

The official bank is a PDF of over a thousand questions, and past papers come one PDF per round. Reading them as they are makes it hard to see which ideas come up again and again, which ones are easy to mix up, and which questions you have already got wrong.

These pages sort the questions by topic. Each topic starts with notes, keywords and numbers to memorise, then concept maps and comparison tables put easily confused rules side by side. As you answer, the page records what you got right and wrong. On a first pass you can hide questions you have already answered, and anything you want to revisit goes into "Starred" with one click on ☆.

They are for anyone preparing for these certifications who wants to drill the bank and still connect the ideas.

---

## Contents

| | Section | In one line |
|---|---|---|
| 1 | [The pages](#1-the-pages) | One page per certification, same features |
| 2 | [Requirements](#2-requirements) | Just a browser |
| 3 | [Install and open](#3-install-and-open) | Online, on your computer, or as your own Claude page |
| 4 | [Settings](#4-settings) | Interface language |
| 5 | [How to use](#5-how-to-use) | Suggested study order and features |
| 6 | [What's included](#6-whats-included-and-what-isnt) | Officially published questions only |
| 7 | [Remove or modify](#7-remove-or-modify) | Edit notes, add questions |
| 8 | [FAQ](#8-faq) | Why some rounds are missing |
| 9 | [Maintenance](#9-maintenance-and-feedback) | Updated as the author studies |
| 10 | [License](#10-license) | Code and notes MIT; questions belong to the organisers |
| 11 | [Changelog](#11-changelog) | What changed in each update |

---

## 1. The pages

<p align="center"><img src="docs/images/architecture-en.svg" width="720" alt="Diagram: the page loads bank.json and notes.json; your answers and stars are saved in your browser"></p>

| Page | Folder | Question source | Questions | Interface |
| --- | --- | --- | --- | --- |
| **Financial Market Knowledge & Professional Ethics** | [`finance-ethics/`](finance-ethics/) | SFI 2027 bank (valid from 2027-01-01) with the 2026-12-10 corrections; questions that differ from the 2024 bank are marked | 1,174 | 繁中・English |
| **Basic Risk Management Test** | [`risk-management/`](risk-management/) | TABF papers and answers, rounds 12–18 and 21–23 | 600 | 繁中・English |
| **Basic Sustainability Test** | [`sustainability/`](sustainability/) | TABF papers and answers, 2026 #2 and #5 | 160 | 繁中・English |

Each folder has four files:

| File | Contents |
| --- | --- |
| `index.html` | The page itself |
| `bank.json` | Questions, options, answers, categories |
| `notes.json` | Notes, keywords, numbers to memorise, pitfalls, concept maps and comparison tables for each topic |
| `i18n.js` | The 中 / EN interface switch |

---

## 2. Requirements

- A web browser (Chrome, Safari, Edge or Firefox)
- No account, no tokens, nothing uploaded

---

## 3. Install and open

Pick one of three ways.

### Option A: open it online

If GitHub Pages is turned on for this repo, go to `https://acaciaccc.github.io/tw-finance-cert-study/` and pick a certification.

### Option B: download it to your computer

**Step 1: download.** On this repo's page, press the green **Code** button, then **Download ZIP**, and unzip it.

<p align="center"><img src="docs/images/steps/00-download-zip.png" width="420" alt="GitHub page: press Code, then Download ZIP"></p>

**Step 2: start a local server.** The page reads the `bank.json` next to it, which doesn't work if you just double-click `index.html`. In a terminal, go to the unzipped folder and run:

```bash
python3 -m http.server 8000
```

**Step 3: open the page.** Open `http://localhost:8000/` in your browser and pick a certification.

**You'll see**: the overview page, with the exam rules and your progress.

### Option C: publish it as your own Claude page (artifact)

Useful if you want it on your phone or another device. Open the Claude desktop app, start a new conversation and send (replace `<folder>` with the certification you want, for example `finance-ethics`):

```text
Publish <folder>/index.html as an artifact, and include bank.json, notes.json and i18n.js from the same folder.
```

<p align="center"><img src="docs/images/steps/02-input-publish.png" width="640" alt="Claude desktop app prompt box with a request to publish an artifact"></p>
<p align="center"><sub>The picture shows another tool; use the sentence above instead (the app interface is in Chinese)</sub></p>

**You'll see**: Claude replies with a `https://claude.ai/artifact/…` link that only you can open.

---

## 4. Settings

### Interface language

Every page has an **EN / 中文** button at the top right.

| State | Effect |
| --- | --- |
| First visit (default) | Follows your browser: Chinese browsers get Traditional Chinese, everything else gets English |
| After you press the button | Your choice is remembered across all three pages |

English mode only translates the **interface** (buttons, headings, explanations). Questions, options and notes stay in Chinese, because the exams are in Chinese.

### Other settings

There's nothing else to set. Your answers, mistakes and stars are saved in the browser automatically; switching browsers or clearing site data removes them.

---

## 5. How to use

<p align="center"><img src="docs/images/screenshots/study-en.png" width="640" alt="Study by topic: note cards with a star button"></p>
<p align="center"><sub>Study by topic → Notes; press ☆ at the top right of a card to star it</sub></p>

Suggested order:

1. **Overview**: exam rules, where the questions come from, and how much past papers repeat.
2. **Study by topic → Notes**: read the ideas first. Underlined words are keywords; hover to see the definition.
3. **Study by topic → Maps & tables**: compare easily confused rules side by side.
4. **Study by topic → Questions**: answer one by one. Tick "Hide answered" so you don't keep seeing the same ones.
5. **Mock exam**: a timed exam at the official length, scored when you submit.
6. **Mistakes** and **Starred**: review before the exam.

| Feature | What it does |
| --- | --- |
| Keyword marks | Underlines keywords in the text; can be turned off |
| ☆ Stars | Star notes, keywords, numbers, pitfalls, maps, tables or questions; they all collect in "Starred" |
| Answered tag | Shows whether you got a question right or wrong last time |
| Mistakes | Wrong answers are collected automatically, sorted by how often you missed them |
| Hot topics (risk, sustainability) | Topics that appear several times in the included papers |
| Seen N times (risk, sustainability) | Opens every version of the same topic side by side |
| 2027 changes (finance) | The 182 questions added, rewritten or edited in the 2027 bank, with the 2024 version to compare; the mock exam can also use only new and rewritten questions |
| New topic (2027) (finance) | Marks notes, numbers, pitfalls and charts that are only in the new bank |

---

## 6. What's included and what isn't

| | Contents |
|---|---|
| ✅ **Included** | The page code, questions and answers officially published by the organisers, and notes, maps and tables written by the author |
| ❌ **Not included** | Rounds with no official public copy (risk rounds 1–11, 19, 20; sustainability sittings other than 2026 #2 and #5), content from commercial books or paid notes, the original PDFs |

The notes are the author's own summaries of the questions and answers; the regulators' latest rules always prevail.

---

## 7. Remove or modify

- **Remove**: delete the folder. To clear your progress, clear this site's data in your browser settings.
- **Edit notes**: edit that folder's `notes.json`. Each topic has `points` (notes), `keywords`, `numbers`, `traps` (pitfalls), `maps` and `compare` (tables); `refs` lists related question IDs.
- **Edit interface text or translations**: edit `assets/i18n.js`, then copy it into the three folders.

---

## 8. FAQ

<details>
<summary>Why are so many risk and sustainability rounds missing?</summary>

Only files officially published by TABF or SFI are included. Risk rounds 21–23 are on the TABF website now; rounds 12–18 have been taken down, but web.archive.org kept copies of TABF's own files. No official source could be found for the other rounds, so they are left out.

</details>

<details>
<summary>An answer differs from my textbook. Which is right?</summary>

The pages always follow the official answers and official corrections. Some regulations changed after a paper was set; doubtful items are noted under each topic's "Pitfalls".

</details>

<details>
<summary>My progress is gone on another computer.</summary>

Progress is saved in the browser's localStorage and doesn't sync between devices.

</details>

---

## 9. Maintenance and feedback

These are pages the author uses to prepare for the exams, **not a fully maintained product**:

- **Updates**: the author fills in details spotted while practising and updates the notes from time to time, logged in the [Changelog](#11-changelog) below.
- **Issues**: read, but replies may be slow. If you find a wrong question or answer, include the question ID and the official source.
- **Translation**: if the English reads awkwardly, PRs to `assets/i18n.js` are welcome.

---

## 10. License

| Content | License | In short |
| --- | --- | --- |
| **Code, notes, concept maps, comparison tables** | [MIT](./LICENSE) | Use, modify, even commercially; just keep the LICENSE |
| **Questions and answers** (`bank.json`) | Copyright of the exam organisers | Files published by SFI and TABF; not covered by the MIT license |

---

## 11. Changelog

### 2026-12-30

**New**
- Financial Market Knowledge & Professional Ethics now uses SFI's 2027 bank: 1,174 questions (558 knowledge, 616 ethics), with the 2026-12-10 corrections applied.
- Every new or rewritten question is covered in the notes, tagged "New topic (2027)", with more comparison tables and concept maps.
- Question lists can show only 2027 changes, and the mock exam can use only new and rewritten questions.

**Changed**
- Questions dropped from the 2024 bank no longer appear in practice or mock exams (the page was based on the 2024 bank before).
- Your answers and stars carry over for questions that were kept.
- Outdated notes are corrected, for example intraday stock trading is now continuous trading.

**Docs**
- Updated question counts, bank version and screenshots.

### 2026-12-05

**First release**
- Three study pages: Financial Market Knowledge & Professional Ethics, Basic Risk Management Test and Basic Sustainability Test, with Traditional Chinese and English interfaces.
- Only questions and answers officially published by SFI and TABF are included.
