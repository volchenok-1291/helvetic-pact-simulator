---
slug: series-09-sovereign-alpine-cloud
series: journalistic
date: 2026-12-16
lang: de
---
# Die souveräne Alpen-Cloud — Was passiert, wenn die Schweiz ihre eigene KI vorschreibt?

*DER SCHWEIZER KI-WANDEL — TEIL 9 (BONUS) | BOGEN 1: SOUVERÄNITÄT & INFRASTRUKTUR*

**Geopolitische Erschütterungen haben «digitale Souveränität» von einem Konferenz-Schlagwort in einen Reflex der nationalen Sicherheit verwandelt – doch ausschliesslich Schweizer KI und Rechenzentren vorzuschreiben prallt frontal auf vier harte Engpässe: ausländisches Silizium, Winterstromnetze, Cloud-Konzentration und eine reale (wenn auch schrumpfende) Modell-Leistungslücke.**

Dreissig Jahre lang konnte es sich die Schweiz leisten, Cloud-Computing wie Schiffscontainer zu behandeln: die billigste globale Kapazität einkaufen, einstöpseln und sich auf hochmargige Pharma, Banken und Präzisionsmaschinen konzentrieren. Die geopolitische Instabilität der letzten Jahre hat diese Annahme still in den Ruhestand geschickt. Wenn kritische öffentliche Dienste, Spitäler, Netze und Banken auf Modellen laufen, die von ausländischen Hyperscalern unter extraterritorialen Gesetzen wie dem US CLOUD Act gehostet werden, hört Souveränität auf, eine abstrakte Rechtsdebatte zu sein, und sieht plötzlich aus wie ein operativer Notausschalter.

