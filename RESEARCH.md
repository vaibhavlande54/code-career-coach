# Research and reliability notes — v1.1

## Why these features
- Understand a concept with a small example, predict an outcome, check it, and practice independently. This follows the teach-and-check pattern used in [MDN's curriculum](https://developer.mozilla.org/en-US/docs/Learn_web_development) and the language-specific official guides.
- Keep answer relevance separate from answer correctness. To avoid overstating performance, training vocabulary/weights are fitted only on training examples and the authored holdout stays separate. See [scikit-learn common pitfalls](https://scikit-learn.org/1.1/common_pitfalls.html).
- Add uncertainty and a negation caution instead of a fake interview score. Written interpretation may be wrong, so users can read official sources and use objectively graded quizzes. No employment decisions.
- Language coverage starts with 18 practical tracks, each with 3 distinct lessons. Original examples and explanations are written for this project; the references are external links, not copied textbooks. User-entered code is not executed by the website. Learning exercises can be run with the appropriate installed toolchain.
- The optional local AI tutor receives only the selected lesson and learner's question, and is designed to run via a loopback-only Ollama API. [Ollama API documentation](https://docs.ollama.com/api/generate).

## Official and authoritative learning references
- [Python tutorial](https://docs.python.org/3/tutorial/)
- [Java basics](https://dev.java/learn/language-basics/)
- [JavaScript guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [TypeScript handbook](https://www.typescriptlang.org/docs/handbook/intro)
- [GNU C language manual](https://gnu-c-language-manual.github.io/GNU-C-Language-Manual/index.html)
- [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)
- [C# tour](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/)
- [Go Tour](https://go.dev/tour/)
- [Rust book](https://doc.rust-lang.org/book/)
- [Kotlin basics](https://kotlinlang.org/docs/basic-syntax.html)
- [Swift language guide](https://docs.swift.org/latest/documentation/the-swift-programming-language/)
- [PHP language reference](https://www.php.net/manual/en/langref.php)
- [Ruby quick start](https://www.ruby-lang.org/en/documentation/quickstart/)
- [PostgreSQL SQL tutorial](https://www.postgresql.org/docs/current/tutorial-sql.html)
- [R manuals](https://cran.r-project.org/manuals.html)
- [Bash reference](https://www.gnu.org/software/bash/manual/)
- [HTML/CSS MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [Dart language docs](https://dart.dev/language)

## Validation boundary
This is a student self-learning product, not an employer screening product. No claim that the ML model detects factual errors, grades skill, predicts interviews, or covers every programming/spoken language. Original examples in available language toolchains are executed in tests; other snippets have been reviewed and their source guides linked, but were not run in this environment. Ollama integration is mocked and graceful fallback tested; live generated content requires a local installation.

## Company preparation (v1.3)
Official sources checked Dec 30, 2026 for general preparation topics:
- [Google technical internship prep](https://services.google.com/fh/files/misc/preparing_for_google_technical_internship_interviews.pdf)
- [Microsoft technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing)
- [Amazon software development topics](https://www.amazon.jobs/content/en-gb/how-we-hire/interview-prep/software-development-topics)
- [TCS India NQT hiring](https://www.tcs.com/careers/india/tcs-all-india-nqt-hiring)
- [Infosys HackWithInfy](https://www.infosys.com/careers/hackwithinfy.html)
- [Accenture recruiting process](https://www.accenture.com/in-en/careers/explore-careers/area-of-interest/journey-to-accenture)
- [IBM application steps](https://www.ibm.com/careers/application-process)
- [Capgemini India recruitment](https://www.capgemini.com/in-en/careers/join-capgemini/recruitment-process/)
- [Cognizant GenC](https://careers.cognizant.com/india-en/pathways-to-cognizant/genc-program)
- [Wipro early careers](https://careers.wipro.com/content/Early-Careers/?locale=en_in) (general career programs; no verified exam pattern)
- [Deloitte case/scenario interviews](https://www.deloitte.com/us/en/careers/join-deloitte/recruiting-tips/case-and-scenario-interview-tips.html)

The app uses original authored questions, not copied or alleged past company questions. Company-specific weighting is our own suggested study mix and not an official assessment model. Role requirements, region, timing, and formats can change. Generic mode is available for any other employer.
