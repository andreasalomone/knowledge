const { Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
        Header, Footer, AlignmentType, LevelFormat, HeadingLevel, BorderStyle,
        WidthType, ShadingType, VerticalAlign, PageNumber, PageBreak } = require('docx');
const fs = require('fs');

// ── Design tokens ─────────────────────────────────────────────────────────────
const C = {
  green:      "006837",
  greenDark:  "004d27",
  greenMid:   "2d7a52",
  greenLight: "e8f5ee",
  white:      "FFFFFF",
  black:      "1a1a1a",
  gray:       "555555",
  grayLight:  "888888",
  red:        "c0392b",
};

const SZ = { h1: 40, h2: 30, h3: 26, body: 22, small: 18, tblHdr: 20, tblCell: 20 };
const FONT = "Arial";
const W = 9360;

// ── Table helpers ─────────────────────────────────────────────────────────────
const brd = (clr = "CCCCCC") => ({ style: BorderStyle.SINGLE, size: 1, color: clr });
const cb  = (clr = "DDDDDD") => ({ top: brd(clr), bottom: brd(clr), left: brd(clr), right: brd(clr) });

function cell(text, width, { hdr = false, alt = false, bold: isBold = false, align = AlignmentType.LEFT } = {}) {
  const bg = hdr ? C.green : alt ? C.greenLight : undefined;
  const textColor = hdr ? C.white : C.black;
  return new TableCell({
    borders: cb(hdr ? C.green : "DDDDDD"),
    shading: bg ? { fill: bg, type: ShadingType.CLEAR } : undefined,
    verticalAlign: VerticalAlign.CENTER,
    width: { size: width, type: WidthType.DXA },
    children: [new Paragraph({
      alignment: align,
      spacing: { before: 80, after: 80 },
      children: [new TextRun({ text: String(text), bold: hdr || isBold, size: SZ.tblCell, color: textColor, font: FONT })]
    })]
  });
}

function tbl(headers, rows, widths) {
  return new Table({
    columnWidths: widths,
    margins: { top: 80, bottom: 80, left: 140, right: 140 },
    rows: [
      new TableRow({ tableHeader: true, children: headers.map((h, i) => cell(h, widths[i], { hdr: true })) }),
      ...rows.map((r, ri) => new TableRow({
        children: r.map((c, i) => cell(c, widths[i], { alt: ri % 2 === 1 }))
      }))
    ]
  });
}

// ── Paragraph helpers ─────────────────────────────────────────────────────────
function h1(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_1,
    spacing: { before: 480, after: 160 },
    children: [new TextRun({ text, font: FONT, size: SZ.h1, bold: true, color: C.greenDark })]
  });
}
function h2(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 320, after: 120 },
    children: [new TextRun({ text, font: FONT, size: SZ.h2, bold: true, color: C.greenMid })]
  });
}
function h3(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_3,
    spacing: { before: 200, after: 80 },
    children: [new TextRun({ text, font: FONT, size: SZ.h3, bold: true, color: C.gray })]
  });
}

const p = (text, { before = 80, after = 100 } = {}) =>
  new Paragraph({ spacing: { before, after }, children: [new TextRun({ text, font: FONT, size: SZ.body, color: C.black })] });

const mixed = (segments, { before = 80, after = 100 } = {}) =>
  new Paragraph({
    spacing: { before, after },
    children: segments.map(([t, bold]) => new TextRun({ text: t, font: FONT, size: SZ.body, bold: !!bold, color: C.black }))
  });

const em  = () => new Paragraph({ children: [new TextRun({ text: "", size: SZ.body })] });
const PB  = () => new Paragraph({ pageBreakBefore: true, spacing: { before: 0, after: 0 }, children: [new TextRun({ text: "" })] });

const quote = (text) => new Paragraph({
  indent: { left: 800 },
  spacing: { before: 200, after: 200 },
  border: { left: { style: BorderStyle.SINGLE, size: 12, color: C.green } },
  children: [new TextRun({ text, font: FONT, size: SZ.body, italics: true, color: C.gray })]
});

const bl = (text, ref = "bullets") =>
  new Paragraph({
    numbering: { reference: ref, level: 0 },
    spacing: { before: 40, after: 40 },
    children: [new TextRun({ text, font: FONT, size: SZ.body, color: C.black })]
  });

const nm = (text, ref) =>
  new Paragraph({
    numbering: { reference: ref, level: 0 },
    spacing: { before: 60, after: 60 },
    children: [new TextRun({ text, font: FONT, size: SZ.body, color: C.black })]
  });

const label = (text) => new Paragraph({
  spacing: { before: 160, after: 60 },
  shading: { type: ShadingType.CLEAR, fill: C.green },
  children: [new TextRun({ text: "  " + text + "  ", font: FONT, size: SZ.body, bold: true, color: C.white })]
});

// ── Numbering ─────────────────────────────────────────────────────────────────
const mkBullet = ref => ({ reference: ref, levels: [{ level: 0, format: LevelFormat.BULLET, text: "\u2022", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 640, hanging: 320 } } } }] });
const mkNum    = ref => ({ reference: ref, levels: [{ level: 0, format: LevelFormat.DECIMAL, text: "%1.", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 640, hanging: 320 } } } }] });

const numbering = {
  config: [
    mkBullet("bullets"),
    mkNum("nm1"), mkNum("nm2"), mkNum("nm3"), mkNum("nm4"),
  ]
};

// ──────────────────────────────────────────────────────────────────────────────
// COVER
// ──────────────────────────────────────────────────────────────────────────────
const cover = [
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 2200, after: 200 },
    children: [new TextRun({ text: "LOCAL", font: FONT, size: 112, bold: true, color: C.greenDark })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 120 },
    children: [new TextRun({ text: "L'economia del tuo paese, nelle tue mani", font: FONT, size: 32, italics: true, color: C.gray })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 200, after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 2, color: "CCCCCC" } },
    children: [new TextRun({ text: "", font: FONT, size: 4 })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 160, after: 80 },
    children: [new TextRun({ text: "BUSINESS PLAN", font: FONT, size: 48, bold: true, color: C.black })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 200 },
    children: [new TextRun({ text: "Versione 1.0  ·  Aprile 2026", font: FONT, size: 22, color: C.gray })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 80 },
    children: [new TextRun({ text: "DOCUMENTO CONFIDENZIALE", font: FONT, size: 20, bold: true, color: C.red })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0 },
    children: [new TextRun({ text: "Non riprodurre senza autorizzazione scritta.", font: FONT, size: 18, color: C.grayLight })] }),
];

// ──────────────────────────────────────────────────────────────────────────────
// STATIC TABLE OF CONTENTS  (no field codes — no Word errors)
// ──────────────────────────────────────────────────────────────────────────────
function tocEntry(num, title, isSection = true) {
  return new Paragraph({
    spacing: { before: isSection ? 120 : 60, after: isSection ? 40 : 20 },
    children: [
      new TextRun({ text: num + "  ", font: FONT, size: isSection ? 22 : 20, bold: isSection, color: isSection ? C.greenDark : C.greenMid }),
      new TextRun({ text: title, font: FONT, size: isSection ? 22 : 20, bold: isSection, color: isSection ? C.black : C.gray }),
    ]
  });
}

