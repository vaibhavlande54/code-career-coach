# Code & Career Coach v1.3.1

**Live app:** [Open Code & Career Coach](https://vaibhavlande54.github.io/code-career-coach/) · [Practice tests](https://vaibhavlande54.github.io/code-career-coach/practice.html) · [Learning Center](https://vaibhavlande54.github.io/code-career-coach/learn.html)

**Created by Vaibhav Lande** · © 2026 · GPL v3.

Practice technical and behavioral interviews, receive transparent NLP feedback, and build your own review plan. This is a complete self-practice application, not a mockup or a recruiting score.

**Example:** choose Software Developer → Technical → Intermediate, enter "SQL JOIN", and start. Answer: "INNER JOIN returns matching rows; LEFT JOIN keeps all left rows and unmatched right values are NULL." Analyze the answer to see the learned topic match, the separate three-concept checklist, and a sample answer. Complete the session to download your report.

## Learning Center
Choose **Learn languages** to study 18 language/technology tracks: Python, Java, JavaScript, TypeScript, C, C++, C#, Go, Rust, Kotlin, Swift, PHP, Ruby, SQL, R, Bash, HTML & CSS, and Dart. 54 original lessons (beginner, intermediate, advanced), worked examples, objectively checked multiple-choice quizzes, coding exercises, missed-quiz review, optional local quiz progress, and official guide links. HTML/CSS are markup/styling. This is a curated introductory/interview curriculum, not comprehensive mastery of every language. Guide instructions in English, Hindi and Marathi; built-in lessons and topic NLP are English. Optional offline Ollama tutor accepts a spoken-language preference, without promising translation accuracy.

## Visual themes
Choose Neon Dark, Sky Light or Aurora using the theme selector. Your preference is saved on this device, with colorful course tiles and keyboard-friendly controls; reduced motion is respected.

## Features
- 24 original questions in three career paths: software development, data/ML, and business analysis. Mixed, technical, and behavioral modes.
- Skill/JD-based retrieval, adaptive next-question difficulty, timing, answer revision, topic relevance, reference concept checklists, and sample answers.
- Session metrics, per-topic review, retry weak topics and reports (TXT and JSON). Optional device-local aggregate history; no personal answers stored by default.
- Actual ML: Python scikit-learn TF-IDF word unigram/bigram features + trained multinomial logistic regression. Its portable coefficients run in the browser offline after the page is loaded. The optional local AI coach uses Ollama, no paid fallback.

## Quick start without paid API
Open the extracted folder in VS Code. With Python 3.10+:
```sh
python coach.py
```
Open http://127.0.0.1:4173 . Nothing to install for the offline app, including its exported model. Alternatively Node 22+: `npm start` (offline model only).

## Optional generative feedback (computer)
Install Ollama from https://ollama.com/download, then pull the local model:
```sh
ollama pull qwen2.5:1.5b
python coach.py
```
After analyzing an answer, choose Generate coaching tips locally. The app sends only that question, your answer and its reference to 127.0.0.1:11434. It never calls a cloud endpoint. If Ollama is not installed, the local coach shows an error and the base model works normally. This is optional, costs no API fees, and depends on available RAM and CPU. A live Ollama response has not been verified; the integration is exercised with a mocked local response.

The learning page also offers a local tutor grounded in the selected lesson: run the Python server and Ollama, choose your explanation language and explicitly request an explanation. It does not fetch documentation or claim to have run sample code.

## Train and validate
```sh
python -m pip install -r requirements.txt
python ml/train.py
python ml/predict.py "LEFT JOIN keeps unmatched left rows and NULL values"
npm test
python tests/python_test.py
python tests/examples.py
```
The Python trainer fits on 102 original authored examples and evaluates 52 separately authored held-out samples, without private candidate data. The training model is real; those samples are not representative of real-world candidates. Check MODEL-CARD.md and ml/heldout-results.json for exact evaluation. Both Python and JavaScript inference are checked against all held-out predictions. An additional development challenge checks uncertain, off-topic, incorrect-but-on-topic, and mixed-language answers; it is not an independent generalization benchmark.

## Privacy and limitations
Use English and redacted public skills or a .txt job description. The local base model does not send answers anywhere. Only opt-in aggregate history persists in the browser and can be cleared; downloaded reports contain answers. Do not include private data. Topic similarity is not factual correctness: false statements can be on-topic. Keyword checklist can miss paraphrases and misunderstand negation. Generative advice is optional and unvalidated, not hiring or career eligibility advice. Human review and larger independent evaluation are required before claiming production-grade performance.

Copyright (c) 2026 Vaibhav Lande. Licensed under GPL-3.0-only. No API key required.

## Version 1.3: DSA and company-style practice
Open **Practice**. There are 90 original objective questions (36 CS/DSA/aptitude + 54 language quiz questions), Easy/Medium/Hard levels, 11 named company study guides + generic preparation. A weighted randomized mock test adapts the mix to your selected company; these are not actual or predicted recruitment questions, official mocks, or guaranteed assessment formats. Use the public company link and the specific job posting for current requirements.

The DSA library includes 9 bounded integer-array challenges in three levels, with hints, explanations, complexity, input/output practice and 144 equivalent solutions across 16 algorithmic languages. SQL and HTML/CSS remain separate learning topics and quiz tracks. The browser never executes learner-supplied code. Code can be copied/downloaded and tried with the respective compiler/interpreter. Rebuild solutions with `python curriculum/generate_dsa.py`; execute available toolchain fixtures with `python tests/dsa_examples.py`. In validation 39 sample/edge cases per language passed for Python, Java, JavaScript, TypeScript (Node type erasure), C, C++ and Bash, 273 executions total. Nine other languages were generated and reviewed but not executed here. These samples are not exhaustive.

## Android app
[Download signed Android APK](https://vaibhavlande54.github.io/code-career-coach/Code-Career-Coach-Android-v1.3.1.apk). See android/README.md for build details, checksum and limits.

## Release and provenance

[Version, attribution and validation record](RELEASE.md) · [Published release record](https://vaibhavlande54.github.io/code-career-coach/release.html) · [Software citation](CITATION.cff).
