export type Phase = {
  id: string;
  title: string;
  [key: string]: any;
};

export type CellType = 'text' | 'list' | 'tags' | 'sentiment';

export interface RowDef {
  id: string;
  label: string;
  type: CellType;
  iconName: string;
  colorClass: string;
  bgClass: string;
}

export const initialRows: RowDef[] = [
  { id: 'goals', label: 'Goals', type: 'text', iconName: 'Target', colorClass: 'text-blue-600', bgClass: 'bg-blue-50' },
  { id: 'keyActions', label: 'Key actions', type: 'list', iconName: 'ListTodo', colorClass: 'text-indigo-600', bgClass: 'bg-indigo-50' },
  { id: 'touchpoints', label: 'Touchpoints', type: 'tags', iconName: 'MousePointerClick', colorClass: 'text-amber-600', bgClass: 'bg-amber-50' },
  { id: 'sentiment', label: 'User Sentiment', type: 'sentiment', iconName: 'Smile', colorClass: 'text-slate-600', bgClass: 'bg-slate-100' },
  { id: 'gains', label: 'User Gains', type: 'list', iconName: 'ThumbsUp', colorClass: 'text-emerald-600', bgClass: 'bg-emerald-50' },
  { id: 'painPoints', label: 'User Pain points', type: 'list', iconName: 'AlertTriangle', colorClass: 'text-rose-600', bgClass: 'bg-rose-50' },
  { id: 'kpis', label: 'KPIs', type: 'list', iconName: 'BarChart', colorClass: 'text-purple-600', bgClass: 'bg-purple-50' },
  { id: 'systems', label: 'System', type: 'tags', iconName: 'Monitor', colorClass: 'text-cyan-600', bgClass: 'bg-cyan-50' }
];

