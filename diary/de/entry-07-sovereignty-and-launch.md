---
slug: entry-07-sovereignty-and-launch
series: build-diary
date: 2026-12-20
lang: de
---

# Souveränität, Plausibilitätsprüfungen und Start des Helvetic Pact Simulators

## Souveränität, Plausibilitätsprüfungen und Start des Builds

Heute frisch gestartet, um die kostenlosen Konten fertig einzurichten und den eigentlichen Build in Google Antigravity zu starten.

Vor dem Start hielt ich bei einer Grundsatzfrage inne: Da Schweizer digitale Souveränität Teil dieser ganzen Diskussion ist, sollte ich den Simulator nicht mit **Apertus 1.5** (dem offenen Schweizer KI-Modell) bauen statt mit einem US-Tool wie Antigravity oder Claude? Praktisch betrachtet war die Antwort nein – Apertus ist noch nicht in der Lage, eine komplexe mehrseitige Web-App autonom zu bauen und visuell zu testen. Noch wichtiger: Ein US-Tool zu nutzen, um einen zu 100 % quelloffenen Simulator zu bauen, der **im Live-Betrieb null KI ausführt** – nur transparente, auditierbare Mathematik, die jederzeit auf einen Schweizer Hoster umgezogen werden kann –, beweist genau den Punkt *selektiver Souveränität, nicht digitaler Autarkie*. Ich blieb bei Antigravity, weil es die App in einem Live-Browser öffnen und die Diagramme selbst visuell prüfen kann.

Ich entschied mich auch *dagegen*, Antigravity Zugriff auf meine gesamte rohe Entwurfsserie in Google Drive zu geben. Es mit Zehntausenden Wörtern Erzähltext zu füttern, würde nur riskieren, ältere Zahlen von 2026 wiederzubeleben, den Bildschirm mit Text aufzublähen und zusätzliche Tokens zu verbrennen. Stattdessen extrahierten wir nur die verifizierten offiziellen Quellenlinks in eine saubere Referenzdatei (`verified-sources.md`), sodass der Simulator visuell, schlank und strikt belegt bleibt.

Bevor wir unsere beiden Setup-Prompts in Antigravity einfügten, prüften wir sie und fingen einige tückische Fehler ab – fehlende Italienisch-/Rätoromanisch-Regeln, ein unausgefüllter LinkedIn-Platzhalter, eine Abweichung zwischen 4 und 5 Tabs sowie kaputte Formatierungen aus Google Docs, die dazu geführt hätten, dass Antigravity unsere Datengenauigkeits-Regeln stillschweigend ignoriert hätte.

Sobald wir die Planungsphase gestartet hatten, kam Antigravity mit vier scharfen Designfragen zurück, und wir verriegelten die Entscheidungen, die den Simulator sowohl glaubwürdig als auch einfach bedienbar halten:

* **Vertrauenswürdige Mathematik, persönliche Relevanz:** Die grossen nationalen Geldfluss-Diagramme strikt an verifizierten Schweizer Bundessummen verankern (damit jeder Franken sauber aufgeht), während für die persönlichen Renten- und Pflegerechner echte schrittweise Individualmathematik läuft.
* **Intuitive Politikhebel:** Besuchende Gesetze ein- und ausschalten, Startjahre verschieben und klare Sätze anpassen lassen (wie MWST-Punkte oder Reform-Umsetzungs-%), ohne sie in komplexen Steuer-Editor-Popups zu begraben.
* **Diagramme zuerst, null Ballast:** Das Schweizer Haupt-Geldflussdiagramm in voller Breite ganz oben auf dem Bildschirm platzieren, damit deutsche und französische Beschriftungen niemals gequetscht werden, mit den wichtigsten Schiebereglern direkt darunter.
* **Bereit für Power-User, ohne Bürgerinnen und Bürger auszubremsen:** Die schweren Datenexport-Werkzeuge verstaut halten, bis jemand tatsächlich darauf klickt, damit die Hauptseite für alltägliche Besuchende schnell bleibt und Journalistinnen sowie Forschenden dennoch direkten Zugriff auf die Datenbank bietet.

Antigravity hat nun seinen vollständigen Bauplan entworfen. Ich schliesse dieses Kapitel hier und öffne einen frischen Chat, um den Plan zu prüfen und den Build zu starten.

## Launch des Helvetic Pact Simulators

Den Helvetic Pact Simulator von einem Implementierungsplan bis zu einer live geschalteten, auditierten Open-Source-Webapplikation unter [https://helvetic-pact.ch](https://helvetic-pact.ch) gebracht.

* **Architektur & Build:** Den Implementierungsplan von Antigravity geprüft und fünf zentrale Leitplanken verriegelt (Single-Source-of-Truth-Synchronisation Tab 1 ↔ Tab 4, nicht-negatives Sankey-Clamping, idempotentes Neon-SQL, klare Defizitbeschriftung und Cloudflare-sicheres DuckDB-WASM). Alle vier Meilensteine gebaut: die hybride TypeScript-Simulations-Engine, fünf abgestimmte Sankey-Ankertabellen 2025–2035, 5-sprachige Lokalisierung (EN, FR, DE, IT, RM) und 45 verifizierte Quellen.
* **UI- & Diagramm-Feinschliff:** Zwei visuelle Prüfdurchgänge durchgeführt, um das Desktop-Layout so zu straffen, dass das 3-Spalten-Sankey bei 1280×800 sauber above the fold sitzt, die Tab-4-Wasserfallbrücke korrigiert, damit Politikwellen kumulativ von -25,1 auf 0,0 Mrd. CHF steigen, und abgeschnittene Beschriftungen im Sankey sowie in der Tab-5-Quellen-Mindmap beseitigt.
* **Deployment & Domain:** Das öffentliche Repository auf GitHub gepusht (MIT-Code / CC-BY-4.0-Daten), auf Cloudflare Pages deployt und die neue Domain helvetic-pact.ch von Infomaniak verbunden, indem DNSSEC deaktiviert und die Nameserver für automatisches HTTPS auf Cloudflare gerichtet wurden.
* **Datenbank & Sicherheit:** Eine Neon-PostgreSQL-Datenbank (eu-central-1) eingerichtet, Schema, Seeds und BI-Views (`v_bi_annual_flows`, `v_bi_kpis`) für künftige BI-Tool-Anbindungen synchronisiert und ein Git-History-Audit durchgeführt, das bestätigte, dass null Passwörter, `.env`-Dateien oder persönliche Details exponiert wurden.
* **Vollständiges QA-Protokoll & 100 % Bestanden:** Einen wiederverwendbaren `full-qa-audit`-Antigravity-Skill gebaut, um den Simulator auf öffentliche Glaubwürdigkeit zu testen. Der erste Durchlauf fing vier echte Probleme ab – einen -0-Währungsformatierungsfehler, einen kaputten HSLU-Quellenlink (404), fehlende Open-Graph-Share-Tags sowie hartcodierte englische Strings in Diagrammen und Tab 4. Alle vier behoben, das vollständige 6-Phasen-Audit erneut mit **100 % BESTANDEN** durchlaufen (20/20 Vitest-Tests, 45/45 Live-Links, 0 Konsolenfehler, 0 Überlauf auf Desktop/Mobile), den finalen Build live gepusht und den HSLU-Link in Neon aktualisiert.
