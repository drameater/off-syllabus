# off-syllabus

A collection of manually curated links to useful or interesting computer science, AI, cybersecurity, and design tools and resources. More so a map for you to explore than a reading list or a study guide. Updated as I find new things.

---

## Table of Contents

- [Computer Science](#computer-science)
  - [Reference & Documentation](#reference--documentation)
  - [Learning & Roadmaps](#learning--roadmaps)
  - [Tools & Utilities](#tools--utilities)
  - [Interesting Reading](#interesting-reading)
- [AI](#ai)
  - [Concepts](#concepts)
  - [Benchmarks & Leaderboards](#benchmarks--leaderboards)
  - [Subscriptions & Harnesses](#subscriptions--harnesses)
  - [Skills & Standards](#skills--standards)
- [Cybersecurity](#cybersecurity)
  - [Learning & Training](#learning--training)
  - [Reference & Cheat Sheets](#reference--cheat-sheets)
  - [Tools](#tools)
  - [Research & Reporting](#research--reporting)
  - [Cryptography](#cryptography)
  - [Living off the Land](#living-off-the-land)
  - [AI Security](#ai-security)
- [UI/UX Design](#uiux-design)
  - [Learning & Reference](#learning--reference)
  - [Utilities](#utilities)

---

## Computer Science

### Reference & Documentation

- [ACM Digital Library](https://dl.acm.org/) - Peer-reviewed CS research and publications from the Association for Computing Machinery.
- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web) - The authoritative reference for HTML, CSS, JavaScript, and Web APIs, maintained by Mozilla and other browser vendors.
- [MDN Glossary](https://developer.mozilla.org/en-US/docs/Glossary) - Definitions of web-development terminology, jargon, acronyms, and abbreviations.
- [W3Schools](https://www.w3schools.com/) - Beginner-friendly web technology reference and tutorials.
- [SS64](https://ss64.com/) - Command-line reference for Bash, PowerShell, CMD, and more.
- [Beej's Guides](https://beej.us/guide/) - Free, plain-language guides covering network programming, C, IPC, and more.
- [Unicode Confusables](https://util.unicode.org/UnicodeJsps/confusables.jsp) - Look up visually similar Unicode characters (relevant to both internationalization and security).

### Learning & Roadmaps

- [roadmap.sh](https://roadmap.sh/) - Community-maintained learning roadmaps for various CS and engineering disciplines.
- [The Missing Semester of Your CS Education](https://missing.csail.mit.edu/) - MIT course covering the practical tools that CS programs often leave students to learn independently, including shells, editors, Git, debugging, profiling, packaging, code quality, and agentic coding.
- [Learn Git Branching](https://learngitbranching.js.org/) - Interactive, visual Git tutorial with progressively more difficult exercises covering commits, branches, merging, rebasing, remotes, and advanced history manipulation.
- [The Rust Programming Language: Brown University Edition](https://rust-book.cs.brown.edu/experiment-intro.html) - Experimental fork of the official Rust Book with quizzes, annotations, misconception-driven edits, and research-backed visualizations of ownership and program behavior.
- [Operating Systems: Three Easy Pieces (OSTEP)](https://pages.cs.wisc.edu/~remzi/OSTEP/) - Free operating systems textbook by Remzi and Andrea Arpaci-Dusseau, built around virtualization, concurrency, and persistence, with homework and projects.
- [Security Titles](https://securitytitles.com/) - Reference of cybersecurity job titles, roles, and career progression paths.
- [Wizard Zines Comics](https://wizardzines.com/comics/) - Illustrated explainers on Linux, networking, and programming concepts by Julia Evans.
- [IBM Think: Prompt Engineering](https://www.ibm.com/think/prompt-engineering) - Practical introduction to prompting LLMs effectively.
- [PAIR Explorables](https://pair.withgoogle.com/explorables/) - Interactive essays on machine learning concepts from Google's People + AI Research team.
- [A Short IPv6 Guide for Home IPv4 Admins](https://gist.github.com/timothyham/dd003dbad5614b425a8325ec820fd785) - Practical IPv6 primer by Timothy Ham.

### Tools & Utilities

- [Number System Converter (Bin-Hex-Dec)](https://solst-ice.github.io/bin-hex-dec/) - Tool to help learn reading binary and hexadecimal.
- [IT Tools](https://it-tools.tech/) - Open-source collection of browser-based developer utilities, including format converters, encoders, hash and token generators, a JWT parser, a regex tester, and subnet calculators.
- [Compiler Explorer](https://godbolt.org/) - Interactive online compiler that shows the assembly output of C, C++, Rust, Go, and many other languages as you type.
- [explainshell](https://explainshell.com/) - Paste a shell command to see the manual-page help text that matches each part of it.
- [Dangit, Git!](https://dangitgit.com/) - Plain-English fixes for common Git mistakes.
  - _(See also: [Oh Shit, Git!?](https://ohshitgit.com/); same content, no filter)_
- [Coding Fonts](https://coding-fonts.pages.dev/) - Interactive preview of popular programming and terminal fonts.
- [Nerd Fonts](https://www.nerdfonts.com/) - Patched developer fonts aggregating icons from Font Awesome, Devicons, Octicons, and more.
- [Cloudflare Radar](https://radar.cloudflare.com/) - Interactive view of global Internet traffic, outages, routing, protocol adoption, bot activity, attacks, domain trends, and network quality.
- [Is Your Site Agent-Ready?](https://isitagentready.com/) - Cloudflare scanner for auditing a site's discoverability and usability by AI agents.

### Interesting Reading

- [Making Software](https://www.makingsoftware.com/) - An in-progress illustrated book explaining how everyday software internals actually work (touchscreens, Gaussian blur, Bézier curves, etc.).
- [Interim Computer Museum](https://icm.museum/) - Hands-on computing-history museum preserving vintage hardware and software through interactive and remotely accessible systems.
- [Beginner's Guide to Linkers](https://www.lurklurk.org/linkers/linkers.html) - Detailed introduction to how native linkers combine object files, resolve symbols, lay out code and data, manage libraries, and produce executable programs.
- [Putting the "You" in CPU](https://cpu.land/) - Illustrated article by Lexi Mattick and Hack Club on what happens when you run a program, covering system calls, multitasking, ELF files, paging, and fork-exec on Linux.
- [What happens when...](https://github.com/alex/what-happens-when) - Collaborative, detailed answer to the interview question "What happens when you type google.com into your browser and press enter?", starting from the key press itself.
- [Bret Victor's Reading List](https://worrydream.com/refs/) - Bret Victor's personal bibliography: papers and essays that shaped his thinking on programming, education, and interfaces.
- [Bret Victor Refs (Searchable Mirror)](https://bret-victor-refs.vercel.app/) - An alternate presentation of the above.
- [Anthropic Engineering Blog](https://www.anthropic.com/engineering) - Technical deep dives from Anthropic's engineering team on building and scaling Claude.
- [OpenAI Engineering Blog](https://openai.com/news/engineering/) - Engineering stories and technical details from OpenAI on infrastructure, models, and tooling.

---

## AI

### Concepts

- [Anthropic Glossary](https://platform.claude.com/docs/en/about-claude/glossary) - Short definitions of core LLM terms, including tokens, context window, temperature, RAG, and fine-tuning. The terms apply to all models, not only Claude.
- [The Anatomy of an Agent Harness](https://www.langchain.com/blog/the-anatomy-of-an-agent-harness) - Explains the model/harness split: the harness is all the code, tools, state, and feedback loops around the model, so Agent = Model + Harness.
- [How LLMs Actually Work](https://www.0xkato.xyz/how-llms-actually-work/) - Accessible, low-math walkthrough of transformer-based language models, from tokenization and embeddings through positional information, attention, feed-forward layers, and next-token prediction.

### Benchmarks & Leaderboards

- [Artificial Analysis](https://artificialanalysis.ai/) - Independent benchmarks for AI models and coding-agent harnesses. Compares models and API providers on intelligence, price, speed, and latency, and ranks harness-plus-model setups on coding tasks by score, cost, and run time.
- [OpenRouter Rankings](https://openrouter.ai/rankings) - Ranks models by real-world use, measured in weekly token volume through OpenRouter's API.
- [METR Time Horizons](https://metr.org/time-horizons/) - Tracks how long a task frontier AI agents can complete, measured in human working time, and how fast that length grows.

### Subscriptions & Harnesses

Last reviewed: December 2026. Plans, limits, and prices change often, so check each pricing page.

- [ChatGPT](https://chatgpt.com/pricing) - OpenAI's assistant. Every plan includes some access to Codex, OpenAI's coding agent; Plus and Pro include more.
- [Gemini](https://gemini.google/subscriptions/) - Google's assistant. Every plan includes some use of Antigravity, Google's coding agent platform; Pro and Ultra raise the rate limits.
  - _(See also: [Google Antigravity](https://antigravity.google/); agent manager app, CLI, IDE, and SDK for agentic coding)_
- [Claude](https://claude.com/pricing) - Anthropic's assistant. Pro and higher plans include Claude Code, Anthropic's coding agent.
- [OpenCode](https://opencode.ai/) - Open-source coding agent for the terminal, desktop, and mobile. It works with 200+ model providers and includes free models.
  - _(See also: [OpenCode Go](https://opencode.ai/go); low-cost subscription to curated models)_
- [Pi](https://pi.dev/) - Minimal, open-source coding agent harness. You adapt it with extensions, skills, prompt templates, and themes, shared as Pi packages.
- [omp](https://omp.sh/) - Open-source fork of Pi with IDE features built in, including language-server and debugger tools, and support for 60+ model providers.
  - _(See also: [OMP Pass](https://pass.omp.sh/); subscription that bundles frontier models for omp, launched December 2026)_
- [T3 Code](https://t3.codes/) - Free, open-source wrapper for other harnesses: one desktop, web, and mobile app that drives Claude Code, Codex, Antigravity, OpenCode, Pi, and more on the subscriptions you already have.

### Skills & Standards

- [Agent Skills](https://agentskills.io/) - Open specification for agent skills: folders of instructions and resources that an agent loads only when a task needs them. Most major harnesses support it.
- [skills.sh](https://skills.sh/) - Vercel's directory of agent skills, ranked by installs, with a CLI to find and add them.
- [AGENTS.md](https://agents.md/) - Open format for a README-style file that tells coding agents how to build, test, and work in a project.
- [MCP Registry](https://registry.modelcontextprotocol.io/) - Official registry of Model Context Protocol (MCP) servers, which connect agents to tools and data.

---

## Cybersecurity

### Learning & Training

- [Cloudflare Learning Center](https://www.cloudflare.com/learning/) - Accessible explanations of networking and security fundamentals.
- [Hack The Box Academy](https://academy.hackthebox.com/) - Structured, hands-on cybersecurity training with lab environments.
- [pwn.college](https://pwn.college/) - Free, hands-on security education platform from Arizona State University. You work through challenges in a browser-based workspace and earn belts as you progress from the fundamentals to binary exploitation.
- [Begin RE](http://ophirharpaz.com/begin.re/) - Beginner-oriented reverse engineering workshop by Ophir Harpaz, built around practical, step-by-step exercises for learning the foundations of program analysis.
- [Hackflix](https://h4ckfl1x.com/) - Searchable collection of security conference videos for discovering technical talks across offensive security, defensive security, reverse engineering, research, and related topics.
- [Guided Hacking: Malware Analysis Tutorials](https://guidedhacking.com/forums/malware-analysis-tutorials.525/) - Community forums and tutorials focused on malware analysis and reverse engineering.
- [FLARE Learning Hub](https://github.com/mandiant/flare-learning-hub) - Mandiant FLARE team's curated reverse engineering and malware analysis training materials.
- [Trace Labs](https://www.tracelabs.org/) - Crowdsourced OSINT CTF platform used to locate missing persons.
- [UC Berkeley CS 161 Textbook](https://textbook.cs161.org/) - Free, open-access computer security textbook from Berkeley's intro security course.
- [OpenSecurityTraining2 Courses](https://p.ost2.fyi/) - Free, in-depth courses on architecture, reverse engineering, vulnerabilities, exploitation, debugging, firmware, fuzzing, and trusted computing.
- [CTF Challenge Solutions (bu19akov)](https://github.com/bu19akov/CTF-Challenge-Solutions/tree/main) - Writeups and solutions for various CTF challenges.
- [bad-opsec](https://github.com/jermanuts/bad-opsec) - A collection of real-world examples of poor operational security.

### Reference & Cheat Sheets

- [OWASP Cheat Sheet Series](https://cheatsheetseries.owasp.org/index.html) - Developer and security practitioner cheat sheets for common security topics.
- [Base64 Cheat Sheet (Neo23x0)](https://gist.github.com/Neo23x0/6af876ee72b51676c82a2db8d2cd3639#file-base64_cheatsheet-md) - Quick reference for Base64 encoding variants and gotchas.
- [Madaidan's Insecurities](https://madaidans-insecurities.github.io/index.html) - Critical, well-sourced analysis of common security misconceptions and weak configurations.
- [GPG.fail](https://gpg.fail/) - A pointed critique of GPG/PGP's usability and security model.
- [Linux Kernel Hardware Vulnerability Docs](https://www.kernel.org/doc/html/latest/admin-guide/hw-vuln/index.html) - Official kernel documentation on hardware vulnerabilities (Spectre, Meltdown, etc.).

### Tools

- [CyberChef](https://gchq.github.io/CyberChef/) - Browser-based data transformation and analysis tool ("the Cyber Swiss Army Knife").
- [CyberChef (Cyber Skyline Mirror)](https://cyberchef.cyberskyline.com/) - Mirror of CyberChef, hosted by Cyber Skyline.
- [GreyNoise Check Labs](https://check.labs.greynoise.io/) - Quick lookup to determine if an IP is known internet scanner noise.
- [Living off the False Positive](https://br0k3nlab.com/LoFP/) - Nightly refreshed, searchable collection of false-positive conditions extracted from popular detection rules and organized by rule source, data source, and MITRE ATT&CK technique; useful for alert triage, detection engineering, and evaluating evasive opportunities.
- [x86re](https://x86re.com/) - x86 reverse engineering reference and resources.
- [eBPF Party](https://ebpf.party/) - Resources and links for learning eBPF (Linux kernel observability and security).
- [SOC Chef](https://mr-r3b00t.github.io/soc_chef/) - Reference templates for organizational security policies, processes and procedures.
- [Awesome OSINT](https://github.com/Astrosp/Awesome-OSINT-For-Everything) - Comprehensive collection of OSINT tools and resources organized by category.

### Research & Reporting

- [The DFIR Report](https://thedfirreport.com/reports) - Detailed threat actor intrusion reports from real-world incident response engagements.
- [Berkeley Vulnerability Initiative: Agentic Vulnerability Coverage Map](https://vuln.cs.berkeley.edu/) - Daily-updated catalog and analysis of CVEs discovered by agentic systems, mapping participating labs, vulnerability classes, severity, predicted exploitability, coverage gains, regressions, and research gaps.
- [Google Threat Intelligence Blog](https://cloud.google.com/blog/topics/threat-intelligence) - Frontline threat research from Mandiant and Google's Threat Intelligence Group (GTIG), covering APTs, malware, and incident response findings.
- [Google TAG Blog](https://blog.google/threat-analysis-group/) - Threat Analysis Group's public reporting on government-backed attackers, zero-days, and targeted campaigns.
- [Unit 42 Blog](https://unit42.paloaltonetworks.com/) - Palo Alto Networks' threat research arm, covering malware analysis, campaign breakdowns, and incident response trends.
- [Krebs on Security](https://krebsonsecurity.com/) - Investigative journalism on cybercrime, breaches, and fraud.
- [Schneier on Security](https://www.schneier.com/) - Long-running blog covering security policy, cryptography, and the broader implications of technology.
- [Anthropic Red Teaming](https://red.anthropic.com/) - Anthropic's hub for AI red teaming resources, methodologies, and findings.
- [OpenAI Red Teaming Network](https://openai.com/index/red-teaming-network/) - OpenAI's external red teaming program for adversarial evaluation of frontier AI models.
- [CrowdStrike Global Threat Report](https://www.crowdstrike.com/en-us/global-threat-report/) - Annual adversary trends and cybercrime statistics.

### Cryptography

- [pyca/cryptography](https://cryptography.io/en/latest/) - Python cryptography library with high-level recipes and low-level interfaces for common algorithms and protocols.
- [SafeCurves](https://safecurves.cr.yp.to/) - Analysis of elliptic curve security criteria by Daniel J. Bernstein and Tanja Lange.
- [fancy-cryptography](https://github.com/fancy-cryptography/fancy-cryptography) - Collection of advanced and non-standard cryptographic constructions.
- [Cryptopals](https://cryptopals.com/) - Eight progressively harder sets of coding challenges that teach how real-world cryptosystems are built and attacked by having you break them yourself. Works in any programming language, and no prior crypto knowledge is needed.
- [The Illustrated TLS 1.3 Connection](https://tls13.xargs.org/) - Every byte of a TLS 1.3 session explained and reproduced, from key exchange to close.
  - _(See also: [TLS 1.2](https://tls12.xargs.org/), [QUIC](https://quic.xargs.org/), and [DTLS](https://dtls.xargs.org/); the same treatment for related protocols)_
- [NIST Post-Quantum Cryptography](https://csrc.nist.gov/projects/post-quantum-cryptography) - NIST's hub for the post-quantum standards: ML-KEM (FIPS 203) for key establishment, ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) for digital signatures, plus the algorithms still in standardization and migration guidance.
  - _(See also: [FIPS 203](https://csrc.nist.gov/pubs/fips/203/final), [FIPS 204](https://csrc.nist.gov/pubs/fips/204/final), [FIPS 205](https://csrc.nist.gov/pubs/fips/205/final), and [NIST IR 8547](https://csrc.nist.gov/pubs/ir/8547/final); the final standards and NIST's transition plan, which removes quantum-vulnerable algorithms from its standards by 2035)_
- [NSA CNSA 2.0](https://www.nsa.gov/resources/cnsa-suite/) - NSA's Commercial National Security Algorithm Suite 2.0: the quantum-resistant algorithms required for U.S. national security systems (ML-KEM-1024, ML-DSA-87, AES-256, SHA-384/512, and LMS or XMSS for software and firmware signing) and the timeline for moving to them by 2035.
  - _(See also: [CNSA 2.0 advisory (PDF)](https://media.defense.gov/2025/May/30/2003728741/-1/-1/0/CSA_CNSA_2.0_ALGORITHMS.PDF); the full algorithm list and transition dates by system type)_

### Living off the Land

Resources documenting how legitimate system tools and trusted software can be abused by attackers, and what defenders should know about it.

- [LOLBAS](https://lolbas-project.github.io/) - Living Off the Land Binaries, Scripts, and Libraries (Windows).
- [GTFOBins](https://gtfobins.org/) - Unix/Linux equivalent of LOLBAS; documents how standard binaries can be abused.
- [LOOBins](https://loobins.io/) - Living Off the Orchard; macOS built-in binaries that can be abused for post-exploitation.
- [LOLDrivers](https://www.loldrivers.io/) - Vulnerable and malicious Windows drivers used in BYOVD attacks.
- [LOLGlobs](https://0xv1n.github.io/LOLGlobs/) - Glob pattern abuse techniques for bypassing filters and controls.
- [LOLRMM](https://lolrmm.io/) - Remote monitoring and management (RMM) tools abused by threat actors.
- [LOLExfil](https://lolexfil.github.io/) - Techniques for data exfiltration using built-in OS features.
- [LOLC2](https://lolc2.github.io/) - Legitimate services and protocols abused for command & control (e.g. Discord, GitHub, Slack).
- [LOTS Project](https://lots-project.com/) - Living Off Trusted Sites; legitimate cloud and web services abused for C2 and exfiltration.
- [HijackLibs](https://hijacklibs.net/) - DLL hijacking candidates on Windows.
- [Argfuscator](https://argfuscator.net/) - Command-line argument obfuscation techniques for common Windows binaries.
- [LOLOL Farm](https://lolol.farm/) - Aggregator index of all the LOL-style projects in one place.

### AI Security

- [OWASP GenAI Security Project](https://genai.owasp.org/) - OWASP's home for the Top 10 for LLM Applications, the Top 10 for Agentic Applications, and related guidance on securing AI systems.
- [MITRE ATLAS](https://atlas.mitre.org/) - ATT&CK-style knowledge base of adversary tactics, techniques, and real-world case studies against AI systems.
- [PortSwigger Web LLM Attacks](https://portswigger.net/web-security/llm-attacks) - Free Web Security Academy labs on attacking LLM-integrated web apps, including indirect prompt injection and insecure output handling.
- [Agent Breaker](https://play.lakera.ai/agent-breaker) - Lakera's free prompt-injection game: attack ten fictional AI agents, such as a code reviewer, a finance advisor, and a memory-backed assistant, through levels with stronger defenses, including indirect injection.
- [PromptIntel](https://promptintel.novahunting.ai/) - Collaborative threat intelligence platform for adversarial prompts, agent skills, and AI abuse patterns.
- [Introduction to Harness Engineering for Vulnerability Research](https://grahamhelton.github.io/harness-engineering-workshop-book/) - Hands-on workshop book by Graham Helton and Ryan Basden. You scope an authorized open-source target, build a harness around it with target context, deterministic tools, durable state, and a validation method, then test a security hypothesis.

---

## UI/UX Design

### Learning & Reference

- [Learning Design](https://hci.design/notes/learning-design) - Reading list of 24 design references (layout, type, color, objects and systems, interaction, and product design), each paired with a short hands-on exercise.
- [Index: How to Articulate](https://index.how/to/articulate) - A practical glossary of interface-design terminology spanning typography, color, layout, interaction, motion, accessibility, and visual effects.
- [Component Gallery](https://component.gallery/) - Reference collection of interface design components and common UI patterns.

### Utilities

- [Mockdown](https://www.mockdown.design/) - Browser-based tool for creating quick UI mockups using Markdown-like syntax.
- [OKLCH Color Picker](https://oklch.net/) - Color picker using the perceptually uniform OKLCH color space.
- [Alembic Shader Lab](https://lab.alembic.space/) - Browser-based playground for creating, combining, and exporting procedural and image shaders.