Die Schweiz startet nicht bei null. Über das Schweizerische Nationale Hochleistungsrechenzentrum (CSCS), die ETH Zürich und die EPFL betreibt das Land bereits den Supercomputer **Alps** (10'752 GPUs) und veröffentlichte **Apertus** – ein vollständig Open-Weight- und Open-Data-fähiges mehrsprachiges Sprachmodell, dessen aktualisierte Version **Apertus 1.5** (8B und 70B Parameter, multimodal, 262'000-Token-Kontextfenster) im Juli 2026 erschien ([ETH Zürich](https://ethz.ch/en/news-and-events/eth-news/news/2026/09/beyond-the-supercomputer.html), [Evoya AI](https://evoya.ai/en/apertus/)). Dennoch legt eine *obligatorische* Durchsetzung souveräner KI und inländischer Rechenzentren in der gesamten Schweizer Wirtschaft vier klare strukturelle Lücken offen.

## Vier Schichten, vier Engpässe

Echte KI-Souveränität ist kein einzelner Schalter; sie ist ein vierschichtiger Stack – und der Griff der Schweiz lockert sich dramatisch, je weiter man von der Software hinab in die Physik steigt.

| Schicht des souveränen Stacks | Wo die Schweiz steht (Ende 2026) | Die harte Lücke / der Engpass | Souveränitäts-Urteil |
| :---- | :---- | :---- | :---- |
| **1. Silizium & Chips** | Null eigene Frontier-GPU-Fertigung; Alps läuft mit NVIDIA-Grace-Hopper-Superchips ([ETH Zürich](https://ethz.ch/en/news-and-events/eth-news/news/2026/09/beyond-the-supercomputer.html)). | 100 % Importabhängigkeit von US-Chipdesign (NVIDIA) und taiwanesischer Fertigung (TSMC). Exportkontrollen oder Lieferkettenschocks bleiben ein totaler Flaschenhals. | **Allein unerreichbar.** Muss über Lagerhaltung, offene Architekturen und verbündete Lieferketten gemanagt werden. |
| **2. Strom & Netz** | Rechenzentren verbrauchten 2024 2,1 TWh (3,6 % des Landesstroms), prognostiziert auf 2,5–3,5 TWh bis 2030 und bis zu 7,0 TWh (~10 %) bis 2050 ([BFE](https://www.admin.ch/de/newnsb/GV-_d7OgIlqjfQDGZqbkN), [Deloitte/VSE, Nov 2026](https://www.deloitte.com/ch/en/about/press-room/studie-zu-rechenzentren-zeigt-der-eigentliche-engpass-liegt-im-netz.html)). | **Das Netz, nicht der jährliche Gesamtstrom.** 86 % der Schweizer Energieversorger nennen Vorlaufzeiten für lokale Unterwerke/Netzanschlüsse als Risiko Nr. 1; 24/7-KI-Grundlast kollidiert mit Winterstromdefiziten. | **Nur mit Netzreform beherrschbar** und einem EU-Stromabkommen für den Winterausgleich. |
| **3. Cloud & Rechenleistung** | Inländische Anbieter (Swisscom, Infomaniak, Exoscale) bieten volle Schweizer Jurisdiktion; AWS, Microsoft und Google betreiben Regionen in Zürich/Genf. | US-Hyperscaler halten ~70 % des europäischen Cloud-Marktes vs. ~15 % für europäische Anbieter ([Synergy Research](https://www.srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15)). Lokale Schweizer Regionen von US-Clouds unterliegen weiterhin dem US CLOUD Act ([Arcmedia, Okt 2026](https://www.arcmedia.ch/en/blog/data-sovereignty-swiss-ecommerce)). | **Residenz ist nicht Souveränität.** Der Ausbau inländischer IaaS/PaaS erfordert Jahre an Capex und Talent. |
| **4. Modelle & Daten** | Apertus 1.5 (8B/70B) ist Apache 2.0, vollständig auditierbar, respektiert Daten-Opt-outs und unterstützt 1'000+ Sprachen ([Apertus](https://apertus-ai.org/)). | Kommerzielle Frontier-Modelle (GPT, Claude, Gemini) führen weiterhin bei komplexem Reasoning, agentischem Coding und Synthese. | **Tragfähig für regulierte/öffentliche Aufgaben;** ein Handicap bei Zwang für Frontier-F&E. |

![Abbildung 9.1](../assets/en/fig-9-1.png)

*(Siehe **Abbildung 9.1** oben: Der souveräne KI-Stack — Wo die Schweiz Ende 2026 steht.)*

## Die Leistungsfrage: Worauf verzichtet man tatsächlich?

Kritiker souveräner KI karikieren lokale offene Modelle oft als unbrauchbare Spielzeuge; Befürworter tun so, als gäbe es keinen Zielkonflikt. Schweizer Produktionsdaten von Ende 2026 zeigen eine weit schärfere Realität.

Als der öffentliche Zürcher Chatbot **ZüriCityGPT** im August 2026 einen direkten Produktionstest zwischen **Apertus 1.5 (70B)** und OpenAIs leichtgewichtigem kommerziellem Modell **GPT-5.6 Luna** fuhr ([Liip, Aug 2026](https://www.liip.ch/en/blog/apertus-1-5-first-impressions-from-using-switzerland-s-updated-ai-model)), teilten sich die Resultate sauber in der Mitte:

* **Alltagstauglichkeit ist nahezu gelöst:** Bei abgeglichenen realen Bürgeranfragen erreichte Apertus 1.5 eine **Trefferquote (Match Rate) von 96 %** (vs. **100 %** für GPT-5.6 Luna), mit einem durchschnittlichen Qualitätsabstand von nur **0,16 Punkten** (4,92 vs. 5,08).
* **Präzision, Quellentreue und Frontier-Aufgaben hinken noch hinterher:** Bei der *Faithfulness* (striktes Festhalten an abgerufenen Quelldokumenten ohne Drift oder unnötige Verweigerungen) erreichte Apertus 1.5 **0,59 vs. 0,83**. Und gegenüber kommerziellen Frontier-Modellen bei komplexer Softwareentwicklung, Langzeit-Reasoning oder biomedizinischer Synthese bleibt ein offenes 70B-Modell, das auf strikt Opt-out-konformen Korpora trainiert wurde, eine Generation zurück ([Evoya AI](https://evoya.ai/en/apertus/)).
* **Der versteckte operative Preis:** Ausschliesslich souveräne Clouds vorzuschreiben opfert auch die ausgereiften globalen Entwickler-Ökosysteme der Hyperscaler – Hunderte verwalteter KI-Dienste, extrem latenzarme Edge-Netze und spezialisierte Custom-Chips (wie TPUs), die Schweizer lokale Clouds nicht über Nacht nachbauen können.

## Das strategische Urteil: Selektive Souveränität, nicht digitale Autarkie

Sowohl die [Deloitte/VSE-Studie vom November 2026](https://www.deloitte.com/ch/en/about/press-room/studie-zu-rechenzentren-zeigt-der-eigentliche-engpass-liegt-im-netz.html) als auch der [EuroStack-Entwurf](https://www.bertelsmann-stiftung.de/fileadmin/files/user_upload/EuroStack__2025_final__1_.pdf) kommen zum selben pragmatischen Schluss: **Digitale Souveränität bedeutet nicht Autarkie.** Schweizer Pharmaforschende, Exportindustrie oder Startups zu zwingen, globale Frontier-Modelle aufzugeben, würde genau jene Produktivitätsgewinne lähmen, die die Schweiz braucht, um ihre demografische Lücke von 148'000 Arbeitskräften auszugleichen.

Stattdessen lautet die tragfähige Schweizer Architektur **abgestufte Souveränität**: vollständig auditierbare, in der Schweiz gehostete souveräne KI (wie Apertus auf CSCS-/Swisscom-/Infomaniak-Infrastruktur) für *kritische Staats-, Verteidigungs-, Justiz-, Gesundheits- und regulierte Finanz-Workloads* vorschreiben, während der breitere Privatsektor unter strengen Portabilitäts-, Verschlüsselungs- und Ausstiegsklausel-Regeln globale Modelle nutzen darf. Souveränität bedeutet, einen funktionierenden Fallschirm zu haben – nicht das Fliegen zu verweigern.

## Faktencheck & Quick-Links

| Thema | Primärquelle (Klickbarer Link) | Wichtigste verifizierte Fakten |
| :---- | :---- | :---- |
| Alps-Supercomputer & CSCS | [ETH Zürich (Sept 2026)](https://ethz.ch/en/news-and-events/eth-news/news/2026/09/beyond-the-supercomputer.html) | Alps läuft auf NVIDIA-Grace-Hopper-Superchips (10'752 GPUs); hostet Apertus-1.5-Inferenz für Forschende seit Juli 2026. |
| Apertus 1.5 Spezifikationen & Leistung | [Apertus](https://apertus-ai.org/), [Evoya AI](https://evoya.ai/en/apertus/), [Liip Benchmark (Aug 2026)](https://www.liip.ch/en/blog/apertus-1-5-first-impressions-from-using-switzerland-s-updated-ai-model) | 8B & 70B Apache 2.0; 262k Kontext; ZüriCityGPT-Test: 96 % vs. 100 % Match Rate, 0,59 vs. 0,83 Faithfulness vs. GPT-5.6 Luna. |
| Schweizer Rechenzentren & Netz | [BFE (Mai 2026)](https://www.admin.ch/de/newnsb/GV-_d7OgIlqjfQDGZqbkN), [Deloitte / VSE (Nov 2026)](https://www.deloitte.com/ch/en/about/press-room/studie-zu-rechenzentren-zeigt-der-eigentliche-engpass-liegt-im-netz.html) | 2,1 TWh (3,6 %) im Jahr 2024; 2,5–3,5 TWh bis 2030, bis 7,0 TWh (~10 %) bis 2050; 86 % der Versorger nennen Netzvorlaufzeiten als Top-Risiko. |
| Cloud-Anteil & US CLOUD Act | [Synergy Research](https://www.srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15), [Arcmedia (Okt 2026)](https://www.arcmedia.ch/en/blog/data-sovereignty-swiss-ecommerce) | US-Hyperscaler halten ~70 % des europäischen Cloud-Marktes vs. ~15 % für europäische Anbieter; lokale US-Cloud-Regionen bleiben unter CLOUD-Act-Zugriff. |
