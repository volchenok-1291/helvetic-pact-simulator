---
slug: entry-07-sovereignty-and-launch
series: build-diary
date: 2026-12-20
lang: it
---

# Sovranità, verifiche di buon senso e lancio dell'Helvetic Pact Simulator

## Sovranità, verifiche di buon senso e avvio della costruzione

Ripreso a mente fresca oggi per finire di configurare gli account gratuiti e avviare la costruzione vera e propria in Google Antigravity.

Prima di iniziare, mi sono fermato su una questione di principio: poiché la sovranità digitale svizzera fa parte di tutta questa conversazione, non dovrei costruire il simulatore con **Apertus 1.5** (il modello IA aperto svizzero) invece di uno strumento statunitense come Antigravity o Claude? Guardandola sul piano pratico, la risposta era no — Apertus non è ancora in grado di costruire e testare visivamente in autonomia una complessa app web multipagina. Ancora più importante, usare uno strumento USA per costruire un simulatore 100% open source che esegue **zero IA una volta online** — solo matematica trasparente e verificabile che può essere spostata su un host svizzero in qualsiasi momento — dimostra proprio il punto della *sovranità selettiva, non dell'autarchia digitale*. Sono rimasto con Antigravity perché può aprire l'app in un browser reale e verificare visivamente i grafici da solo.

Ho anche deciso di *non* dare ad Antigravity accesso all'intera bozza grezza della mia serie su Google Drive. Dargli in pasto decine di migliaia di parole narrative rischiava solo di far resuscitare vecchi numeri del 2026, gonfiare lo schermo di testo e bruciare token extra. Invece abbiamo estratto solo i link alle fonti ufficiali verificate in un file di riferimento pulito (`verified-sources.md`) affinché il simulatore resti visivo, snello e rigorosamente basato sulle fonti.

Prima di incollare i nostri due prompt di configurazione in Antigravity, li abbiamo revisionati e abbiamo scovato alcuni errori subdoli — regole mancanti per italiano/romancio, un segnaposto LinkedIn non compilato, una discrepanza tra 4 e 5 schede e formattazione rotta proveniente da Google Docs che avrebbe portato Antigravity a ignorare silenziosamente le nostre regole di accuratezza dei dati.

Una volta lanciata la fase di pianificazione, Antigravity è tornato con quattro domande di progettazione mirate, e abbiamo fissato le scelte che mantengono il simulatore sia credibile sia facile da usare:

* **Matematica affidabile, rilevanza personale:** Mantenere i grandi grafici nazionali dei flussi finanziari rigorosamente ancorati ai totali federali svizzeri verificati (così ogni franco quadra in modo pulito), eseguendo al contempo veri calcoli individuali passo dopo passo per i calcolatori personali delle pensioni e delle cure infermieristiche.
* **Leve politiche intuitive:** Permettere ai visitatori di attivare e disattivare le leggi, spostare gli anni di avvio e regolare aliquote chiare (come punti IVA o % di esecuzione delle riforme) senza seppellirli in complessi popup di modifica fiscale.
* **Prima i grafici, zero ingombro:** Mettere il diagramma principale svizzero dei flussi finanziari a tutta larghezza proprio in cima allo schermo affinché le etichette tedesche e francesi non vengano mai schiacciate, con i cursori principali direttamente sotto.
* **Pronto per gli utenti avanzati senza rallentare i cittadini:** Tenere gli strumenti pesanti di esportazione dati nascosti finché qualcuno non ci clicca davvero, così il sito principale resta veloce per i visitatori comuni pur offrendo a giornalisti e ricercatori accesso diretto al database.

Antigravity ha ora redatto il suo piano di costruzione completo. Chiudo qui questo capitolo e apro una nuova chat per esaminare il piano e avviare la costruzione.

## Lancio dell'Helvetic Pact Simulator

Portato l'Helvetic Pact Simulator da un piano di implementazione fino a un'applicazione web open source dal vivo e verificata su [https://helvetic-pact.ch](https://helvetic-pact.ch).

* **Architettura e costruzione:** Esaminato il piano di implementazione di Antigravity e fissati cinque binari di sicurezza chiave (sincronizzazione a fonte unica Scheda 1 ↔ Scheda 4, limitazione non negativa del Sankey, SQL Neon idempotente, etichettatura chiara del deficit e DuckDB-WASM sicuro per Cloudflare). Costruite tutte e quattro le pietre miliari: il motore di simulazione TypeScript ibrido, cinque tabelle di ancoraggio Sankey riconciliate 2025–2035, localizzazione in 5 lingue (EN, FR, DE, IT, RM) e 45 fonti verificate.
* **Rifinitura UI e grafici:** Eseguiti due passaggi di revisione visiva per stringere il layout desktop affinché il Sankey a 3 colonne stia pulito sopra la piega a 1280×800, sistemato il ponte a cascata della Scheda 4 affinché le ondate politiche avanzino cumulativamente da -25,1 a 0,0 mia. CHF, ed eliminato il taglio delle etichette sul Sankey e sulla Mappa mentale delle fonti della Scheda 5.
* **Deployment e dominio:** Caricato il repository pubblico su GitHub (codice MIT / dati CC BY 4.0), distribuito su Cloudflare Pages e collegato il nuovo dominio helvetic-pact.ch da Infomaniak disattivando DNSSEC e puntando i nameserver su Cloudflare per HTTPS automatico.
* **Database e sicurezza:** Configurato un database PostgreSQL Neon (eu-central-1), sincronizzati schema, seed e viste BI (`v_bi_annual_flows`, `v_bi_kpis`) per futuri collegamenti a strumenti BI, ed eseguito un audit della cronologia Git confermando zero password, file `.env` o dati personali esposti.
* **Protocollo QA completo e superamento al 100%:** Costruita una skill Antigravity riutilizzabile `full-qa-audit` per sottoporre il simulatore a stress test di credibilità pubblica. Il primo giro ha intercettato quattro problemi reali — un difetto di formattazione valuta -0, un link fonte HSLU rotto (404), tag di condivisione Open Graph mancanti e stringhe inglesi hardcoded nei grafici e nella Scheda 4. Risolti tutti e quattro, rieseguito l'audit completo in 6 fasi fino a **100% PASS** (20/20 test Vitest, 45/45 link attivi, 0 errori console, 0 overflow su desktop/mobile), pubblicata la build finale dal vivo e aggiornato il link HSLU in Neon.
