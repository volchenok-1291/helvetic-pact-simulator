---
slug: series-09-sovereign-alpine-cloud
series: journalistic
date: 2026-12-16
lang: it
---
# Il cloud alpino sovrano — Cosa succede se la Svizzera impone la propria IA?

*LA TRANSIZIONE IA SVIZZERA — PARTE 9 (BONUS) | ARCO 1: SOVRANITÀ E INFRASTRUTTURE*

**Le scosse geopolitiche hanno trasformato la «sovranità digitale» da parola d'ordine da convegno a riflesso di sicurezza nazionale — ma imporre IA e data center esclusivamente svizzeri si scontra frontalmente con quattro colli di bottiglia duri: silicio estero, reti elettriche invernali, concentrazione del cloud e un divario reale (pur se in riduzione) nelle prestazioni dei modelli.**

Per trent'anni la Svizzera ha potuto permettersi di trattare il cloud computing come i container marittimi: comprare la capacità globale più economica, collegarla e concentrarsi su farmaceutica, banche e ingegneria di precisione ad alto valore. L'instabilità geopolitica degli ultimi anni ha silenziosamente mandato in pensione quell'assunto. Quando servizi pubblici critici, ospedali, reti e banche girano su modelli ospitati da hyperscaler esteri soggetti a leggi extraterritoriali come il CLOUD Act statunitense, la sovranità smette di essere un dibattito giuridico astratto e inizia a somigliare a un interruttore operativo di emergenza.