export const phases: Phase[] = [
  {
    id: '1',
    title: 'Premessa',
    goals: 'Definire il contesto, i riferimenti normativi e lo scopo del PDTA.',
    keyActions: ['Ricerca normativa', 'Analisi del contesto locale', 'Stesura bozza iniziale'],
    touchpoints: ['Riunioni direzionali', 'Email'],
    sentiment: 3,
    gains: ['Visione chiara degli obiettivi', 'Allineamento strategico'],
    painPoints: ['Difficoltà a reperire normative aggiornate', 'Burocrazia iniziale'],
    kpis: ['Documento di mandato approvato'],
    systems: ['Sistema Documentale', 'Motori di ricerca giuridici']
  },
  {
    id: '2',
    title: 'Definizioni e abbreviazioni',
    goals: 'Creare un glossario comune per standardizzare il linguaggio.',
    keyActions: ['Raccolta acronimi e termini tecnici', 'Condivisione glossario'],
    touchpoints: ['Piattaforma collaborativa'],
    sentiment: 4,
    gains: ['Riduzione delle incomprensioni', 'Linguaggio condiviso'],
    painPoints: ['Disaccordo su termini specifici tra reparti'],
    kpis: ['Numero di termini validati'],
    systems: ['Wiki aziendale', 'Word processor']
  },
  {
    id: '3',
    title: 'Gruppo di lavoro',
    goals: 'Identificare e coinvolgere gli stakeholder chiave.',
    keyActions: ['Nomina dei referenti', 'Kick-off meeting multidisciplinare'],
    touchpoints: ['Riunione in presenza', 'Videocall'],
    sentiment: 4,
    gains: ['Team multidisciplinare ingaggiato', 'Senso di appartenenza'],
    painPoints: ['Difficoltà a conciliare le agende di tutti'],
    kpis: ['% di partecipazione al kick-off'],
    systems: ['HR System', 'Calendario aziendale', 'Teams/Zoom']
  },
  {
    id: '4',
    title: 'Risultato atteso',
    goals: 'Definire gli outcome clinici e organizzativi desiderati.',
    keyActions: ['Brainstorming', 'Definizione indicatori di esito'],
    touchpoints: ['Workshop in presenza'],
    sentiment: 5,
    gains: ['Motivazione alta verso un obiettivo comune', 'Focalizzazione sui risultati'],
    painPoints: ['Gestione di aspettative irrealistiche'],
    kpis: ['Elenco di outcome definiti e misurabili'],
    systems: ['Lavagna virtuale (Miro/Mural)']
  },
  {
    id: '5',
    title: 'Analisi',
    goals: 'Mappare la situazione attuale (As-Is) e identificare i gap.',
    keyActions: ['Raccolta dati storici', 'Interviste agli operatori sanitari'],
    touchpoints: ['Interviste 1:1', 'Analisi dati a sistema'],
    sentiment: 2,
    gains: ['Consapevolezza delle inefficienze attuali', 'Dati oggettivi di partenza'],
    painPoints: ['Dati frammentati o mancanti', 'Resistenza al cambiamento'],
    kpis: ['Report di analisi completato'],
    systems: ['Data Warehouse', 'Excel']
  },
  {
    id: '6',
    title: 'Fasi del percorso',
    goals: 'Strutturare il nuovo percorso clinico-assistenziale (To-Be).',
    keyActions: ['Definizione step clinici', 'Assegnazione responsabilità per ogni fase'],
    touchpoints: ['Sessioni di co-design'],
    sentiment: 3,
    gains: ['Percorso ottimizzato e condiviso', 'Chiarezza dei ruoli'],
    painPoints: ['Complessità nel gestire le eccezioni cliniche'],
    kpis: ['Numero di fasi mappate e validate'],
    systems: ['Software di mappatura processi']
  },
  {
    id: '7',
    title: 'Generazione flowchart',
    goals: 'Tradurre le fasi in un diagramma di flusso visivo e intuitivo.',
    keyActions: ['Disegno diagramma BPMN', 'Validazione visiva con i clinici'],
    touchpoints: ['Review asincrona', 'Condivisione schermo'],
    sentiment: 4,
    gains: ['Comprensione immediata del processo', 'Facilità di lettura'],
    painPoints: ['Strumenti di disegno complessi per i non tecnici'],
    kpis: ['Flowchart approvato dal comitato'],
    systems: ['Visio', 'Lucidchart', 'Draw.io']
  },
  {
    id: '8',
    title: 'Formazione',
    goals: 'Istruire il personale sul nuovo PDTA e sulle nuove procedure.',
    keyActions: ['Creazione materiale didattico', 'Erogazione sessioni formative'],
    touchpoints: ['Aule di formazione', 'FAD (Formazione a Distanza)'],
    sentiment: 3,
    gains: ['Personale preparato e rassicurato', 'Allineamento delle competenze'],
    painPoints: ['Mancanza di tempo per la formazione durante i turni'],
    kpis: ['% di personale formato sul totale target'],
    systems: ['Piattaforma e-learning (LMS)']
  },
  {
    id: '9',
    title: 'Diffusione',
    goals: 'Rendere il PDTA accessibile e noto a tutti gli interessati.',
    keyActions: ['Pubblicazione ufficiale', 'Invio comunicazioni e newsletter'],
    touchpoints: ['Intranet', 'Email', 'Bacheche di reparto'],
    sentiment: 4,
    gains: ['Facile reperibilità delle informazioni', 'Trasparenza'],
    painPoints: ['Sovraccarico informativo (email ignorate)'],
    kpis: ['Numero di visualizzazioni/download del documento'],
    systems: ['Intranet aziendale', 'Mailing list']
  },
  {
    id: '10',
    title: 'Implementazione',
    goals: 'Mettere in pratica il PDTA nei reparti e negli ambulatori.',
    keyActions: ['Avvio operativo (Go-live)', 'Supporto on-the-job per i primi casi'],
    touchpoints: ['Corsia/Reparto', 'Helpdesk clinico'],
    sentiment: 2,
    gains: ['Primi miglioramenti visibili sul percorso del paziente'],
    painPoints: ['Attrito iniziale', 'Vecchie abitudini dure a morire'],
    kpis: ['% di aderenza al PDTA nel primo mese'],
    systems: ['Cartella Clinica Elettronica (CCE)']
  },
  {
    id: '11',
    title: 'Monitoraggio',
    goals: 'Verificare l\'aderenza e i risultati del PDTA nel tempo.',
    keyActions: ['Estrazione dati di processo', 'Creazione dashboard', 'Audit clinici'],
    touchpoints: ['Riunioni periodiche di verifica', 'Reportistica automatica'],
    sentiment: 3,
    gains: ['Dati oggettivi sulle performance', 'Individuazione tempestiva di derive'],
    painPoints: ['Qualità del dato inserito a sistema spesso scarsa'],
    kpis: ['Scostamento dagli outcome attesi', 'Numero di non conformità'],
    systems: ['BI Dashboard (Tableau/PowerBI)']
  },
  {
    id: '12',
    title: 'Supporto all\'espansione della KB',
    goals: 'Integrare nuove evidenze scientifiche nel sistema di conoscenze.',
    keyActions: ['Ricerca bibliografica continua', 'Raccolta segnalazioni dal personale'],
    touchpoints: ['Form di segnalazione', 'Journal club'],
    sentiment: 4,
    gains: ['PDTA sempre aggiornato con le best practice', 'Medicina basata sulle evidenze'],
    painPoints: ['Tempo necessario per valutare criticamente le nuove evidenze'],
    kpis: ['Numero di nuove evidenze integrate/anno'],
    systems: ['Database bibliografici (PubMed)', 'Knowledge Management System']
  },
  {
    id: '13',
    title: 'Controllo di coerenza della KB',
    goals: 'Assicurare che le nuove regole cliniche non confliggano con le vecchie.',
    keyActions: ['Analisi d\'impatto', 'Test logici sulle regole cliniche a sistema'],
    touchpoints: ['Review tecnica IT/Clinica'],
    sentiment: 3,
    gains: ['Sistema clinico affidabile e sicuro', 'Prevenzione di errori medici sistemici'],
    painPoints: ['Complessità degli alberi decisionali e delle interdipendenze'],
    kpis: ['Zero conflitti normativi/clinici rilevati in produzione'],
    systems: ['Motore di regole cliniche (Clinical Decision Support)']
  },
  {
    id: '14',
    title: 'Revisione olistica del PDTA',
    goals: 'Valutare l\'intero percorso dopo un periodo congruo (es. 1 anno).',
    keyActions: ['Analisi feedback pazienti e operatori', 'Aggiornamento formale del documento'],
    touchpoints: ['Focus group', 'Survey online'],
    sentiment: 4,
    gains: ['Miglioramento continuo (Kaizen)', 'Adattamento ai mutati bisogni'],
    painPoints: ['Lavoro oneroso di ri-mappatura e ri-approvazione'],
    kpis: ['Nuova versione del PDTA pubblicata nei tempi previsti'],
    systems: ['Survey tool', 'Sistema Documentale']
  },
  {
    id: '15',
    title: 'Semplificazione linguistica',
    goals: 'Rendere il PDTA comprensibile anche ai pazienti e caregiver.',
    keyActions: ['Riscrittura in linguaggio chiaro', 'Validazione con associazioni pazienti'],
    touchpoints: ['Incontri con associazioni', 'Materiale informativo cartaceo/digitale'],
    sentiment: 5,
    gains: ['Maggiore empowerment del paziente', 'Migliore compliance alle cure'],
    painPoints: ['Difficoltà a tradurre concetti medici complessi senza perdere accuratezza'],
    kpis: ['Indice di leggibilità (es. Gulpease) ottimale', 'Gradimento dei pazienti'],
    systems: ['Strumenti di analisi del testo', 'CMS sito pubblico']
  }
];
