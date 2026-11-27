export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
  quote?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  category:
    | 'Normativa'
    | 'Tecnica'
    | 'BIM'
    | 'Case Study'
    | 'Generale'
    | 'Normativa e giurisprudenza'
    | 'Strategie di gara'
    | 'Analisi economica'
    | 'Aggiudicazioni e risultati';
  excerpt: string;
  content: string;
  sections?: ArticleSection[];
  conclusion?: string;
  coverImage: string;
  publishedAt: string;
  author: string;
  readTime?: string;
  order?: number;
  featuredInHome?: boolean;
  orderHome?: number;
}

export const articles: Article[] = [
  {
    id: "art-01",
    title: "Offerte migliorative negli appalti pubblici: quando una miglioria diventa una variante?",
    slug: "offerte-migliorative-quando-miglioria-diventa-variante",
    category: "Normativa e giurisprudenza",
    excerpt: "Il confine tra miglioramento qualitativo, variante progettuale e prestazioni aggiuntive alla luce del Codice dei contratti pubblici e della giurisprudenza.",
    content: "Il D.Lgs. 36/2023 (Art. 108) e la giurisprudenza amministrativa tracciano un confine netto tra proposta migliorativa ammissibile e variante progettuale non consentita.\n\nUna miglioria tecnica è legittima quando interviene su aspetti puntuali del progetto posto a base di gara per innalzarne qualità, durabilità, manutenibilità o sostenibilità ambientale (CAM), senza stravolgerne l'impostazione strutturale, funzionale o tipologica.",
    sections: [
      {
        paragraphs: [
          "Il D.Lgs. 36/2023 (Art. 108) e la giurisprudenza amministrativa tracciano un confine netto tra proposta migliorativa ammissibile e variante progettuale non consentita. Comprendere questa distinzione è fondamentale per evitare esclusioni o decurtazioni di punteggio.",
        ],
      },
      {
        heading: "Cosa caratterizza una miglioria ammissibile",
        paragraphs: [
          "Una miglioria tecnica è legittima quando interviene su aspetti puntuali del progetto posto a base di gara per innalzarne qualità, durabilità, manutenibilità o sostenibilità ambientale (CAM), senza stravolgerne l'impostazione strutturale, funzionale o tipologica.",
        ],
        quote: "La proposta migliorativa integra e perfeziona il progetto a base di gara restando sempre all'interno del suo perimetro tecnico e autorizzativo.",
      },
      {
        heading: "Quando si configura una variante non consentita",
        paragraphs: [
          "Si configura una variante inammissibile ogni qualvolta la soluzione proposta modifichi gli elementi essenziali dell'opera, alteri le scelte urbanistiche o autorizzative già approvate oppure introduca lavorazioni prive di copertura nei criteri premiali del disciplinare.",
          "Un'analisi rigorosa degli atti di gara consente di calibrare ogni proposta migliorativa massimizzando il punteggio tecnico in totale sicurezza giuridica.",
        ],
      },
    ],
    conclusion: "Ogni miglioria deve essere verificata rispetto al progetto posto a base di gara, ai pareri acquisiti e ai limiti fissati dal disciplinare prima di essere redatta in via definitiva.",
    coverImage: "/media/news-art108.jpg",
    publishedAt: "2026-06-15",
    author: "MBA Progetti",
    readTime: "7 min di lettura",
    featuredInHome: true,
    orderHome: 1
  },
  {
    id: "art-02",
    title: "Come si vince una gara d'appalto? Il metodo prima delle migliorie.",
    slug: "come-si-vince-gara-appalto-metodo-prima-delle-migliorie",
    category: "Strategie di gara",
    excerpt: "Dall'analisi del disciplinare alla progettazione dell'offerta tecnica, il ruolo della strategia nella costruzione di un'offerta competitiva.",
    content: "Quando un'impresa si affida a uno studio tecnico per affrontare una gara, una delle prime domande è: quali migliorie conviene proporre? Spesso, però, la domanda più importante viene prima: come si costruisce l'offerta nel suo insieme?",
    sections: [
      {
        paragraphs: [
          "Quando un'impresa decide di affidarsi ad un ufficio tecnico per affrontare una gara, una delle prime domande riguarda sempre quali migliorie proporre. Spesso, però, la domanda più importante è un'altra: in quale ordine si costruisce un'offerta competitiva?",
          "Nelle gare aggiudicate secondo il criterio dell'offerta economicamente più vantaggiosa, il valore economico dell'appalto non si esaurisce nel ribasso, ma si gioca soprattutto sul punteggio tecnico che si riesce a garantire.",
          "Tutto questo richiede una valutazione preliminare attenta prima di iniziare a progettare.",
        ],
      },
      {
        heading: "Il punteggio realmente contendibile",
        paragraphs: [
          "La prima analisi da fare è quella sui criteri dell'OEV. Se un bando assegna 80 punti all'offerta tecnica e 20 al prezzo, non significa che tutti gli 80 punti siano ugualmente contendibili.",
          "La quota parte di punteggio legata a certificazioni, requisiti aziendali o elementi già predefiniti ha un margine di manovra ridotto. Il lavoro tecnico si concentra invece sui sub-criteri qualitativi, dove la qualità della soluzione fa davvero la differenza.",
        ],
        quote: "Non sempre la gara con il maggior peso attribuito alla componente tecnica è quella su cui conviene investire di più.",
      },
      {
        heading: "Progettare le migliorie, non collezionarle",
        paragraphs: [
          "L'errore più frequente consiste nell'accumulare soluzioni isolate senza una logica d'insieme, rischiando sovrapposizioni o incongruenze tra gli elaborati.",
          "Le soluzioni più efficaci nascono dall'ascolto dell'impresa e dall'analisi critica del progetto a base di gara: materiali più durevoli, organizzazione di cantiere più snella, soluzioni impiantistiche più efficienti.",
        ],
        quote: "La commissione deve poter riconoscere il beneficio della soluzione come un miglioramento concreto e immediatamente valutabile.",
      },
      {
        heading: "L'equilibrio tra investimento e punteggio",
        paragraphs: [
          "Ogni miglioria comporta un impegno economico diretto o indiretto per l'impresa. Per questo la progettazione tecnica non può procedere separatamente dalla valutazione economica.",
          "Simulare preventivamente il costo reale delle proposte rispetto al punteggio atteso consente di concentrare le risorse solo sugli interventi ad alto rendimento tecnico ed economico.",
        ],
      },
    ],
    conclusion: "La preparazione di una gara è, in questo senso, un'attività di progettazione a tutti gli effetti. E come in ogni progetto, le decisioni più importanti vengono prese molto prima della produzione degli elaborati finali.",
    coverImage: "/media/news-offerta-tecnica.jpg",
    publishedAt: "2026-05-20",
    author: "MBA Progetti",
    readTime: "5 min di lettura",
    featuredInHome: true,
    orderHome: 2
  },
  {
    id: "art-03",
    title: "Quanto ribassare in una gara d'appalto? Il rapporto tra punteggio economico e margine d'impresa.",
    slug: "quanto-ribassare-gara-appalto-punteggio-economico-margine",
    category: "Analisi economica",
    excerpt: "Come le formule di attribuzione del punteggio economico influenzano la strategia di ribasso e la sostenibilità dell'offerta.",
    content: "Nelle gare aggiudicate secondo il criterio dell'offerta economicamente più vantaggiosa, il ribasso economico va calibrato in funzione della formula prevista dal disciplinare.",
    sections: [
      {
        paragraphs: [
          "Nelle gare aggiudicate secondo il criterio dell'offerta economicamente più vantaggiosa, il ribasso economico va calibrato in funzione della formula prevista dal disciplinare (bilineare, concava, lineare o interpolazione).",
        ],
      },
      {
        heading: "L'effetto delle formule non lineari",
        paragraphs: [
          "Le formule non lineari, come la bilineare con soglia di sbarramento, riducono drasticamente il vantaggio marginale dei ribassi più spinti oltre la media: spingersi oltre il punto di flesso erode il margine operativo dell'impresa a fronte di pochi decimi di punto guadagnati.",
        ],
        quote: "Oltre la soglia di flesso della formula bilineare, ogni punto percentuale di ribasso aggiuntivo produce un incremento minimo di punteggio a fronte di un costo diretto sul margine.",
      },
      {
        heading: "Simulare prima di offrire",
        paragraphs: [
          "Simulare preventivamente gli scenari di gara consente di individuare l'equilibrio ottimale tra competitività economica, sostenibilità dei costi delle migliorie e marginalità del cantiere.",
        ],
      },
    ],
    conclusion: "Utilizzare un simulatore matematico calibrato sulle formule ministeriali permette all'impresa di decidere il ribasso con dati oggettivi prima della consegna.",
    coverImage: "/media/news-ribasso.jpg",
    publishedAt: "2026-04-10",
    author: "MBA Progetti",
    readTime: "5 min di lettura",
    featuredInHome: true,
    orderHome: 3
  }
];