La Svizzera non parte da zero. Attraverso il Centro svizzero di calcolo scientifico (CSCS), l'ETH di Zurigo e l'EPFL, il Paese gestisce già il supercomputer **Alps** (10'752 GPU) e ha rilasciato **Apertus** — un modello linguistico multilingue interamente a pesi aperti e dati aperti la cui versione aggiornata **Apertus 1.5** (8B e 70B parametri, multimodale, finestra di contesto da 262'000 token) è stata lanciata nel luglio 2026 ([ETH Zurigo](https://ethz.ch/en/news-and-events/eth-news/news/2026/09/beyond-the-supercomputer.html), [Evoya AI](https://evoya.ai/en/apertus/)). Eppure imporre IA sovrana e data center nazionali *obbligatori* in tutta l'economia svizzera espone quattro distinte lacune strutturali.

## Quattro livelli, quattro colli di bottiglia

La vera sovranità dell'IA non è un interruttore unico; è uno stack a quattro livelli — e la presa della Svizzera si allenta drasticamente mano a mano che si scende dal software verso la fisica.

| Livello dello stack sovrano | Dove si trova la Svizzera (fine 2026) | Il divario / collo di bottiglia duro | Verdetto sulla sovranità |
| :---- | :---- | :---- | :---- |
| **1. Silicio e chip** | Zero fabbricazione nazionale di GPU di frontiera; Alps gira su NVIDIA Grace Hopper Superchips ([ETH Zurigo](https://ethz.ch/en/news-and-events/eth-news/news/2026/09/beyond-the-supercomputer.html)). | Dipendenza al 100% dall'importazione su progettazione USA (NVIDIA) e fabbricazione taiwanese (TSMC). Controlli alle esportazioni o shock di filiera restano una strozzatura totale. | **Irraggiungibile da sola.** Va gestita tramite scorte, architetture aperte e filiere alleate. |
| **2. Energia e rete** | I data center hanno consumato 2,1 TWh nel 2024 (3,6% dell'elettricità nazionale), proiettati a 2,5–3,5 TWh entro il 2030 e fino a 7,0 TWh (~10%) entro il 2050 ([UFE](https://www.admin.ch/de/newnsb/GV-_d7OgIlqjfQDGZqbkN), [Deloitte/AES, nov 2026](https://www.deloitte.com/ch/en/about/press-room/studie-zu-rechenzentren-zeigt-der-eigentliche-engpass-liegt-im-netz.html)). | **La rete, non l'energia annua totale.** L'86% delle aziende elettriche svizzere segnala i tempi di allacciamento a sottostazioni/rete locali come rischio n. 1; il carico di base IA 24/7 collide con i deficit elettrici invernali. | **Gestibile solo con riforma della rete** e un accordo elettrico UE per il bilanciamento invernale. |
| **3. Cloud e calcolo** | I fornitori nazionali (Swisscom, Infomaniak, Exoscale) offrono piena giurisdizione svizzera; AWS, Microsoft e Google gestiscono regioni a Zurigo/Ginevra. | Gli hyperscaler USA detengono ~70% del mercato cloud europeo contro ~15% dei fornitori europei ([Synergy Research](https://www.srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15)). Le regioni svizzere locali dei cloud USA restano soggette al CLOUD Act USA ([Arcmedia, ott 2026](https://www.arcmedia.ch/en/blog/data-sovereignty-swiss-ecommerce)). | **La residenza non è sovranità.** Scalare IaaS/PaaS nazionali richiede anni di capex e talenti. |
| **4. Modelli e dati** | Apertus 1.5 (8B/70B) è Apache 2.0, interamente verificabile, rispetta gli opt-out sui dati e supporta oltre 1'000 lingue ([Apertus](https://apertus-ai.org/)). | I modelli commerciali di frontiera (GPT, Claude, Gemini) guidano ancora su ragionamento complesso, programmazione agentica e sintesi. | **Praticabile per compiti regolamentati/pubblici;** un handicap se imposto alla R&S di frontiera. |

![Figura 9.1](../assets/en/fig-9-1.png)

*(Si veda la **Figura 9.1** sopra: Lo stack dell'IA sovrana — Dove si trova la Svizzera a fine 2026.)*

## La questione delle prestazioni: a cosa si rinuncia davvero?

I critici dell'IA sovrana dipingono spesso i modelli aperti locali come giocattoli inutilizzabili; i sostenitori fingono che non esista alcun compromesso. I dati di produzione svizzeri di fine 2026 mostrano una realtà molto più nitida.

Quando il chatbot pubblico di Zurigo **ZüriCityGPT** ha eseguito nell'agosto 2026 un test di produzione testa a testa confrontando **Apertus 1.5 (70B)** con il modello commerciale leggero di OpenAI **GPT-5.6 Luna** ([Liip, ago 2026](https://www.liip.ch/en/blog/apertus-1-5-first-impressions-from-using-switzerland-s-updated-ai-model)), i risultati si sono spaccati nettamente a metà:

* **L'adeguatezza quotidiana è quasi risolta:** Su quesiti municipali reali abbinati, Apertus 1.5 ha ottenuto un **tasso di corrispondenza del 96%** (contro il **100%** di GPT-5.6 Luna), con un divario qualitativo medio di appena **0,16 punti** (4,92 contro 5,08).
* **Precisione, fedeltà e compiti di frontiera restano indietro:** Sulla *fedeltà* (attenersi rigorosamente ai documenti sorgente recuperati senza derive o rifiuti superflui), Apertus 1.5 ha segnato **0,59 contro 0,83**. E rispetto ai modelli commerciali di frontiera su ingegneria del software complessa, ragionamento a lungo orizzonte o sintesi biomedica, un modello aperto 70B addestrato su corpora rigorosamente conformi all'opt-out resta indietro di una generazione ([Evoya AI](https://evoya.ai/en/apertus/)).
* **La penalità operativa nascosta:** Imporre cloud esclusivamente sovrani sacrifica anche i maturi ecosistemi globali per sviluppatori degli hyperscaler — centinaia di servizi IA gestiti, reti edge a latenza ultra-bassa e chip personalizzati specializzati (come le TPU) che i cloud locali svizzeri non possono replicare da un giorno all'altro.

## Il verdetto strategico: sovranità selettiva, non autarchia digitale

Sia lo [studio Deloitte/AES](https://www.deloitte.com/ch/en/about/press-room/studie-zu-rechenzentren-zeigt-der-eigentliche-engpass-liegt-im-netz.html) del novembre 2026 sia il [progetto EuroStack](https://www.bertelsmann-stiftung.de/fileadmin/files/user_upload/EuroStack__2025_final__1_.pdf) giungono alla stessa conclusione pragmatica: **sovranità digitale non significa autarchia**. Costringere ricercatori farmaceutici, manifattura esportatrice o startup svizzere ad abbandonare i modelli globali di frontiera azzopperebbe esattamente i guadagni di produttività di cui la Svizzera ha bisogno per compensare il suo divario demografico di 148'000 lavoratori.

Al contrario, l'architettura svizzera praticabile è la **sovranità a livelli**: imporre IA sovrana interamente verificabile e ospitata in Svizzera (come Apertus su infrastruttura CSCS/Swisscom/Infomaniak) per *carichi critici statali, di difesa, giustizia, sanità e finanza regolamentata*, lasciando che il settore privato più ampio usi modelli globali sotto regole rigorose di portabilità, cifratura e clausole d'uscita. La sovranità è avere un paracadute funzionante — non rifiutarsi di volare.

## Verifica dei fatti e link rapidi

| Tema | Fonte primaria (link cliccabile) | Fatti chiave verificati |
| :---- | :---- | :---- |
| Supercomputer Alps & CSCS | [ETH Zurigo (set 2026)](https://ethz.ch/en/news-and-events/eth-news/news/2026/09/beyond-the-supercomputer.html) | Alps gira su NVIDIA Grace Hopper Superchips (10'752 GPU); ospita inferenza Apertus 1.5 per ricercatori da luglio 2026. |
| Specifiche & prestazioni Apertus 1.5 | [Apertus](https://apertus-ai.org/), [Evoya AI](https://evoya.ai/en/apertus/), [Benchmark Liip (ago 2026)](https://www.liip.ch/en/blog/apertus-1-5-first-impressions-from-using-switzerland-s-updated-ai-model) | 8B & 70B Apache 2.0; contesto 262k; test ZüriCityGPT: 96% vs 100% Match Rate, 0,59 vs 0,83 Fedeltà vs GPT-5.6 Luna. |
| Data center svizzeri & rete | [UFE (mag 2026)](https://www.admin.ch/de/newnsb/GV-_d7OgIlqjfQDGZqbkN), [Deloitte / AES (nov 2026)](https://www.deloitte.com/ch/en/about/press-room/studie-zu-rechenzentren-zeigt-der-eigentliche-engpass-liegt-im-netz.html) | 2,1 TWh (3,6%) nel 2024; 2,5–3,5 TWh entro il 2030, fino a 7,0 TWh (~10%) entro il 2050; l'86% delle aziende elettriche cita i tempi di rete come rischio top. |
| Quota cloud & CLOUD Act USA | [Synergy Research](https://www.srgresearch.com/articles/european-cloud-providers-local-market-share-now-holds-steady-at-15), [Arcmedia (ott 2026)](https://www.arcmedia.ch/en/blog/data-sovereignty-swiss-ecommerce) | Gli hyperscaler USA detengono ~70% del mercato cloud europeo vs ~15% per i fornitori europei; le regioni cloud USA locali restano sotto portata CLOUD Act. |