const tocSection = [
  PB(),
  new Paragraph({ spacing: { before: 0, after: 200 },
    children: [new TextRun({ text: "Indice", font: FONT, size: SZ.h1, bold: true, color: C.greenDark })] }),
  new Paragraph({ spacing: { before: 0, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" } },
    children: [new TextRun({ text: "", size: 4 })] }),
  em(),
  tocEntry("1.", "Executive Summary"),
  tocEntry("2.", "Il Problema e il Mercato"),
  tocEntry("3.", "La Soluzione — Il Prodotto"),
  tocEntry("4.", "Trazione e Validazione"),
  tocEntry("5.", "Modello di Business"),
  tocEntry("6.", "Analisi Competitiva"),
  tocEntry("7.", "Strategia di Crescita"),
  tocEntry("8.", "Roadmap di Prodotto"),
  tocEntry("9.", "Proiezioni Finanziarie"),
  tocEntry("10.", "Il Team"),
  tocEntry("11.", "Analisi dei Rischi"),
  tocEntry("12.", "L'Ask — Uso dei Fondi"),
  em(),
  new Paragraph({ spacing: { before: 0, after: 80 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" } },
    children: [new TextRun({ text: "", size: 4 })] }),
  em(),
  tocEntry("App. A", "Lean Canvas",                          false),
  tocEntry("App. B", "Tabelle Finanziarie Dettagliate",      false),
  tocEntry("App. C", "OKR e Hiring Plan Anno 1–2",           false),
  tocEntry("App. D", "Scheda Sintesi per Bandi e Acceleratori", false),
];

// ──────────────────────────────────────────────────────────────────────────────
// 1. EXECUTIVE SUMMARY
// ──────────────────────────────────────────────────────────────────────────────
const sec1 = [
  PB(), h1("1. Executive Summary"),
  p("Local è una piattaforma software di food delivery e commercio locale progettata per i comuni italiani di piccole e medie dimensioni (5.000–100.000 abitanti). Dove i grandi aggregatori — JustEat, Glovo, Deliveroo — non possono operare in modo economicamente sostenibile, Local offre ai ristoranti un canale digitale a 5% di commissione (contro il 30%+ della concorrenza), ai consumatori un'app per ordinare cibo, e agli Ambassador locali un modo per guadagnare reddito passivo portando nuovi esercenti."),
  em(),
  mixed([["Il modello è ", false], ["zero-rider", true], [": nessuna flotta di fattorini proprietari. I ristoranti consegnano con il proprio personale esistente. Questo abbatte l'80–85% dei costi operativi tipici del settore e rende il business profittevole già a ", false], ["50 ordini/mese per esercente", true], [".", false]]),
  em(),
  h2("Trazione — Poke Musse, Recco (GE)"),
  bl("Ordini giornalieri: da 0,5 a 4,5 — crescita +900% in 3 mesi"),
  bl("Revenue giornaliera ristorante: da €27 a €150 (+456%)"),
  bl("Utenti unici: 69, di cui 44,9% già fedeli (≥2 ordini)"),
  bl("CAC utenti e merchant: €0"),
  em(),
  h2("Il Mercato"),
  tbl(
    ["Layer", "Mercato", "Valore"],
    [
      ["TAM", "Food delivery italiano totale",  "€2,5 miliardi"],
      ["SAM", "Comuni minori, modello zero-rider", "€800 milioni"],
      ["SOM", "Target Local a 5 anni (15% SAM)", "€120 milioni"],
    ],
    [1200, 5160, 3000]
  ),
  em(),
  h2("L'Ask"),
  tbl(
    ["Parametro", "Valore"],
    [
      ["Round",                 "Seed"],
      ["Importo richiesto",     "€500.000"],
      ["Valutazione pre-money", "€4.000.000"],
      ["Strumento",             "SAFE · cap €4M · discount 20% su Series A"],
      ["Runway",                "18–24 mesi"],
      ["Target Series A",       "5 comuni × 10 esercenti × 200 ordini/mese = €250.000/mese GMV"],
    ],
    [3500, 5860]
  ),
];

// ──────────────────────────────────────────────────────────────────────────────
// 2. PROBLEMA E MERCATO
// ──────────────────────────────────────────────────────────────────────────────
const sec2 = [
  PB(), h1("2. Il Problema e il Mercato"),
  h2("2.1 Due Mercati Ignorati"),
  mixed([["Dal lato merchant.", true], [" Un ristoratore in un comune da 12.000 abitanti ha due opzioni: WhatsApp (gratuito ma caotico, nessun dato, nessun pagamento digitale) oppure JustEat/Glovo (commissioni 18–35% su margini netti del 10–15% = lavorare in perdita). Non esiste un'alternativa di mercato che sia al tempo stesso digitale e sostenibile.", false]]),
  em(),
  mixed([["Dal lato consumer.", true], [" Il 65% degli italiani vive in comuni con meno di 50.000 abitanti. Questi residenti non hanno accesso alle app di delivery che funzionano nelle grandi città — ordinano ancora per telefono o WhatsApp: niente tracciamento, niente pagamenti integrati, niente fedeltà digitale.", false]]),
  em(),
  mixed([["La dimensione del problema.", true], [" Oltre 7,9 milioni di ordini ogni anno vengono gestiti via WhatsApp/telefono in Italia nei comuni minori — un'infrastruttura commerciale che non è mai stata digitalizzata.", false]]),
  em(),
  h2("2.2 Perché i Grandi Player Non Possono Servire Questi Mercati"),
  p("I modelli di Glovo, Deliveroo e JustEat sono costruiti su un assunto fondamentale: densità urbana. In un comune da 10.000 abitanti, questa densità non esiste e non esisterà mai. Il gap non è temporaneo: è strutturale."),
  em(),
  tbl(
    ["Player", "Commissione", "Modello", "Limite in Tier 3/4"],
    [
      ["Just Eat",  "18–35%",     "Marketplace + logistica",  "Richiede densità per logistics hubs"],
      ["Glovo",     "30%+",       "Multi-category urbano",    "Costo per ordine troppo alto a bassa densità"],
      ["Deliveroo", "30%+",       "Premium urbano",           "Ha abbandonato molte zone minori"],
      ["Alfonsino", "Comm. + fee","Piccoli/medi comuni",      "Usa rider → costo strutturale più alto"],
    ],
    [1600, 1400, 2700, 3660]
  ),
  em(),
  h2("2.3 Dimensionamento del Mercato"),
  p("Bottom-up: 5.000 comuni servibili × 15 ristoranti × 8 ordini/giorno × €25 AOV × 365 giorni = €547,5M di GMV potenziale → a commissione 5% = €27,3M di commissione annua solo nel verticale food."),
  em(),
  h2("2.4 Tailwind Regolatorio — EU Platform Work Directive (Dic. 2026)"),
  p("La Direttiva UE introduce la presunzione di rapporto di lavoro subordinato per i fattorini. I principali aggregatori dovranno riclassificare migliaia di rider — aumento dei costi operativi del 40–60%."),
  em(),
  mixed([["Local non è soggetta a questa normativa:", true], [" zero rider, zero esposizione normativa. È l'unica piattaforma italiana ad avere un vantaggio regolatorio strutturale nel momento esatto in cui il mercato si riorganizza.", false]]),
];

// ──────────────────────────────────────────────────────────────────────────────
// 3. LA SOLUZIONE
// ──────────────────────────────────────────────────────────────────────────────
const sec3 = [
  PB(), h1("3. La Soluzione — Il Prodotto"),
  h2("3.1 Il Modello Zero-Rider"),
  p("Local non è un'app di delivery nel senso tradizionale. È software puro: un marketplace digitale che connette consumatori e ristoranti locali senza intermediare la logistica. I ristoranti consegnano con il loro personale esistente — come già fanno con gli ordini telefonici, ma con interfaccia digitale, pagamenti integrati, tracciamento in tempo reale e fedeltà automatica."),
  mixed([["Abbatte l'85% del costo base rispetto a Deliveroo e consente commissioni al ", false], ["5%", true], [" rimanendo profittevoli.", false]]),
  em(),
  h2("3.2 Le Tre Esperienze in Un'Unica App"),
  em(),
  label("Consumer — lato domanda"),
  bl("UI conversazionale (\"In quanti siete?\") prima di mostrare il menù — non una griglia anonima"),
  bl("Autenticazione differita: sfoglia e costruisci il carrello senza login; registrazione solo al checkout"),
  bl("Wallet $LOCAL: guadagna e spendi crediti ad ogni ordine (100 $LOCAL = €1)"),
  bl("Feed ordini in tempo reale"),
  em(),
  label("Merchant — lato offerta"),
  bl("Onboarding AI in 5 minuti: incolla URL Instagram → Firecrawl scrapia → Gemini estrae il menù → live"),
  bl("Kanban ordini in tempo reale (7 stati: da «in attesa» a «in consegna»)"),
  bl("Dashboard ricavi aggiornata via WebSocket — nessun polling"),
  bl("Nessun hardware aggiuntivo richiesto"),
  em(),
  label("Ambassador — distribuzione B2B"),
  bl("Onboarda un ristorante → guadagna 1% dei ricavi Local su quel ristorante, per sempre"),
  bl("Acquisizione zero-CAC: la rete sociale del paese lavora per la piattaforma"),
  bl("Dashboard commissioni in tempo reale"),
  em(),
  h2("3.3 Stack Tecnologico"),
  tbl(
    ["Layer", "Tecnologia"],
    [
      ["Mobile",            "React Native + Expo (iOS/Android)"],
      ["Backend",           "Supabase / PostgreSQL"],
      ["Real-time",         "Supabase Realtime WebSockets"],
      ["Pagamenti",         "Stripe Connect"],
      ["AI Onboarding",     "Firecrawl + Gemini"],
      ["Sicurezza checkout","RPC server-side create_order_v2 — ricalcolo lato server, tolleranza ±€0,05, deduzione wallet atomica"],
    ],
    [2200, 7160]
  ),
  em(),
  h2("3.4 Il Sistema $LOCAL"),
  p("$LOCAL è la valuta in-app (100 $LOCAL = €1). Non è un token finanziario nelle fasi 0–2: è un meccanismo di fedeltà e referral gestito lato applicazione, con piena compliance come closed-loop loyalty instrument."),
  em(),
  tbl(
    ["Evento", "Tasso", "Quando"],
    [
      ["Referral L1 (consumer invita amico)",    "0,6% del GMV dell'amico", "Su ogni ordine futuro, per sempre"],
      ["Referral L2 (amico invita il suo amico)", "0,3% del GMV",          "Su ogni ordine futuro, per sempre"],
      ["Ambassador B2B (onboarda merchant)",     "1% della revenue Local", "Su ogni ordine del merchant, per sempre"],
    ],
    [3200, 3200, 2960]
  ),
];

// ──────────────────────────────────────────────────────────────────────────────
// 4. TRAZIONE
// ──────────────────────────────────────────────────────────────────────────────
const sec4 = [
  PB(), h1("4. Trazione e Validazione"),
  h2("4.1 Pilot: Poke Musse — Recco (GE)"),
  p("Il primo merchant attivo sulla piattaforma è Poke Musse, un locale di poke a Recco (GE) — comune ligure di ~10.000 abitanti, 3 mesi in produzione. Recco è rappresentativo del mercato target: piccolo comune, presenza pregressa su JustEat, clientela locale fedele."),
  em(),
  tbl(
    ["Metrica", "Lancio", "Mese 3", "Variazione"],
    [
      ["Ordini/giorno",                  "0,5", "4,5",  "+900%"],
      ["Revenue giornaliera ristorante", "€27", "€150", "+456%"],
    ],
    [3600, 1920, 1920, 1920]
  ),
  em(),
  tbl(
    ["KPI Cumulativo — 3 mesi", "Valore"],
    [
      ["GMV totale",                "~€3.160"],
      ["Revenue per il ristorante", "€2.620"],
      ["Revenue per Local",         "€540"],
      ["Ordini completati",         "120"],
      ["AOV (scontrino medio)",     "€22"],
      ["Utenti unici",              "69"],
      ["Utenti fedeli (≥2 ordini)", "31 — 44,9%"],
      ["LTV medio utente",          "€43"],
      ["CAC utenti e merchant",     "€0"],
    ],
    [4680, 4680]
  ),
  em(),
  h2("4.2 Cosa Dimostra il Pilot"),
  bl("Modello zero-CAC funziona: il ristorante ha portato la propria base clienti. Nessuna spesa pubblicitaria."),
  bl("Churn basso: retention 44,9% a 3 mesi = quasi il doppio della media di settore (20–30%)."),
  bl("Passaggio da WhatsApp/JustEat reale, non teorico: utenti migrati volontariamente su una nuova piattaforma."),
  bl("Crescita non appiattita: traiettoria 0,5 → 4,5 ordini/giorno in 90 giorni — early-stage growth, non saturazione."),
  em(),
  quote("\"A Recco — 10.000 abitanti, Liguria — un locale poke ha lasciato JustEat e scelto Local tre mesi fa. I loro ricavi giornalieri sono passati da €27 a €150. Gli ordini da 0,5 a 4,5 al giorno. 69 utenti, il 45% già fedeli. Zero euro spesi in acquisizione. Non abbiamo fatto pubblicità. Il ristorante ha portato i suoi clienti, e l'app li ha tenuti.\""),
];

// ──────────────────────────────────────────────────────────────────────────────
// 5. MODELLO DI BUSINESS
// ──────────────────────────────────────────────────────────────────────────────
const sec5 = [
  PB(), h1("5. Modello di Business"),
  h2("5.1 Revenue Streams per Fase"),
  tbl(
    ["Stream", "Tasso", "Fase"],
    [
      ["Commissione merchant food",    "5% del GMV",          "Fase 0 — Live"],
      ["Service fee consumer",         "€0,67/ordine",        "Fase 0 — Live"],
      ["Commissione servizi",          "10%",                 "Fase 2"],
      ["Commissione retail",           "8%",                  "Fase 2"],
      ["Listing promossi",             "€5–50/settimana",     "Fase 2"],
      ["Abbonamento premium merchant", "€29/mese",            "Fase 2"],
      ["Annunci classificati",         "€0,49–1,99/annuncio", "Fase 3"],
      ["Fee on-chain $LOCAL",          "variabile",           "Fase 3+"],
    ],
    [4000, 2500, 2860]
  ),
  em(),
  h2("5.2 Unit Economics V4 — Per Ordine a €25 AOV"),
  tbl(
    ["Voce", "Importo", "% GMV"],
    [
      ["Ricavo lordo ristorante",              "€23,75",   "95%"],
      ["Commissione piattaforma (5%)",         "€1,25",    "5%"],
      ["Service fee consumer",                 "+€0,67",   "flat"],
      ["Pool comunità (1,5% GMV)",             "(€0,375)", "outflow"],
      ["Revenue netta piattaforma per ordine", "≈€1,545",  "~6,2%"],
      ["Gross margin",                         "~75%",     "—"],
    ],
    [5000, 2180, 2180]
  ),
  em(),
  h2("5.3 Break-Even Analysis"),
  tbl(
    ["Ordini/mese", "GMV", "Revenue Netta", "EBITDA", "Margine"],
    [
      ["50",    "€1.250",   "€77",    "~€0",    "0%"],
      ["100",   "€2.500",   "€155",   "€60",    "39%"],
      ["500",   "€12.500",  "€773",   "€522",   "68%"],
      ["1.000", "€25.000",  "€1.545", "€1.170", "76%"],
      ["5.000", "€125.000", "€7.725", "€6.234", "81%"],
    ],
    [1872, 1872, 1872, 1872, 1872]
  ),
  em(),
  mixed([["Break-even piattaforma: ", false], ["~1.300 ordini/mese cumulativi", true], [" attraverso tutti gli esercenti (~43/giorno).", false]]),
  em(),
  h2("5.4 Struttura dei Costi Fissi (Fase 0–1)"),
  tbl(
    ["Voce", "Costo/mese"],
    [
      ["Infrastruttura cloud (Supabase, Stripe, tools)", "~€500"],
      ["Stipendio fondatore",                            "~€2.000"],
      ["Legale, contabilità, varie",                     "~€500"],
      ["Totale",                                         "~€3.000/mese"],
    ],
    [6500, 2860]
  ),
];

// ──────────────────────────────────────────────────────────────────────────────
// 6. ANALISI COMPETITIVA
// ──────────────────────────────────────────────────────────────────────────────
const sec6 = [
  PB(), h1("6. Analisi Competitiva"),
  h2("6.1 Panorama Competitivo Diretto"),
  tbl(
    ["Competitor", "Quota IT", "Commissione", "Modello", "Debolezza Tier 3/4"],
    [
      ["Just Eat",  "31,7%", "18–35%",      "Marketplace + logistica", "Richiede logistics hubs"],
      ["Glovo",     "29,7%", "30%+",        "Multi-category urbano",   "Costo per ordine troppo alto"],
      ["Deliveroo", "21,8%", "30%+",        "Premium urbano",          "Ha abbandonato zone minori"],
      ["Alfonsino", "<2%",   "Comm. + fee", "Comuni medi",             "Usa rider — costo più alto"],
      ["Foodracers","<2%",   "Commission",  "Capoluoghi",              "Logistica-heavy"],
      ["Deliverart","SaaS",  "Fisso mensile","PMI self-delivery",      "No marketplace, no viral loop"],
    ],
    [1400, 1000, 1400, 2600, 3160]
  ),
  em(),
  mixed([["Il vero competitor principale è ", false], ["WhatsApp/telefono", true], [". Gratuito, abitudinario, zero barriera per il merchant. Il pilot Poke Musse dimostra che il passaggio avviene.", false]]),
  em(),
  h2("6.2 Porter's Five Forces"),
  tbl(
    ["Forza", "Rating", "Analisi"],
    [
      ["Potere contrattuale supplier (merchant)", "Basso — 3/10",     "Margini stretti, poche alternative digitali nei comuni minori"],
      ["Potere contrattuale buyer (consumer)",    "Alto — 7/10",      "Switching cost bassi, alta sensibilità al prezzo"],
      ["Rivalità competitiva",                    "Medio-basso — 4/10","Alta nelle grandi città; quasi nulla nel target geografico di Local"],
      ["Minaccia di sostituzione",                "Alta — 8/10",      "Cucinare in casa o chiamare direttamente rimane sostituto primario"],
      ["Minaccia di nuovi entranti",              "Media — 6/10",     "Crescente dopo direttiva EU; un competitor software-only potrebbe copiare il modello"],
    ],
    [3120, 1600, 4640]
  ),
  em(),
  h2("6.3 Vantaggi Competitivi e Moat"),
  em(),
  mixed([["Vantaggio 1 — Struttura dei costi incompatibile.", true], [" Se JustEat o Glovo volessero abbassare le commissioni al 5%, dovrebbero eliminare migliaia di rider. Economicamente infattibile.", false]]),
  em(),
  mixed([["Vantaggio 2 — Immunità normativa EU.", true], [" I grandi aggregatori affronteranno un incremento dei costi del 40–60% per la riclassificazione dei rider. Local: zero rider, zero esposizione.", false]]),
  em(),
  mixed([["Vantaggio 3 — Il moat $LOCAL.", true], [" Una volta che le catene referral di un comune sono mappate, ogni utente ha costruito un portafoglio di relazioni da cui riceve lo 0,6% degli ordini degli amici per sempre. Non replicabile con sconti una-tantum.", false]]),
  em(),
  mixed([["Vantaggio 4 — AI Onboarding in 5 minuti.", true], [" Da URL Instagram a merchant live in 5 minuti. Nessun competitor è paragonabile.", false]]),
];

// ──────────────────────────────────────────────────────────────────────────────
// 7. STRATEGIA DI CRESCITA
// ──────────────────────────────────────────────────────────────────────────────
const sec7 = [
  PB(), h1("7. Strategia di Crescita"),
  h2("7.1 Il Flywheel dei $LOCAL"),
  nm("COMMISSIONI BASSE (5% vs 30%) — Attrae esercenti alpha nelle Tier 3/4. Onboarding AI in 5 minuti = offerta infinita, zero costo commerciale.", "nm1"),
  nm("CRESCITA SUPPLY — Più esercenti → più varietà → più utenti consumer.", "nm1"),
  nm("EMISSIONE $LOCAL — Ogni transazione genera $LOCAL per referrer L1/L2. Gli utenti hanno skin in the game per ogni ordine locale.", "nm1"),
  nm("LOOP DOMANDA VIRALE — $LOCAL forza riacquisti (retention) e motiva referral aggressivi (acquisizione). Il loop accelera con ogni nuovo esercente.", "nm1"),
  em(),
  mixed([["Cap garantito:", true], [" il pool comunità (1,5% GMV) garantisce che la piattaforma non perda mai denaro sul flywheel.", false]]),
  em(),
  h2("7.2 Ambassador Program — Distribuzione B2B a CAC Zero"),
  p("Il canale di acquisizione merchant non è una forza vendita: sono i cittadini del paese stesso. Chi onboarda un ristorante guadagna 1% della revenue Local su quel ristorante, per sempre."),
  em(),
  tbl(
    ["Anno", "Scala", "Meccanismo"],
    [
      ["Anno 1", "5 comuni — 30 merchant",     "Fondatori + early Ambassador"],
      ["Anno 2", "25 comuni — 100 merchant",   "Ambassador di Anno 1 replicano in nuovi comuni"],
      ["Anno 3", "80 comuni — 400 merchant",   "Effetto rete: ogni comune attivato genera nuovi Ambassador"],
      ["Anno 5", "500 comuni — 5.000 merchant","La piattaforma scala senza costi fissi geografici aggiuntivi"],
    ],
    [1500, 3000, 4860]
  ),
  em(),
  h2("7.3 Referral Consumer — 0,6% L1 / 0,3% L2"),
  mixed([["L1:", true], [" chi ha introdotto l'utente guadagna lo 0,6% del GMV di ogni ordine, per sempre.", false]]),
  em(),
  mixed([["L2:", true], [" chi ha introdotto il referrer guadagna lo 0,3% del GMV, per sempre.", false]]),
  em(),
  p("Non è un cashback una-tantum. È partecipazione agli economics della piattaforma — ogni ordine di un amico vale denaro reale, oggi e domani."),
  em(),
  h2("7.4 Timeline di Adozione per Comune"),
  tbl(
    ["Soglia", "Stato", "Effetto"],
    [
      ["1 merchant",   "Test",          "Valore consumer limitato"],
      ["5–10 merchant","Early traction","Abbastanza varietà per abitudine settimanale"],
      ["20+ merchant", "Default app",   "Local diventa il punto di accesso al commercio locale"],
      ["50+ merchant", "Moat",          "Le catene referral rendono impossibile il churn della comunità"],
    ],
    [2000, 2000, 5360]
  ),
];

// ──────────────────────────────────────────────────────────────────────────────
// 8. ROADMAP
// ──────────────────────────────────────────────────────────────────────────────
const sec8 = [
  PB(), h1("8. Roadmap di Prodotto"),
  h2("8.1 Fasi di Sviluppo"),
  tbl(
    ["Fase", "Scope", "Status"],
    [
      ["Fase 0",  "Food delivery in comuni Tier 3/4",                              "Live"],
      ["Fase 1",  "Onboarding general merchant + $LOCAL come sistema in-app",      "In pianificazione"],
      ["Fase 2",  "Sistema prenotazione/appuntamenti per provider di servizi",     "Live (beta)"],
      ["Fase 3",  "Annunci classificati + trasferimenti P2P $LOCAL",               "Roadmap"],
      ["Fase 4",  "Feature premium merchant, listing promossi, analytics",         "Roadmap"],
      ["Fase 3+", "Migrazione on-chain $LOCAL (Solana SPL token, MiCA compliance)","Lungo termine"],
    ],
    [1200, 5800, 2360]
  ),
  em(),
  h2("8.2 Milestone Seed Round"),
  tbl(
    ["Milestone", "Target", "Timeline"],
    [
      ["Comuni attivi",                   "5",                    "Mese 6"],
      ["Merchant attivi totali",          "50",                   "Mese 12"],
      ["Ordini/mese per merchant (media)", ">100",                "Mese 12"],
      ["GMV mensile run rate",            "€250.000",             "Mese 18"],
      ["CAC merchant",                    "€0 (ambassador-driven)","Continuo"],
      ["NPS consumer",                    "≥70",                  "Mese 12"],
    ],
    [4200, 2580, 2580]
  ),
  em(),
  h2("8.3 Trigger Series A"),
  mixed([["5 comuni × 10 esercenti × 200 ordini/mese = ", false], ["€250.000/mese di GMV", true], [". Valutazione target: €15–25M. Funding target: €2–4M per espansione a 100+ comuni.", false]]),
  em(),
  h2("8.4 Visione a Lungo Termine — OS for Local Commerce"),
  p("Il food delivery è il cuneo. La frequenza d'uso più alta, l'urgenza più alta, la velocità di abitudine più alta. Una volta che il wallet $LOCAL è carico attraverso gli ordini al ristorante, ogni altra categoria di commercio locale beneficia della stessa infrastruttura: servizi, retail, classificati, pagamenti P2P. Local diventa il primo app che un residente apre per scoprire, pagare e transare all'interno della sua comunità."),
];

// ──────────────────────────────────────────────────────────────────────────────
// 9. PROIEZIONI FINANZIARIE
// ──────────────────────────────────────────────────────────────────────────────
const sec9 = [
  PB(), h1("9. Proiezioni Finanziarie"),
  p("Modello V4 canonico: AOV €25 · commissione 5% · service fee €0,67/ordine · pool comunità 1,5% GMV. Dati pre-tax."),
  em(),
  h2("9.1 Piano Mensile Anno 1 — Scenario Base"),
  tbl(
    ["Mese", "Merchant", "Ordini/mese", "GMV", "Rev. Netta", "Costi Fissi", "EBITDA"],
    [
      ["1",      "3",  "90",     "€2.250",   "€139",   "€3.000", "−€2.861"],
      ["2",      "8",  "320",    "€8.000",   "€494",   "€3.000", "−€2.506"],
      ["3",      "10", "500",    "€12.500",  "€773",   "€3.000", "−€2.227"],
      ["4",      "15", "900",    "€22.500",  "€1.391", "€3.000", "−€1.609"],
      ["5",      "18", "1.260",  "€31.500",  "€1.947", "€3.000", "−€1.053"],
      ["6",      "22", "1.760",  "€44.000",  "€2.719", "€3.000", "−€281"],
      ["7 *BE*", "25", "2.250",  "€56.250",  "€3.476", "€3.000", "+€476"],
      ["8",      "28", "2.800",  "€70.000",  "€4.326", "€3.000", "+€1.326"],
      ["9",      "28", "3.080",  "€77.000",  "€4.759", "€3.000", "+€1.759"],
      ["10",     "28", "3.360",  "€84.000",  "€5.191", "€3.000", "+€2.191"],
      ["11",     "30", "3.900",  "€97.500",  "€6.026", "€3.000", "+€3.026"],
      ["12",     "30", "4.200",  "€105.000", "€6.489", "€3.000", "+€3.489"],
      ["TOTALE", "—",  "24.420", "€610.500", "€37.729","€36.000","+€1.729"],
    ],
    [1000, 1100, 1300, 1560, 1500, 1400, 1500]
  ),
  em(),
  mixed([["*BE* = Break-even operativo al Mese 7.", true], [" Anno 1 chiude con EBITDA +€1.729.", false]]),
  em(),
  h2("9.2 P&L Pluriennale — Tre Scenari"),
  h3("Scenario Base"),
  tbl(
    ["Anno", "Merchant", "GMV", "Rev. Netta", "Costi Fissi", "EBITDA", "Margine"],
    [
      ["1", "30",    "€610k",  "€37,7k", "€36k",  "+€1,7k",  "5%"],
      ["2", "100",   "€4,2M",  "€260k",  "€96k",  "+€164k",  "63%"],
      ["3", "400",   "€19,2M", "€1,19M", "€240k", "+€947k",  "80%"],
      ["4", "1.500", "€81M",   "€5,0M",  "€600k", "+€4,4M",  "88%"],
      ["5", "5.000", "€300M",  "€18,5M", "€1,8M", "+€16,7M", "90%"],
    ],
    [700, 1000, 1300, 1500, 1360, 1500, 1000]
  ),
  em(),
  h3("Scenario Conservativo"),
  tbl(
    ["Anno", "GMV", "Rev. Netta", "EBITDA"],
    [
      ["1", "€305k",  "€18,9k", "−€17,1k"],
      ["2", "€2,1M",  "€130k",  "+€34k"],
      ["3", "€9,6M",  "€593k",  "+€353k"],
      ["4", "€40,5M", "€2,5M",  "+€1,9M"],
      ["5", "€150M",  "€9,25M", "+€7,45M"],
    ],
    [2340, 2340, 2340, 2340]
  ),
  em(),
  h3("Scenario Ottimistico"),
  tbl(
    ["Anno", "GMV", "Rev. Netta", "EBITDA"],
    [
      ["1", "€1,2M",  "€75k",   "+€39k"],
      ["2", "€8,4M",  "€519k",  "+€423k"],
      ["3", "€38,4M", "€2,37M", "+€2,13M"],
      ["4", "€162M",  "€10M",   "+€9,4M"],
      ["5", "€600M",  "€37M",   "+€35,2M"],
    ],
    [2340, 2340, 2340, 2340]
  ),
  em(),
  h2("9.3 Cash Flow e Runway"),
  bl("Cash flow Anno 1: revenue netta €37.729 − costi fissi €36.000 = +€1.729"),
  bl("La cassa seed non si tocca per l'operatività corrente — interamente impiegata per la crescita"),
  bl("Runway teorico senza ricavi: 167 mesi (irrilevante — il modello genera ricavi dal Mese 1)"),
  em(),
  h2("9.4 Cap Table Post-Seed"),
  tbl(
    ["Stakeholder", "Quota pre-seed", "Quota post-seed"],
    [
      ["Fondatori",               "100%", "77%"],
      ["Investitori seed (SAFE)", "—",    "11%"],
      ["Option pool (ESOP)",      "—",    "12%"],
    ],
    [4000, 2680, 2680]
  ),
  em(),
  p("Valutazione pre-money: €4.000.000 · Strumento: SAFE con cap €4M e discount 20% su Series A."),
];

// ──────────────────────────────────────────────────────────────────────────────
// 10. IL TEAM
// ──────────────────────────────────────────────────────────────────────────────
const sec10 = [
  PB(), h1("10. Il Team"),
  h2("10.1 Fondatori"),
  p("Local è costruita da un team fondante con competenze complementari: sviluppo prodotto, crescita community, e conoscenza profonda del mercato target (piccoli comuni italiani)."),
  em(),
  mixed([["Principio guida:", true], [" il \"nonna test\" — \"Mia nonna in un comune da 10.000 abitanti capirebbe e si fiderebbe di questo?\" La profondità di comprensione dei mercati Tier 3/4 italiani vale più di qualsiasi credential tecnica.", false]]),
  em(),
  h2("10.2 Gap da Coprire con il Seed"),
  tbl(
    ["Ruolo", "Priorità", "Timeline", "Budget/mese"],
    [
      ["Lead Engineer / CTO",     "CRITICA", "Mese 1–2", "€3.000–4.000"],
      ["Community & Growth Lead", "ALTA",    "Mese 3–4", "€2.000–2.500"],
      ["Full-Stack Developer",    "MEDIA",   "Mese 7–8", "€2.500–3.000"],
    ],
    [3500, 1620, 1820, 2420]
  ),
  em(),
  h2("10.3 Advisory Board (Target)"),
  bl("1 ex-operatore food delivery (conoscenza della supply chain merchant)"),
  bl("1 esperto fintech/pagamenti digitali (per Phase 3 $LOCAL on-chain)"),
  bl("1 partner commercialista/legale specializzato startup e normativa UE piattaforme"),
];

// ──────────────────────────────────────────────────────────────────────────────
// 11. ANALISI DEI RISCHI
// ──────────────────────────────────────────────────────────────────────────────
const sec11 = [
  PB(), h1("11. Analisi dei Rischi"),
  h2("11.1 Matrice dei Rischi"),
  tbl(
    ["#", "Rischio", "Prob.", "Impatto", "Mitigazione"],
    [
      ["R1","Adozione merchant lenta","Alta","Alto","Onboarding AI in 5 minuti abbassa la barriera; Ambassador usa la fiducia pre-esistente delle relazioni personali"],
      ["R2","Concorrente software-only copia il modello","Media","Alto","Il moat $LOCAL (catene referral accumulate) richiede anni per essere replicato; first-mover advantage nei comuni acquisiti"],
      ["R3","Rischio regolatorio $LOCAL","Bassa","Alto","In Fase 0–2: in-app credit, non token. Migrazione on-chain (Fase 3+) con MiCA compliance e whitepaper CONSOB"],
      ["R4","Incumbent entra in Tier 3/4","Bassa","Medio","Strutturalmente non profittevole per loro. Risposta razionale: ritirarsi ulteriormente, non entrare"],
      ["R5","Rischio tecnologico (downtime, breach)","Media","Medio","Infrastruttura Supabase managed (SLA 99,9%); checkout anti-tamper server-side; FSM per ogni stato ordine"],
    ],
    [380, 2100, 680, 880, 5320]
  ),
  em(),
  h2("11.2 Scenario Worst-Case"),
  p("Se Local raggiunge solo il 25% delle proiezioni conservative: i costi fissi di €3.000/mese rimangono coperti già con ~1.300 ordini/mese. Il runway da seed garantisce tempo per pivot operativi. La piattaforma non muore per mancanza di cassa."),
];

// ──────────────────────────────────────────────────────────────────────────────
// 12. L'ASK
// ──────────────────────────────────────────────────────────────────────────────
const sec12 = [
  PB(), h1("12. L'Ask — Uso dei Fondi"),
  h2("12.1 Round Seed"),
  tbl(
    ["Parametro", "Valore"],
    [
      ["Importo",               "€500.000"],
      ["Valutazione pre-money", "€4.000.000"],
      ["Valutazione post-money","€4.500.000"],
      ["Strumento",             "SAFE · cap €4M · discount 20% su Series A"],
      ["Diluzione",             "~11%"],
      ["Runway",                "18–24 mesi"],
    ],
    [4000, 5360]
  ),
  em(),
  h2("12.2 Allocazione dei Fondi"),
  tbl(
    ["Voce", "Importo", "%", "Razionale"],
    [
      ["Hiring tech (Lead Engineer + 1 Dev)",         "€180.000","36%","Velocizzare sviluppo Fase 1–2; ridurre dipendenza dalla codebase del fondatore"],
      ["Growth & Community (Lead + ambassador tools)", "€100.000","20%","Attivare 5 comuni entro Mese 6; costruire programma ambassador strutturato"],
      ["Operatività & Infrastruttura (cloud, legale)", "€80.000", "16%","Scalare infrastruttura per +200% traffico; compliance MiCA baseline"],
      ["Marketing locale (comuni target)",            "€60.000", "12%","Campagne iper-locali: eventi, partnership, PR territorio"],
      ["Riserva & imprevisti",                        "€80.000", "16%","Buffer per opportunità non pianificate e contingenze"],
      ["Totale",                                      "€500.000","100%",""],
    ],
    [3400, 1200, 600, 4160]
  ),
  em(),
  h2("12.3 Milestone Pre-Series A"),
  nm("GMV mensile run rate ≥ €250.000 entro Mese 18", "nm2"),
  nm("≥50 merchant attivi in ≥5 comuni entro Mese 12", "nm2"),
  nm("Ordini/mese per merchant ≥100 (media) entro Mese 12", "nm2"),
  nm("NPS consumer ≥70 entro Mese 9", "nm2"),
  nm("CAC merchant = €0 (ambassador-driven al 100%) continuativamente", "nm2"),
  em(),
  p("Questi risultati aprono una Series A da €2–4M a valutazione target €15–25M per espansione a 100+ comuni e attivazione della Fase 2."),
];

// ──────────────────────────────────────────────────────────────────────────────
// APPENDICE A
// ──────────────────────────────────────────────────────────────────────────────
const appA = [
  PB(), h1("Appendice A — Lean Canvas"),
  tbl(
    ["Blocco", "Contenuto"],
    [
      ["Problema",          "1. Commissioni 30%+ rendono il delivery non profittevole per i ristoranti dei piccoli comuni. 2. I consumatori fuori dalle grandi citta non hanno accesso a piattaforme di delivery funzionali. 3. WhatsApp/telefono = zero dati, zero pagamenti, zero fedelta digitale."],
      ["Segmento clienti",  "Primary: ristoratori Tier 3/4 (5.000–100.000 ab.) con margini erosi. Secondary: consumatori residenti in comuni non serviti dai grandi aggregatori."],
      ["Proposta di valore","\"L'economia del tuo paese, nelle tue mani.\" Delivery digitale al 5% — non al 30%."],
      ["Soluzione",         "Piattaforma software zero-rider: app consumer, dashboard merchant, ambassador program, wallet $LOCAL."],
      ["Canali",            "Ambassador program (B2B), referral virale consumer ($LOCAL), PR locale, social community."],
      ["Revenue",           "5% commissione GMV food + 0,67 EUR service fee. Future: servizi 10%, retail 8%, listing promossi, classified."],
      ["Struttura dei costi","Cloud ~500 EUR/mese, team fondante ~2.000 EUR/mese. Zero costi logistici."],
      ["Metriche chiave",   "GMV mensile, ordini/merchant/mese, merchant attivi, retention utenti, CAC, NPS."],
      ["Vantaggio sleale",  "$LOCAL referral chains: switching cost = perdita di tutto il capitale relazionale accumulato. Direttiva EU: immunita normativa. AI onboarding in 5 minuti."],
    ],
    [2200, 7160]
  ),
];

// ──────────────────────────────────────────────────────────────────────────────
// APPENDICE B
// ──────────────────────────────────────────────────────────────────────────────
const appB = [
  PB(), h1("Appendice B — Tabelle Finanziarie Dettagliate"),
  h2("B.1 Revenue per Ordine — V4 Canonico"),
  tbl(
    ["Voce", "Formula", "Valore (EUR 25 AOV)"],
    [
      ["GMV ordine",    "AOV",          "25,00"],
      ["Commissione 5%","GMV x 5%",     "1,25"],
      ["Service fee",   "flat",          "0,67"],
      ["Revenue lorda", "comm. + fee",   "1,92"],
      ["Pool comunita", "GMV x 1,5%",   "(0,375)"],
      ["Revenue netta", "lorda - pool",  "1,545"],
      ["COGS (~25%)",   "infra + stripe","~0,39"],
      ["Gross profit",  "netta - COGS",  "~1,155"],
      ["Gross margin",  "—",             "~75%"],
    ],
    [3200, 2680, 3480]
  ),
  em(),
  h2("B.2 P&L Anno 1–5 — Scenario Base"),
  tbl(
    ["Voce", "Anno 1", "Anno 2", "Anno 3", "Anno 4", "Anno 5"],
    [
      ["GMV totale",    "610k",   "4,2M",   "19,2M", "81M",    "300M"],
      ["Revenue lorda", "46,9k",  "322,6k", "1,47M", "6,22M",  "23,04M"],
      ["Pool comunita", "(9,2k)", "(63k)",  "(288k)","(1,22M)","(4,5M)"],
      ["Revenue netta", "37,7k",  "259,6k", "1,19M", "5,0M",   "18,54M"],
      ["Costi fissi",   "36k",    "96k",    "240k",  "600k",   "1,8M"],
      ["EBITDA",        "+1,7k",  "+163,6k","+947k", "+4,4M",  "+16,74M"],
      ["Margine",       "5%",     "63%",    "80%",   "88%",    "90%"],
    ],
    [2000, 1472, 1472, 1472, 1472, 1472]
  ),
  em(),
  h2("B.3 Sensibilita — Break-Even per Comune"),
  tbl(
    ["Merchant/comune", "Ordini avg/mese", "GMV/mese", "Rev. netta/mese", "Break-even?"],
    [
      ["5",  "50",  "6.250",  "966",   "No (sotto 3k fissi)"],
      ["10", "80",  "20.000", "3.090", "Si"],
      ["15", "100", "37.500", "5.794", "Si (+2.794)"],
      ["20", "120", "60.000", "9.270", "Si (+6.270)"],
    ],
    [1872, 1872, 1872, 1872, 1872]
  ),
];

// ──────────────────────────────────────────────────────────────────────────────
// APPENDICE C
// ──────────────────────────────────────────────────────────────────────────────
const appC = [
  PB(), h1("Appendice C — OKR e Hiring Plan Anno 1–2"),
  h2("C.1 OKR Anno 1"),
  mixed([["O1 — Validare il modello in 5 comuni italiani", true]]),
  bl("KR1: >=30 merchant attivi entro Q4"),
  bl("KR2: >=100 ordini/mese per merchant (media) entro Q4"),
  bl("KR3: 0% acquisizione merchant a pagamento — 100% ambassador-driven"),
  em(),
  mixed([["O2 — Costruire un prodotto che i merchant amano", true]]),
  bl("KR1: Onboarding merchant <5 minuti (tempo mediano)"),
  bl("KR2: Uptime piattaforma >=99,5%"),
  bl("KR3: NPS merchant >=65 entro Q3"),
  em(),
  mixed([["O3 — Costruire la base utenti con retention alta", true]]),
  bl("KR1: Tasso retention 30 giorni >=40%"),
  bl("KR2: NPS consumer >=70 entro Q3"),
  bl("KR3: >=500 utenti unici attivi entro Q4"),
  em(),
  mixed([["O4 — Chiudere il seed round e costruire il team", true]]),
  bl("KR1: Seed 500k chiuso entro Q2"),
  bl("KR2: Lead Engineer assunto entro Mese 2"),
  bl("KR3: Community Lead assunta entro Mese 4"),
  em(),
  h2("C.2 OKR Anno 2"),
  mixed([["O1 — Raggiungere 250k GMV/mese run rate", true]]),
  bl("KR1: 25 comuni attivi entro Q4"),
  bl("KR2: >=100 merchant attivi"),
  bl("KR3: >=140 ordini/mese per merchant (media)"),
  em(),
  mixed([["O2 — Rendere il flywheel ambassador autonomo", true]]),
  bl("KR1: >=60% dei nuovi merchant onboardati da ambassador (non dai fondatori)"),
  bl("KR2: >=20 ambassador attivi con commissioni ricorrenti"),
  bl("KR3: CAC merchant <=0 EUR (media piattaforma)"),
  em(),
  mixed([["O3 — Preparare la Series A", true]]),
  bl("KR1: Data room completa entro Q3"),
  bl("KR2: >=3 term sheet da VC entro Q4"),
  bl("KR3: MRR >=20k EUR entro Q4"),
  em(),
  h2("C.3 Hiring Plan Anno 1"),
  tbl(
    ["Mese", "Ruolo", "Tipo", "Budget/mese"],
    [
      ["1–2", "Lead Engineer / CTO",     "Full-time","3.000–4.000 EUR"],
      ["3–4", "Community & Growth Lead", "Full-time","2.000–2.500 EUR"],
      ["7–8", "Full-Stack Developer",    "Full-time","2.500–3.000 EUR"],
    ],
    [1200, 3960, 2000, 2200]
  ),
  em(),
  h2("C.4 Hiring Plan Anno 2"),
  tbl(
    ["Trimestre", "Ruolo", "Priorita"],
    [
      ["Q1", "Head of Sales (ambassador B2B)",      "Alta"],
      ["Q1", "2o Full-Stack Developer",              "Alta"],
      ["Q2", "Marketing & Content (community)",      "Media"],
      ["Q3", "Customer Success (merchant, consumer)","Media"],
      ["Q4", "Operations / Finance",                 "Bassa"],
    ],
    [1500, 5860, 2000]
  ),
  em(),
  p("Team target fine Anno 2: 7–8 persone (inclusi fondatori)."),
];

// ──────────────────────────────────────────────────────────────────────────────
// APPENDICE D
// ──────────────────────────────────────────────────────────────────────────────
const appD = [
  PB(), h1("Appendice D — Scheda Sintesi per Bandi e Acceleratori"),
  tbl(
    ["Campo", "Valore"],
    [
      ["Denominazione",         "Local (nome commerciale)"],
      ["Forma giuridica",       "S.r.l. o SB S.r.l."],
      ["Settore",               "Digital marketplace · Food-tech · Local Commerce"],
      ["Codice ATECO primario", "63.12.00 (Portali web) / 56.10.19 (Ristorazione con consegna)"],
      ["Stadio di sviluppo",    "Pre-seed / Seed — prodotto live, primo pilot completato"],
    ],
    [3000, 6360]
  ),
  em(),
  tbl(
    ["Sezione", "Contenuto"],
    [
      ["Problema",              "I comuni italiani sotto i 100.000 abitanti (~7.900 comuni, 30M+ residenti) sono strutturalmente esclusi dall'economia digitale del food delivery. I ristoratori gestiscono ancora ordini via WhatsApp con commissioni del 30%+."],
      ["Soluzione",             "Piattaforma software zero-rider. Commissione al 5% (vs 30%+ incumbent). Onboarding AI in 5 minuti. Sistema di referral virale con crediti in-app ($LOCAL)."],
      ["Mercato target",        "~7.900 comuni italiani (5.000–100.000 ab.) — TAM 2,5 miliardi EUR · SAM 800 milioni EUR."],
      ["Trazione",              "Pilot live: Poke Musse (Recco, GE). +900% ordini in 3 mesi. 0 EUR CAC. 44,9% retention a 3 mesi."],
      ["Revenue model",         "Commissione 5% GMV + 0,67 EUR service fee/ordine. Break-even a 50 ordini/mese per merchant. Margine lordo ~75%."],
      ["Proiezioni base",       "Anno 1: 610k EUR GMV — EBITDA neutro · Anno 3: 19,2M EUR GMV — 947k EUR EBITDA · Anno 5: 300M EUR GMV — 16,7M EUR EBITDA"],
      ["Innovazione tecnologica","AI onboarding (Firecrawl + Gemini) — da URL Instagram a merchant live in 5 minuti. Sistema $LOCAL — flywheel virale community-owned. Checkout anti-tamper server-side."],
      ["Finanziamento richiesto","500.000 EUR seed — SAFE · pre-money 4M EUR"],
    ],
    [2400, 6960]
  ),
  em(),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 600, after: 120 },
    children: [new TextRun({ text: "— Fine del Business Plan —", font: FONT, size: SZ.small, italics: true, color: C.grayLight })] }),
  new Paragraph({ alignment: AlignmentType.CENTER, spacing: { before: 0, after: 0 },
    children: [new TextRun({ text: "Local v1.0 · Aprile 2026 · Documento confidenziale", font: FONT, size: SZ.small, color: C.grayLight })] }),
];

