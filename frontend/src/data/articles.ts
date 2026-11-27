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
    content: "Il D.Lgs. 36/2023 (Art. 108) e la giurisprudenza amministrativa tracciano un confine netto tra proposta migliorativa ammissibile e variante progettuale non consentita.\n\nUna miglioria tecnica è legittima quando interviene su aspetti puntuali del progetto posto a base di gara per innalzarne qualità, durabilità, manutenibilità o sostenibilità ambientale (CAM), senza stravolgerne l'impostazione strutturale, funzionale o tipologica.\n\nAl contrario, si configura una variante inammissibile ogni qualvolta la soluzione proposta modifichi gli elementi essenziali dell'opera, alteri le scelte urbanistiche o autorizzative già approvate oppure introduca lavorazioni prive di copertura nei criteri premiali del disciplinare.\n\nUn'analisi rigorosa degli atti di gara consente di calibrare ogni proposta migliorativa massimizzando il punteggio tecnico in totale sicurezza giuridica.",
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
    content: "Prima ancora di ideare le singole soluzioni migliorative, una gara OEPV si vince attraverso il metodo di lettura del disciplinare e l'organizzazione dell'offerta.\n\nOgni criterio e sub-criterio di valutazione esprime una priorità della stazione appaltante: distribuire correttamente l'impegno progettuale in base ai pesi ponderali evita di sprecare risorse su capitoli a basso rendimento.\n\nAltrettanto decisiva è la leggibilità degli elaborati: tavole comparative chiare, schemi operativi e relazioni tecniche coerenti con la numerazione del bando mettono la commissione giudicatrice nelle condizioni di attribuire il massimo punteggio senza ambiguità.",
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
    content: "Nelle gare aggiudicate secondo il criterio dell'offerta economicamente più vantaggiosa, il ribasso economico va calibrato in funzione della formula prevista dal disciplinare (bilineare, concava, lineare o interpolazione).\n\nLe formule non lineari, come la bilineare con soglia di sbarramento, riducono drasticamente il vantaggio marginale dei ribassi più spinti oltre la media: spingersi oltre il punto di flesso erode il margine operativo dell'impresa a fronte di pochi decimi di punto guadagnati.\n\nSimulare preventivamente gli scenari di gara consente di individuare l'equilibrio ottimale tra competitività economica, sostenibilità dei costi delle migliorie e marginalità del cantiere.",
    coverImage: "/media/news-ribasso.jpg",
    publishedAt: "2026-04-10",
    author: "MBA Progetti",
    readTime: "5 min di lettura",
    featuredInHome: true,
    orderHome: 3
  }
];
