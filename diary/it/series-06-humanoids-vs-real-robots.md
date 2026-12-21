---
slug: series-06-humanoids-vs-real-robots
series: journalistic
date: 2026-12-15
lang: it
---
# Perché gli umanoidi cadranno a terra — Mentre i veri robot da cantiere già scalano

*LA TRANSIZIONE IA SVIZZERA — PARTE 6 DI 8 | ARCO 2: IL FRONTE FISICO*

**Gli operai che ridono dei video di umanoidi che inciampano stanno guardando le macchine sbagliate. Leggi rigorose sulle macchine dal 2027 e la fisica elementare del pendolo terranno in gabbia gli umanoidi bipedi — mentre robot da cantiere svizzeri ben piantati a terra stanno già comprimendo le squadre di lavoro.**

Con i posti vacanti nei mestieri qualificati saliti del 131% in un decennio, il volume delle costruzioni in crescita del 41% e uno studio Adecco/Università di Zurigo del 2026 che classifica appena il 2% delle professioni artigianali ad alto rischio immediato di automazione ([Licorn](https://licorn.ch/en/article/ai-jobs-switzerland-roles-at-risk-roles-in-demand/)), è facile per un escavatorista, un muratore o un tecnico guardare i video virali di robot bipedi che inciampano nei laboratori e liquidare del tutto la robotica.

Quell'autocompiacimento poggia su un errore di categoria. Per ragioni giuridiche e fisiche ferree raramente spiegate nelle demo tecnologiche, **gli umanoidi bipedi generalisti non gireranno liberi nelle officine o nei cantieri svizzeri tanto presto**. Eppure l'automazione fisica non ha bisogno di due gambe per riorganizzare il lavoro manuale. Robot da cantiere svizzeri e globali progettati ad hoc e staticamente stabili aggirano completamente il paradosso di sicurezza bipede e stanno già spostando i cantieri dall'esecuzione manuale individuale verso la supervisione multi-macchina.

## Il muro normativo in arrivo il 20 gennaio 2027

Il **20 gennaio 2027**, il **Regolamento UE sulle macchine (UE) 2023/1230** diventa obbligatoriamente applicabile in tutta l'Unione Europea senza periodo di grazia, sostituendo la Direttiva Macchine del 2006. Poiché circa il 50% delle esportazioni svizzere di macchinari va verso l'UE, la Svizzera mette in vigore una revisione totale equivalente della propria **Ordinanza sulle macchine (*Maschinenverordnung*, OMacch, RS 819.14)** sulla stessa scadenza in virtù dell'Accordo di mutuo riconoscimento UE–Svizzera, con la Suva nel ruolo di autorità svizzera di vigilanza del mercato ([SECO](https://www.seco.admin.ch/de/maschinen), [Douana.ch](https://douana.ch/eu-maschinenverordnung-eu-2023-1230-was-schweizer-maschinenexporteure-bis-januar-2027-wissen-muessen/)).

Per la robotica alimentata dall'IA, il Regolamento (UE) 2023/1230 e la OMacch allineata stabiliscono quattro vincoli giuridici rigorosi:

1. **Software come componente di sicurezza regolamentato:** Il software autonomo che svolge una funzione di sicurezza immesso indipendentemente sul mercato è ora giuridicamente classificato come componente di sicurezza ([CFSL](https://www.ekas.admin.ch/fileadmin/Dokumente/Tagungen/Arbeitstagung/2024/Referate/DE/AT13_Vock_d_2024_-_Maschinenverordnung_EU_20231230_Neue_Pflichten_fuer_Inverkehrbringer_von_Maschinen.pdf)).
2. **Valutazione obbligatoria di terze parti per l'IA auto-evolutiva:** Le macchine che incorporano apprendimento automatico con comportamento auto-evolutivo ricadono nell'Allegato I, Parte A ad alto rischio, richiedendo la valutazione della conformità da parte di un organismo notificato accreditato — come il SCESp 0008 della Suva o i 43 organismi notificati UE designati a dicembre 2026. In parallelo, gli obblighi dell'AI Act UE per i componenti di sicurezza IA nelle macchine si applicano entro il 2 agosto 2028 in base al Digital Omnibus del luglio 2026.
3. **Ridondanza hardware deterministica e cybersicurezza:** La legge sulla sicurezza vieta esplicitamente di affidarsi a reti neurali probabilistiche come unico strato protettivo contro pericoli ad alto rischio; circuiti di sicurezza hardware deterministici e protezioni di cybersicurezza sono obbligatori.
4. **Gli integratori di sistema assumono la responsabilità del fabbricante:** Qualsiasi ditta che modifichi sostanzialmente una macchina esistente — come montare un kit IA autonomo su un escavatore standard — diventa giuridicamente il «fabbricante» responsabile della valutazione completa dei rischi e della ricertificazione.

Allo stesso tempo, **ISO 10218-1:2025** e **ISO 10218-2:2025** hanno formalmente assorbito **ISO/TS 15066:2016**, mandando in pensione l'etichetta commerciale di «cobot» intrinsecamente sicuro ([Synapticon](https://www.synapticon.com/motion-control-academy/iso-25785-1-sicherheitsnorm-humanoide-laufroboter)). Fuori da una recinzione chiusa, un robot deve soddisfare **Speed and Separation Monitoring (SSM)** o **Power and Force Limiting (PFL)** convalidati su 29 limiti biomeccanici per area corporea: il contatto con **viso (65 N, 0,11 J)** o **cranio/fronte (130 N, 0,23 J)** è **vietato in assoluto**, mentre l'energia d'impatto transitoria al torace è limitata a **1,6 J** (280 N) e schiena/spalle a **2,5 J** (420 N).

## Il paradosso del pendolo inverso: perché il Safe Torque Off fallisce sugli umanoidi

Applicare queste regole a un umanoide bipede da 70 kg e 1,75 m espone una contraddizione ingegneristica fondamentale. Per decenni, il fondamento della sicurezza negli azionamenti industriali secondo la IEC 61800-5-2 è stato il **Safe Torque Off (STO)**: un circuito cablato a doppio canale (SIL 3 / PL e) che taglia istantaneamente la corrente generatrice di coppia ai motori. Su un braccio robotico imbullonato o su un AMR su ruote, tagliare la coppia ottiene un arresto sicuro di Categoria 0.

Un umanoide bipede, invece, è un **pendolo inverso** — staticamente instabile senza controllo attivo continuo dell'equilibrio. **Attivare il Safe Torque Off su un umanoide in piedi fa afflosciare i suoi giunti, scaraventando 70 chilogrammi di metallo, attuatori e batterie agli ioni di litio in modo imprevedibile al suolo.** Il classico arresto d'emergenza hardware *crea* il pericolo d'impatto che dovrebbe eliminare.

**Figura 6.1 — Robot fisso convenzionale rispetto a robot umanoide bipede sotto Safe Torque Off**

![Figura 6.1](../assets/en/fig-6-1.png)

La meccanica classica elementare quantifica perché la caduta di un umanoide senza freni frantuma le soglie di sicurezza collaborative. Modellando un umanoide rappresentativo (massa m = 70 kg, altezza H = 1,75 m, centro di massa h\_CoM = 0,95 m) come pendolo inverso rigido che si ribalta dalla verticale:

* **Energia potenziale di caduta completa:** `E_pot = m · g · h_CoM = 70 kg × 9,81 m/s² × 0,95 m = 652,4 J` (**408×** il limite toracico ISO di 1,6 J).
* **Ribaltamento parziale a 60° (colpendo un collega in piedi):** Converte metà di quell'energia potenziale in energia cinetica: `E_kin(60°) = m · g · h_CoM · (1 − cos 60°) = 326,2 J` (**204×** il limite toracico e **1'418×** la soglia cranica di 0,23 J).
* **Velocità d'impatto ad asta rigida:** Usando `ω = √(3g / 2H · (1 − cos 60°)) = 4,10 rad/s`, la testa del robot colpisce a **7,18 m/s (25,8 km/h)** e la sua spalla a **5,95 m/s (21,4 km/h)**.

**Figura 6.2 — Un umanoide da 70 kg che cade libera centinaia di volte più energia di quanta ne consentano i limiti di sicurezza collaborativa**

![Figura 6.2](../assets/en/fig-6-2.png)

Per colmare questo divario, i comitati stanno elaborando la norma **ISO 25785-1** per robot mobili dinamicamente stabili (stadio di bozza di lavoro, pubblicazione prevista fine 2027/inizio 2028). Soddisfare quelle regole impone compromessi pesanti: sostituire gli arresti di Categoria 0 con **accovacciamenti guidati di Categoria 1** o **mantenimenti di posa di Categoria 2**, giunti a doppio encoder, freni di stazionamento fail-safe **Safe Brake Control (SBC)**, rilevamento persone 3D certificato di sicurezza (poiché gli scanner laser 2D a pavimento non vedono un busto che cade), protocolli di fuga termica per batterie sostituibili a caldo e zone di caduta dinamiche «respiranti» (d\_fall). Fino ad allora, gli umanoidi resteranno dietro gabbie o dentro progetti pilota rigorosamente segregati.

## I veri robot da cantiere stanno già scalando

Ecco il punto cieco per i mestieri fisici: **l'automazione edile e industriale non sta aspettando la ISO 25785-1.** Escavatori cingolati, perforatrici su ruote, celle a portale per il legno e bracci montati su autocarro sono *staticamente stabili*. Quando un arresto d'emergenza taglia la pressione idraulica o la coppia dei motori, restano saldamente piantati a terra — rispettando la legge sulle macchine di oggi mentre la Svizzera siede all'epicentro globale della loro diffusione.

| Sistema commerciale | Origine / Sede | Fattore di forma & capacità centrale | Trazione sul campo & prestazioni dichiarate (2025–2026) | Impatto su mestieri & rapporti di squadra |
| :---- | :---- | :---- | :---- | :---- |
| [**Gravis Robotics (*Gravis Rack*)**](https://ethz.ch/en/news-and-events/eth-news/news/2026/08/200-million-for-autonomous-excavators.html) | **Svizzera** (spin-off ETH Zurigo) | Kit retrofit IA/sensori che trasforma escavatori standard in mezzi copilotati, remoti o autonomi | Raccolti **200M $ Serie A** (ago 2026, valutazione 1 mia. $); attivo in **7 paesi** con **Holcim**, **Kibag (CH)**, **Taylor Woodrow** e **Flannery**; il fornitore dichiara fino a **+30% produttività** | Obiettivo dichiarato a lungo termine: **un solo operatore che sorveglia più escavatori largamente autonomi** simultaneamente |
| [**Hilti Jaibot**](https://www.hilti.ch/content/landing-page/local/jaibot-semi-automated-drilling-robot) | **Liechtenstein / Svizzera** | Robot cingolato semi-autonomo connesso al BIM per foratura a soffitto | Dispiegato commercialmente per foratura ancoraggi impiantistici/interni direttamente da modelli BIM AutoCAD/Revit; guide di settore stimano foratura **2x più rapida** | Sposta il valore dalla foratura manuale a soffitto alla configurazione BIM-cantiere e calibrazione stazione totale |
| **ETH NCCR Digital Fabrication / Erne AG Holzbau** | **Svizzera** (ETH / Dübendorf) | Celle sospese multi-robot per prefabbricazione in legno | Prefabbricato 487 travi uniche in legno per DFAB HOUSE al NEST Dübendorf; elimina piastre di rinforzo in acciaio | Sposta la carpenteria complessa dal taglio in cantiere alla prefabbricazione automatizzata in fabbrica + bullonatura manuale |
| **Built Robotics (*RPD 35*)** | **Stati Uniti** (diffusione globale) | Battipalo autonomo Caterpillar 335 da 35 tonnellate con sistema di sicurezza a 8 livelli & Starlink | Dispiegato su parco solare australiano da ~250 MW (2025); l'azienda dichiara fondazioni realizzate **fino a 5x più veloci** con squadra di 2 persone; patto formativo con **sindacato IUOE** | Sostituisce squadre manuali gravose di infissione pali con piccole squadre di «operatori di attrezzature robotiche» |
| **FBR Hadrian X** | **Australia** | Braccio telescopico su autocarro da 32 m con Dynamic Stabilisation Technology | Fino a 360 blocchi/ora di progetto (200+ blocchi/ora in cantiere con blocchi 5x); **squadra di 2 persone** (operatore + sollevatore telescopico) | Comprime l'erezione dei muri portanti da settimane a giorni su costruzioni standardizzate |
| **SAM100 & ABB Rebar Tying** | **US / CH-SE (ABB)** | Posatore semi-automatizzato per muratura & robot automatizzati per legatura/piegatura ferri d'armatura | Guide di settore quotano SAM100 a ~500k $ accanto a finitori umani, e stimano legatura robotica ferri 2–3x più veloce eliminando piegamenti ripetitivi | Aumenta i finitori qualificati riducendo al contempo le ore di lavoro manuale ripetitivo |

Per mantenere realistiche le aspettative, la robotica sul campo resta ancora indietro rispetto all'abilità umana nei casi limite non strutturati: una valutazione tecnica ETH/Gravis del 2025 sullo scavo autonomo di massi ha registrato un **tasso di successo del 70% contro l'83% degli operatori umani**, scendendo al **50% contro l'80%** per piccole rocce incastrate in terreno duro. Ristrutturazioni urbane strette e riparazioni disordinate dipendono ancora dall'improvvisazione umana.

**Figura 6.3 — Compressione del rapporto di squadra in cantiere: robotica staticamente stabile già in scala oggi**

![Figura 6.3](../assets/en/fig-6-3.png)

Eppure la direzione commerciale è inequivocabile. Una guida di mercato di settore stima 1'900 robot da cantiere dispiegati nel mondo (+33% su base annua) in un mercato da 5,2 miliardi di dollari, mentre il *jobs.ch KI Report 2026* ha misurato un balzo del **+186% degli annunci legati all'IA in edilizia, architettura e ingegneria in Svizzera**. Basti considerare la stessa presentazione commerciale di Hilti per il Jaibot: «non richiede alcuna conoscenza specialistica all'operatore» pur eseguendo piani di foratura BIM con precisione millimetrica. Quando movimento terra di routine, foratura a soffitto e legatura ferri si spostano su ferro semi-autonomo, le imprese non elimineranno i mestieri qualificati — **comprimeranno i rapporti di squadra** (un capocantiere digitalmente esperto che supervisiona tre macchine anziché tre operatori singoli) e concentreranno la crescita salariale sui lavoratori che padroneggiano flussi BIM, calibrazione dei sensori e supervisione di flotte robotiche.

## Verifica dei fatti e link rapidi

| Tema | Fonte primaria (link cliccabile) | Fatti chiave verificati |
| :---- | :---- | :---- |
| **Legge sulle macchine 20 gen 2027** | [SECO OMacch](https://www.seco.admin.ch/de/maschinen), [Douana.ch UE 2023/1230](https://douana.ch/eu-maschinenverordnung-eu-2023-1230-was-schweizer-maschinenexporteure-bis-januar-2027-wissen-muessen/), [CFSL PDF](https://www.ekas.admin.ch/fileadmin/Dokumente/Tagungen/Arbeitstagung/2024/Referate/DE/AT13_Vock_d_2024_-_Maschinenverordnung_EU_20231230_Neue_Pflichten_fuer_Inverkehrbringer_von_Maschinen.pdf) | Obbligatoria dal 20 gen 2027; verifiche organismo notificato di terze parti per IA auto-evolutiva; chi fa retrofit assume responsabilità OEM. |
| **Sicurezza umanoidi & ISO 25785-1** | [Synapticon ISO 25785-1](https://www.synapticon.com/motion-control-academy/iso-25785-1-sicherheitsnorm-humanoide-laufroboter) | STO causa caduta completa 652,4 J (408x limite torace) / ribaltamento 60° 326,2 J (1'418x limite cranio); obiettivo ISO 25785-1 fine 2027/inizio 2028. |
| **Robotica da cantiere svizzera & globale** | [ETH/Gravis Robotics (200M $)](https://ethz.ch/en/news-and-events/eth-news/news/2026/08/200-million-for-autonomous-excavators.html), [Hilti Jaibot](https://www.hilti.ch/content/landing-page/local/jaibot-semi-automated-drilling-robot), [jobs.ch KI Report](https://www.jobs.ch/de/job-coach/ki-report-2026/) | Gravis attivo in 7 paesi (Holcim, Kibag); Jaibot 2x foratura a soffitto; +186% annunci IA in edilizia/ingegneria svizzera. |

**In precedenza nella Parte 5:** *L'IA che salva le schiene, non solo i bilanci.* **Prossimamente nella Parte 7:** *Il vero premio — Trasformare l'IA in tempo, cura e ricchezza condivisa.*
