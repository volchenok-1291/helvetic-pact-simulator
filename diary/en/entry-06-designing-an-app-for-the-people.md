---
slug: entry-06-designing-an-app-for-the-people
series: build-diary
date: 2026-12-19
lang: en
---

# Designing an App for the People

Today was about turning that impulse into a concrete plan—and making sure the design stayed true to a civic, non-commercial mission.

First, I made sure the framing was airtight. The **Five-Pillar Rebalancing** and **Helvetic Pact 2.0** are *not* real laws or official proposals; they are my own constructive "what-if" scenarios meant to cut through ostrich politics and invite direct-democracy debate. To earn trust from skeptics, we decided to draw a hard line between verified Swiss federal baselines (BSV, BFS, SECO, BAG, Obsan, Suva) and my reform proposals—explicitly badging the reforms in the app as **Citizen-Proposed Scenarios (Illustrative)**.

From there, every architectural choice came down to one question: *how do we make this truly an app for the people?*

* **Instant, frictionless, and CHF 0 to run:** Instead of a heavy server that slows down or costs money when traffic spikes, the simulator will do all its math directly in the visitor's browser. When someone drags a slider, the charts react instantly. Visitors can share their exact custom scenario with a colleague just by copying a web link—no accounts, no logins, no paywalls. All the underlying hosting and database infrastructure runs on free tiers, registered under my personal email so the project stays independent, and I went ahead and bought helvetic-pact.ch on Infomaniak.
* **Built for transparency and reuse:** Every number links back to its official Swiss source, and we added a dedicated **Sources & Data Lineage Map**—an interactive visual tree so anyone can trace where the baseline data comes from. Journalists and analysts will also be able to export clean datasets directly from the app, while an always-available free database sits behind the scenes ready for deeper public analysis.
* **Truly Swiss:** Rather than stopping at English, French, and German, I pushed for all **five languages**—adding Italian and **Romansh** (*Rumantsch Grischun*, with a small note inviting native speakers to suggest phrasing improvements, right in the spirit of direct democracy).
* **Open source with work-account transparency:** Because I'm building the app using Google Antigravity on my work account, I checked what it would cost in AI usage so I can be completely transparent with my boss (CHF 0 on a flat-rate seat, or roughly CHF 5–25 if billed by usage). Keeping the tool strictly open source—free for anyone to inspect, copy, and use—while styling it in a clean Swiss Red and White visual charter inspired by ICUBE SA and adding a small **"Powered by ICUBE SA"** link in the corner (alongside an **"About the co-creator"** link to my LinkedIn, crediting Gemini and Antigravity) makes it a genuine win-win.
* **Zero coding required from me:** Since I don't use Git or developer tools, I'm keeping the project in a simple local folder (outside Google Drive so syncing doesn't break anything) and having Antigravity handle all version control behind the scenes.

By the end of the session I had a headache, so before closing the laptop I asked for an honest, unvarnished reality check. The feedback was grounded and useful: turning dense research into an interactive sandbox is the right move, **scope creep** is my biggest risk (five tabs and five languages is a lot for a first version), and a simulator won't magically cure tribal politics—its real power is acting as a *Trojan horse for better conversations*, letting you hand someone the mouse and say, *"Okay, you fix the 2032 deficit."* We also set a rule to prevent AI drift over a long project: one fresh chat per phase, anchored in written files rather than chat memory.
