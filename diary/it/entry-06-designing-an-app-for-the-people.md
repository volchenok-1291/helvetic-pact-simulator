---
slug: entry-06-designing-an-app-for-the-people
series: build-diary
date: 2026-12-19
lang: it
---

# Progettare un'app per il popolo

Oggi si trattava di trasformare quell'impulso in un piano concreto — e di assicurarsi che il design restasse fedele a una missione civica e non commerciale.

Per prima cosa mi sono assicurato che l'inquadramento fosse blindato. Il **Riequilibrio a cinque pilastri** e l'**Helvetic Pact 2.0** *non* sono leggi reali né proposte ufficiali; sono i miei scenari costruttivi «what-if» pensati per spezzare la politica dello struzzo e invitare al dibattito di democrazia diretta. Per guadagnare la fiducia degli scettici, abbiamo deciso di tracciare una linea netta tra i dati di riferimento federali svizzeri verificati (UFAS, UST, SECO, UFSP, Obsan, Suva) e le mie proposte di riforma — contrassegnando esplicitamente le riforme nell'app come **Scenari proposti dai cittadini (illustrativi)**.

Da lì, ogni scelta architetturale si è ridotta a una domanda: *come rendiamo questa davvero un'app per il popolo?*

* **Istantanea, senza attriti e a costo 0 CHF di gestione:** Invece di un server pesante che rallenta o costa denaro quando il traffico cresce, il simulatore eseguirà tutti i calcoli direttamente nel browser del visitatore. Quando qualcuno trascina un cursore, i grafici reagiscono all'istante. I visitatori possono condividere il loro esatto scenario personalizzato con un collega semplicemente copiando un link web — nessun account, nessun login, nessun paywall. Tutta l'infrastruttura sottostante di hosting e database gira su piani gratuiti, registrati sotto la mia e-mail personale affinché il progetto resti indipendente, e sono andato avanti e ho comprato helvetic-pact.ch su Infomaniak.
* **Costruita per la trasparenza e il riutilizzo:** Ogni cifra rimanda alla sua fonte svizzera ufficiale, e abbiamo aggiunto una **Mappa delle fonti e della genealogia dei dati** dedicata — un albero visivo interattivo così chiunque può risalire all'origine dei dati di base. Giornalisti e analisti potranno anche esportare dataset puliti direttamente dall'app, mentre un database gratuito sempre disponibile resta dietro le quinte pronto per analisi pubbliche più approfondite.
* **Davvero svizzera:** Invece di fermarmi a inglese, francese e tedesco, ho spinto per tutte e **cinque le lingue** — aggiungendo l'italiano e il **romancio** (*Rumantsch Grischun*, con una piccola nota che invita i parlanti nativi a suggerire miglioramenti di formulazione, proprio nello spirito della democrazia diretta).
* **Open source con trasparenza sull'account di lavoro:** Poiché sto costruendo l'app usando Google Antigravity sul mio account di lavoro, ho verificato quanto costerebbe in utilizzo IA così da poter essere completamente trasparente con il mio capo (0 CHF su una postazione a forfait, o grosso modo 5–25 CHF se fatturato a consumo). Mantenere lo strumento rigorosamente open source — libero per chiunque da ispezionare, copiare e usare — vestendolo con una carta grafica pulita Rosso Svizzero e Bianco ispirata a ICUBE SA e aggiungendo un piccolo link **«Powered by ICUBE SA»** nell'angolo (accanto a un link **«Informazioni sul co-creatore»** verso il mio LinkedIn, accreditando Gemini e Antigravity) lo rende un autentico vantaggio reciproco.
* **Zero programmazione richiesta da parte mia:** Dato che non uso Git né strumenti da sviluppatore, tengo il progetto in una semplice cartella locale (fuori da Google Drive affinché la sincronizzazione non rompa nulla) e lascio che Antigravity gestisca tutto il controllo di versione dietro le quinte.

A fine sessione avevo mal di testa, quindi prima di chiudere il portatile ho chiesto un esame di realtà onesto e senza filtri. Il riscontro è stato concreto e utile: trasformare una ricerca densa in una sandbox interattiva è la mossa giusta, lo **slittamento del perimetro (scope creep)** è il mio rischio maggiore (cinque schede e cinque lingue sono tante per una prima versione), e un simulatore non curerà magicamente la politica tribale — il suo vero potere è agire da *cavallo di Troia per conversazioni migliori*, permettendoti di passare il mouse a qualcuno e dire: *«Ok, adesso sistema tu il deficit del 2032.»* Abbiamo anche fissato una regola per evitare la deriva dell'IA su un progetto lungo: una chat nuova per ogni fase, ancorata a file scritti anziché alla memoria della chat.
