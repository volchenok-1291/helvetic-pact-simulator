---
slug: series-06-humanoids-vs-real-robots
series: journalistic
date: 2026-12-15
lang: de
---
# Warum Humanoide scheitern werden — Während echte Bauroboter bereits skalieren

*DER SCHWEIZER KI-WANDEL — TEIL 6 VON 8 | BOGEN 2: DIE PHYSISCHE FRONTLINIE*

**Handwerkerinnen und Handwerker, die über Videos stolpernder Humanoider lachen, beobachten die falschen Maschinen. Strenge Maschinengesetze ab 2027 und elementare Pendelphysik werden zweibeinige Humanoide hinter Gittern halten – während bodenständige Schweizer Bauroboter bereits die Teamgrössen auf Baustellen komprimieren.**

Angesichts von über ein Jahrzehnt um 131 % gestiegenen offenen Stellen im qualifizierten Handwerk, einem um 41 % wachsenden Bauvolumen und einer Studie von Adecco/Universität Zürich aus dem Jahr 2026, die nur 2 % der Handwerksberufe einem hohen unmittelbaren Automatisierungsrisiko zuordnet ([Licorn](https://licorn.ch/en/article/ai-jobs-switzerland-roles-at-risk-roles-in-demand/)), ist es für Baggerführer, Maurerinnen oder Techniker leicht, virale Videos von zweibeinigen Robotern beim Stolpern im Labor anzusehen und Robotik rundweg abzutun.

Diese Selbstzufriedenheit beruht auf einem Kategorienfehler. Aus harten rechtlichen und physikalischen Gründen, die in Tech-Demos selten erklärt werden, **werden Allzweck-Zweibeiner in absehbarer Zeit nicht ungesichert durch Schweizer Werkstätten oder Baustellen spazieren**. Doch physische Automatisierung braucht keine zwei Beine, um gewerbliche Arbeit neu zu organisieren. Spezialisierte, statisch stabile Schweizer und globale Bauroboter umgehen das zweibeinige Sicherheitsparadoxon vollständig und verschieben Baustellen bereits von einsamer Handarbeit hin zur Überwachung mehrerer Maschinen.

## Die Regulierungsmauer ab dem 20. Januar 2027

Am **20. Januar 2027** wird die **EU-Maschinenverordnung (EU) 2023/1230** in der gesamten Europäischen Union ohne Übergangsfrist verbindlich anwendbar und ersetzt die Maschinenrichtlinie von 2006. Da rund 50 % der Schweizer Maschinenexporte in die EU gehen, setzt die Schweiz im Rahmen des Abkommens über die gegenseitige Anerkennung von Konformitätsbewertungen (MRA) Schweiz–EU zum selben Termin eine gleichwertige Totalrevision ihrer **Maschinenverordnung (MaschV, SR 819.14)** in Kraft, wobei die Suva als gesetzliche Marktüberwachungsbehörde der Schweiz fungiert ([SECO](https://www.seco.admin.ch/de/maschinen), [Douana.ch](https://douana.ch/eu-maschinenverordnung-eu-2023-1230-was-schweizer-maschinenexporteure-bis-januar-2027-wissen-muessen/)).

Für KI-gestützte Robotik errichten die Verordnung (EU) 2023/1230 und die angeglichene MaschV vier strenge rechtliche Schranken:

1. **Software als reguliertes Sicherheitsbauteil:** Eigenständige Software, die eine Sicherheitsfunktion übernimmt und unabhängig in Verkehr gebracht wird, gilt rechtlich nun als Sicherheitsbauteil ([EKAS](https://www.ekas.admin.ch/fileadmin/Dokumente/Tagungen/Arbeitstagung/2024/Referate/DE/AT13_Vock_d_2024_-_Maschinenverordnung_EU_20231230_Neue_Pflichten_fuer_Inverkehrbringer_von_Maschinen.pdf)).
2. **Obligatorische Drittprüfung für selbstlernende KI:** Maschinen mit maschinellem Lernen und selbstentwickelndem Verhalten fallen unter Anhang I, Teil A mit hohem Risiko und erfordern eine Konformitätsbewertung durch eine akkreditierte notifizierte Stelle – wie Suvas SCESp 0008 oder die 43 bis Dezember 2026 benannten EU-Stellen. Parallel dazu gelten ab dem 2. August 2028 im Rahmen des Digital Omnibus vom Juli 2026 die Pflichten des EU AI Act für KI-Sicherheitskomponenten in Maschinen.
3. **Deterministische Hardware-Redundanz und Cybersicherheit:** Das Sicherheitsrecht verbietet es ausdrücklich, sich bei Hochrisiko-Gefahren allein auf probabilistische neuronale Netze zu verlassen; deterministische Hardware-Sicherheitskreise und Cybersicherheits-Schutzmassnahmen sind zwingend.
4. **Systemintegratoren übernehmen Herstellerhaftung:** Jede Firma, die eine bestehende Maschine wesentlich verändert – etwa durch Nachrüstung eines Standardbaggers mit einem autonomen KI-Kit –, wird rechtlich zum «Hersteller» mit voller Verantwortung für Risikobeurteilung und Neuzertifizierung.

Gleichzeitig haben **ISO 10218-1:2025** und **ISO 10218-2:2025** die **ISO/TS 15066:2016** formell integriert und die Marketing-Abkürzung eines von Natur aus «sicheren Cobots» in den Ruhestand geschickt ([Synapticon](https://www.synapticon.com/motion-control-academy/iso-25785-1-sicherheitsnorm-humanoide-laufroboter)). Ausserhalb eines geschlossenen Zauns muss ein Roboter **Geschwindigkeits- und Abstandsüberwachung (SSM)** oder **Leistungs- und Kraftbegrenzung (PFL)** erfüllen, validiert gegen biomechanische Grenzwerte für 29 Körperregionen: Kontakt mit **Gesicht (65 N, 0,11 J)** oder **Schädel/Stirn (130 N, 0,23 J)** ist **schlicht verboten**, während die transiente Brustaufprallenergie auf **1,6 J** (280 N) und Rücken/Schultern auf **2,5 J** (420 N) gedeckelt sind.

## Das Paradoxon des umgekehrten Pendels: Warum Safe Torque Off bei Humanoiden versagt

Wendet man diese Regeln auf einen 70 kg schweren, 1,75 m grossen zweibeinigen Humanoiden an, zeigt sich ein grundlegender technischer Widerspruch. Seit Jahrzehnten ist das Fundament der industriellen Antriebssicherheit nach IEC 61800-5-2 **Safe Torque Off (STO)**: ein fest verdrahteter, zweikanaliger Kreis (SIL 3 / PL e), der den drehmomentbildenden Strom zu den Motoren sofort abschaltet. Bei einem verschraubten Roboterarm oder einem radgetriebenen AMR erreicht das Abschalten des Drehmoments einen sicheren Stopp der Kategorie 0.

Ein zweibeiniger Humanoid ist jedoch ein **umgekehrtes Pendel** – statisch instabil ohne kontinuierliche aktive Gleichgewichtsregelung. **Das Auslösen von Safe Torque Off bei einem stehenden Humanoiden lässt seine Gelenke erschlaffen und schickt 70 Kilogramm Metall, Aktoren und Lithium-Ionen-Batterien unvorhersehbar krachend zu Boden.** Der klassische Hardware-Not-Aus *erzeugt* genau die Aufprallgefahr, die er eigentlich beseitigen soll.

**Abbildung 6.1 — Konventioneller fixer Roboter vs. zweibeiniger humanoider Roboter unter Safe Torque Off**

![Abbildung 6.1](../assets/en/fig-6-1.png)

Elementare klassische Mechanik quantifiziert, warum der ungebremste Sturz eines Humanoiden kollaborative Sicherheitsschwellen zertrümmert. Modelliert man einen repräsentativen Humanoiden (Masse m = 70 kg, Höhe H = 1,75 m, Schwerpunkt h_CoM = 0,95 m) als starres umgekehrtes Pendel, das aus der Vertikalen kippt:

* **Potenzielle Energie bei vollem Sturz:** `E_pot = m · g · h_CoM = 70 kg × 9,81 m/s² × 0,95 m = 652,4 J` (**408×** des 1,6-J-ISO-Brustgrenzwerts).
* **Teilweiser 60°-Umkipper (Aufprall auf eine stehende Kollegin):** Wandelt die Hälfte dieser potenziellen Energie in kinetische Energie um: `E_kin(60°) = m · g · h_CoM · (1 − cos 60°) = 326,2 J` (**204×** des Brustgrenzwerts und **1'418×** des 0,23-J-Schädelgrenzwerts).
* **Aufprallgeschwindigkeiten des starren Stabs:** Mit `ω = √(3g / 2H · (1 − cos 60°)) = 4,10 rad/s` schlägt der Kopf des Roboters mit **7,18 m/s (25,8 km/h)** und seine Schulter mit **5,95 m/s (21,4 km/h)** auf.

**Abbildung 6.2 — Ein stürzender 70-kg-Humanoid setzt das Hundertfache der Energie frei, die kollaborative Sicherheitsgrenzwerte erlauben**

![Abbildung 6.2](../assets/en/fig-6-2.png)

Um diese Lücke zu schliessen, erarbeiten Normungsgremien **ISO 25785-1** für dynamisch stabile mobile Roboter (Working-Draft-Stadium, geplante Veröffentlichung Ende 2027/Anfang 2028). Diese Regeln zu erfüllen erzwingt schwere Zielkonflikte: Ersatz von Kategorie-0-Stopps durch **geführtes In-die-Knie-Gehen der Kategorie 1** oder **Posenhaltung der Kategorie 2**, Doppel-Encoder-Gelenke, ausfallsichere **Safe Brake Control (SBC)**-Haltebremsen, sicherheitszertifizierte 3D-Personenerkennung (da 2D-Boden-Laserscanner einen stürzenden Oberkörper verfehlen), Hot-Swap-Akku-Thermal-Runaway-Protokolle und dynamische «atmende» Fallzonen (d_fall). Bis dahin bleiben Humanoide hinter Käfigen oder in streng abgetrennten Pilotzonen.

## Echte Bauroboter skalieren bereits

Hier liegt der blinde Fleck für physische Berufe: **Die Bau- und Industrieautomatisierung wartet nicht auf ISO 25785-1.** Raupenbagger, radgetriebene Bohrgeräte, Portal-Holzbauzellen und LKW-montierte Ausleger sind *statisch stabil*. Wenn ein Not-Aus Hydraulikdruck oder Motordrehmoment abschaltet, bleiben sie fest auf dem Boden stehen – erfüllen das heutige Maschinengesetz, während die Schweiz im globalen Epizentrum ihrer Einführung sitzt.

| Kommerzielles System | Herkunft / Hauptsitz | Bauform & Kernfähigkeit | Feldtraktion & gemeldete Leistung (2025–2026) | Auswirkung auf Berufe & Teamgrössen |
| :---- | :---- | :---- | :---- | :---- |
| [**Gravis Robotics (*Gravis Rack*)**](https://ethz.ch/en/news-and-events/eth-news/news/2026/08/200-million-for-autonomous-excavators.html) | **Schweiz** (ETH-Zürich-Spin-off) | Nachrüst-KI-/Sensorkit, das Standardbagger zu Copilot-, Fernsteuerungs- oder autonomen Erdbewegern macht | **USD 200 Mio. Series A** aufgenommen (Aug 2026, USD 1 Mrd. Bewertung); im Einsatz in **7 Ländern** mit **Holcim**, **Kibag (CH)**, **Taylor Woodrow** und **Flannery**; Anbieter gibt bis zu **+30 % Durchsatz** an | Explizites Langfristziel: **ein Operator überwacht gleichzeitig mehrere weitgehend autonome Bagger** |
| [**Hilti Jaibot**](https://www.hilti.ch/content/landing-page/local/jaibot-semi-automated-drilling-robot) | **Liechtenstein / Schweiz** | Raupengestützter, BIM-vernetzter halbautonomer Deckenbohrroboter | Kommerziell im Einsatz für HLKS-/Innenausbau-Ankerbohrungen direkt aus AutoCAD/Revit-BIM-Modellen; Branchenleitfaden schätzt **2x schnelleres** Bohren | Verlagert Wertschöpfung vom manuellen Deckenbohren zu BIM-zu-Baustelle-Setup und Totalstation-Kalibrierung |
| **ETH NCCR Digital Fabrication / Erne AG Holzbau** | **Schweiz** (ETH / Dübendorf) | Überkopf-Multiroboter-Holzbau-Vorfertigungszellen | Fertigte 487 einzigartige Holzbalken für das DFAB HOUSE am NEST Dübendorf vor; macht Stahlverbindungsplatten überflüssig | Verlagert komplexe Zimmerei vom Zuschneiden auf der Baustelle in automatisierte Werk-Vorfertigung + manuelle Verschraubung |
| **Built Robotics (*RPD 35*)** | **USA** (globaler Rollout) | Autonome 35-Tonnen-Caterpillar-335-Rammemaschine mit 8-Schichten-Sicherheitssystem & Starlink | Eingesetzt auf ~250-MW-Solarpark in Australien (2025); Unternehmen gibt **bis zu 5x schnellere** Fundamente mit 2-Personen-Team an; Ausbildungspakt mit **Gewerkschaft IUOE** | Ersetzt zermürbende manuelle Rammtrupps durch kleinere «Robotic Equipment Operator»-Teams |
| **FBR Hadrian X** | **Australien** | LKW-montierter 32-m-Teleskopausleger mit Dynamic Stabilisation Technology | Bis zu 360 Blöcke/Std. Auslegung (200+ Blöcke/Std. im Feldeinsatz mit 5x-grossen Blöcken); **2-Personen-Team** (Operator + Teleskoplader) | Verkürzt Rohbau-Mauerwerk bei standardisierten Bauten von Wochen auf Tage |
| **SAM100 & ABB Rebar Tying** | **US / CH-SE (ABB)** | Halbautomatischer Mauer-Lifter & automatisierte Bewehrungsbinde-/Biegeroboter | Branchenleitfaden listet SAM100 bei ~USD 500k neben menschlichen Maurern und schätzt, dass robotisches Bewehrungsbinden 2–3x schneller läuft und repetitives Bücken eliminiert | Unterstützt qualifizierte Fachkräfte und reduziert repetitive manuelle Arbeitsstunden |

Um die Erwartungen realistisch zu halten, hinkt die Feldrobotik menschlicher Geschicklichkeit in unstrukturierten Grenzfällen noch hinterher: Eine technische Auswertung von ETH/Gravis aus dem Jahr 2025 zum autonomen Ausheben von Findlingen verzeichnete eine **Erfolgsquote von 70 % gegenüber 83 % bei menschlichen Maschinisten**, und fiel auf **50 % gegenüber 80 %** bei kleinen Steinen in hartem Boden. Enge städtische Umbauten und unübersichtliche Reparaturen sind weiterhin auf menschliche Improvisation angewiesen.

**Abbildung 6.3 — Kompression der Baustellen-Teamgrössen: Statisch stabile Robotik skaliert schon heute**

![Abbildung 6.3](../assets/en/fig-6-3.png)

Dennoch ist die kommerzielle Richtung unverkennbar. Ein Branchenmarktleitfaden schätzt weltweit 1'900 eingesetzte Bauroboter (+33 % im Jahresvergleich) in einem USD-5,2-Milliarden-Markt, während der *jobs.ch KI-Report 2026* einen **Anstieg von +186 % bei KI-bezogenen Stelleninseraten in Schweizer Bau, Architektur und Ingenieurwesen** mass. Man betrachte Hiltis eigenes Marketing-Versprechen für den Jaibot: Er «erfordert kein Spezialwissen vom Bediener», während er BIM-Bohrpläne mit punktgenauer Präzision ausführt. Wenn Routine-Erdbewegung, Deckenbohren und Bewehrungsbinden auf halbautonome Maschinen übergehen, werden Bauunternehmen qualifizierte Handwerker nicht abschaffen – sie werden **Teamgrössen komprimieren** (ein digital versierter Polier überwacht drei Maschinen statt drei Solo-Maschinisten) und Lohnwachstum auf jene konzentrieren, die BIM-Workflows, Sensorkalibrierung und Roboterflotten-Aufsicht beherrschen.

## Faktencheck & Quick-Links

| Thema | Primärquelle (Klickbarer Link) | Wichtigste verifizierte Fakten |
| :---- | :---- | :---- |
| **Maschinengesetz 20. Jan 2027** | [SECO MaschV](https://www.seco.admin.ch/de/maschinen), [Douana.ch EU 2023/1230](https://douana.ch/eu-maschinenverordnung-eu-2023-1230-was-schweizer-maschinenexporteure-bis-januar-2027-wissen-muessen/), [EKAS PDF](https://www.ekas.admin.ch/fileadmin/Dokumente/Tagungen/Arbeitstagung/2024/Referate/DE/AT13_Vock_d_2024_-_Maschinenverordnung_EU_20231230_Neue_Pflichten_fuer_Inverkehrbringer_von_Maschinen.pdf) | Verbindlich ab 20. Jan 2027; Drittprüfung durch notifizierte Stelle für selbstlernende KI; Nachrüster übernehmen OEM-Haftung. |
| **Humanoiden-Sicherheit & ISO 25785-1** | [Synapticon ISO 25785-1](https://www.synapticon.com/motion-control-academy/iso-25785-1-sicherheitsnorm-humanoide-laufroboter) | STO verursacht 652,4 J Vollsturz (408x Brustlimit) / 326,2 J 60°-Kipper (1'418x Schädellimit); ISO 25785-1 Ziel Ende 2027/Anfang 2028. |
| **Schweizer & globale Baustellenrobotik** | [ETH/Gravis Robotics (USD 200 Mio.)](https://ethz.ch/en/news-and-events/eth-news/news/2026/08/200-million-for-autonomous-excavators.html), [Hilti Jaibot](https://www.hilti.ch/content/landing-page/local/jaibot-semi-automated-drilling-robot), [jobs.ch KI-Report](https://www.jobs.ch/de/job-coach/ki-report-2026/) | Gravis in 7 Ländern aktiv (Holcim, Kibag); Jaibot 2x Deckenbohren; +186 % KI-Inserate in Schweizer Bau/Ingenieurwesen. |

**Zuvor in Teil 5:** *KI, die Rücken schont, nicht nur Budgets.* **Als Nächstes in Teil 7:** *Der wahre Gewinn — KI in Zeit, Pflege und geteilten Wohlstand verwandeln.*