// ──────────────────────────────────────────────────────────────────────────────
// BUILD
// ──────────────────────────────────────────────────────────────────────────────
const doc = new Document({
  numbering,
  sections: [
    {
      properties: { page: { margin: { top: 1440, right: 1440, bottom: 1440, left: 1440 } } },
      children: [...cover, ...tocSection],
    },
    {
      properties: { page: { margin: { top: 1440, right: 1440, bottom: 1300, left: 1440 } } },
      headers: {
        default: new Header({ children: [
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            spacing: { before: 0, after: 120 },
            border: { bottom: { style: BorderStyle.SINGLE, size: 1, color: "DDDDDD" } },
            children: [
              new TextRun({ text: "LOCAL", font: FONT, size: SZ.small, bold: true, color: C.greenDark }),
              new TextRun({ text: "  ·  Business Plan v1.0  ·  ", font: FONT, size: SZ.small, color: C.grayLight }),
              new TextRun({ text: "Confidenziale", font: FONT, size: SZ.small, bold: true, color: C.red }),
            ]
          })
        ]})
      },
      footers: {
        default: new Footer({ children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            border: { top: { style: BorderStyle.SINGLE, size: 1, color: "DDDDDD" } },
            spacing: { before: 120, after: 0 },
            children: [
              new TextRun({ text: "Pagina ", font: FONT, size: SZ.small, color: C.grayLight }),
              new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: SZ.small, color: C.gray }),
              new TextRun({ text: " di ", font: FONT, size: SZ.small, color: C.grayLight }),
              new TextRun({ children: [PageNumber.TOTAL_PAGES], font: FONT, size: SZ.small, color: C.gray }),
            ]
          })
        ]})
      },
      children: [
        ...sec1, ...sec2, ...sec3, ...sec4, ...sec5,
        ...sec6, ...sec7, ...sec8, ...sec9, ...sec10,
        ...sec11, ...sec12,
        ...appA, ...appB, ...appC, ...appD,
      ]
    }
  ]
});

Packer.toBuffer(doc).then(buf => {
  fs.writeFileSync("/Users/andreasalomone/devving/local-knowledge/outputs/business-plan-it.docx", buf);
  console.log("Done — " + buf.length + " bytes");
}).catch(err => { console.error(err.message); process.exit(1); });
