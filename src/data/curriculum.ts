import { ModuleId, TopicLesson } from '../types/learning';

export interface ModuleMeta {
  id: ModuleId;
  name: string;
  shortName: string;
  examDate: string; // YYYY-MM-DD
  examLabel: string;
  color: string;
  badgeClass: string;
}

export const MODULES: ModuleMeta[] = [
  {
    id: 'gp1',
    name: 'Grundlagen der Programmierung 1 (C)',
    shortName: 'GP1',
    examDate: '2027-01-16',
    examLabel: '16.01.2027',
    color: '#3b82f6',
    badgeClass: 'badge-gp1',
  },
  {
    id: 'mg1_algebra',
    name: 'MG1: Lineare Algebra & Logik',
    shortName: 'MG1 Algebra',
    examDate: '2027-01-18',
    examLabel: '18.01.2027',
    color: '#8b5cf6',
    badgeClass: 'badge-mg1',
  },
  {
    id: 'mg1_analysis',
    name: 'MG1: Analysis & Differentialrechnung',
    shortName: 'MG1 Analysis',
    examDate: '2027-01-18',
    examLabel: '18.01.2027',
    color: '#a855f7',
    badgeClass: 'badge-mg1',
  },
  {
    id: 'mg1_mue',
    name: 'MG1: Mathematische Übungen (MÜ)',
    shortName: 'MG1 MÜ',
    examDate: '2027-01-18',
    examLabel: '18.01.2027',
    color: '#ec4899',
    badgeClass: 'badge-mue',
  },
  {
    id: 'inf1',
    name: 'Informatik 1 (Digitaltechnik, Rechner, Automaten)',
    shortName: 'INF1',
    examDate: '2027-01-28',
    examLabel: '28.01.2027',
    color: '#10b981',
    badgeClass: 'badge-inf1',
  },
];

export const CURRICULUM: TopicLesson[] = [
  // ================= GP1 =================
  {
    id: 'gp1-basics',
    module: 'gp1',
    chapter: 1,
    learningGoal: 'Nach dieser Einheit kannst du die C-Build-Pipeline erklären, Typumwandlungen sicher einsetzen und Kontrollstrukturen sowie printf/scanf fehlerfrei anwenden.',
    estimatedMinutes: 45,
    title: 'C-Grundlagen, Datentypen, Operatoren & I/O',
    subtitle: 'Build-Pipeline, Integer-Division, Schleifen, printf/scanf',
    definition:
      'C ist eine statisch typisierte, kompilierte Programmiersprache. Jeder Übersetzungsvorgang durchläuft die 4 Phasen: Präprozessor (#include, #define) → Compiler (C nach Assembler) → Assembler (Objektcode .o) → Linker (Verbinden mit libc zur ausführbaren Datei).',
    intuition:
      'Stell dir den Compiler wie einen strengen Übersetzer vor: Er prüft jeden Typ vorab. Bei 5 / 2 sieht er zwei Ganzzahlen (int) und verwirft den Rest gnadenlos (= 2), außer du zwingst ihn mit (double)5 / 2 zur Gleitkomma-Rechnung.',
    codeExample: `#include <stdio.h>

int main(void) {
    int a = 5, b = 2;
    double erg = (double)a / b; // Expliziter Cast -> 2.50
    printf("Ergebnis: %.2lf\\n", erg);
    return 0;
}`,
    pitfalls: [
      'if (x = 5) statt if (x == 5): weist x den Wert 5 zu und ist immer wahr!',
      'scanf("%lf", &x) benötigt bei double zwingend %lf und den Adressoperator &.',
      'Semikolon direkt nach for(...); oder while(...); erzeugt eine leere Schleife.',
    ],
    checklist: [
      '4 Phasen der Build-Pipeline (Präprozessor → Compiler → Assembler → Linker) erklären',
      'Integer-Division vs. explizites Casting (double)a / b sicher anwenden',
      'for-, while- und do-while-Schleifen inklusive break/continue fehlerfrei schreiben',
    ],
    exercises: [
      {
        id: 'gp1-ex-1',
        type: 'code_tracing',
        prompt: 'Was gibt dieses C-Programm exakt auf der Konsole aus?',
        codeSnippet: `int x = 7, y = 2;
double z = x / y;
printf("%.1lf %d", z, x++ % y);`,
        hint1: 'Achte bei z = x / y darauf, welchen Typ x und y haben, bevor zugewiesen wird.',
        hint2: 'x++ ist Post-Inkrement: für % wird noch der alte Wert 7 verwendet.',
        solutionSteps: [
          'x / y ist eine Integer-Division: 7 / 2 = 3 (Rest fällt weg). Erst danach wird 3 in double 3.0 umgewandelt.',
          'x++ % y nutzt zuerst x = 7: 7 % 2 = 1. Danach wird x auf 8 erhöht.',
          'Ausgabe mit %.1lf und %d: "3.0 1".',
        ],
        answer: '3.0 1',
      },
      {
        id: 'gp1-ex-2',
        type: 'code_fill',
        prompt: 'Vervollständige die Schleife, die alle geraden Zahlen von 2 bis 20 (inklusive) aufsummiert:',
        codeSnippet: `int sum = 0;
for (int i = 2; ______; ______) {
    sum += i;
}`,
        hint1: 'Die Bedingung muss 20 einschließen (<= 20).',
        hint2: 'Die Schrittweite soll immer 2 betragen (i += 2).',
        solutionSteps: [
          'Startwert ist i = 2.',
          'Bedingung: i <= 20.',
          'Inkrement: i += 2.',
        ],
        answer: 'i <= 20; i += 2',
      },
    ],
    flashcards: [
      {
        id: 'fc-gp1-1',
        topicId: 'gp1-basics',
        module: 'gp1',
        front: 'Nenne die 4 Phasen der C-Übersetzungspipeline in der richtigen Reihenfolge.',
        back: '1. Präprozessor → 2. Compiler → 3. Assembler → 4. Linker',
      },
      {
        id: 'fc-gp1-2',
        topicId: 'gp1-basics',
        module: 'gp1',
        front: 'Was ist der Unterschied zwischen ++i und i++?',
        back: '++i (Pre-Inkrement) erhöht zuerst und liefert den neuen Wert; i++ (Post-Inkrement) liefert erst den alten Wert und erhöht danach.',
      },
    ],
  },
  {
    id: 'gp1-functions-recursion',
    module: 'gp1',
    chapter: 2,
    learningGoal: 'Nach dieser Einheit kannst du Funktionen modular aufbauen, Call-by-Value von Call-by-Reference unterscheiden und rekursive Aufruf-Stacks exakt tracen.',
    estimatedMinutes: 50,
    title: 'Funktionen, Call-by-Value, Stackframes & Rekursion',
    subtitle: 'Speichermodell, Pointer-Parameter & rekursive Zerlegung',
    definition:
      'In C werden Argumente per Call-by-Value übergeben: Die aufgerufene Funktion erhält eine Kopie des Werts in ihrem eigenen Stackframe. Um Originalvariablen zu verändern, übergibt man deren Speicheradresse (Pointer).',
    intuition:
      'Jeder Funktionsaufruf legt einen neuen Zettel (Stackframe) auf den Stapel. Wenn eine Funktion sich selbst aufruft (Rekursion), stapeln sich die Zettel, bis der Basisfall erreicht ist – dann werden sie von oben nach unten wieder abgebaut.',
    codeExample: `void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int fak(int n) {
    if (n <= 1) return 1; // Basisfall!
    return n * fak(n - 1);
}`,
    pitfalls: [
      'Basisfall bei Rekursion vergessen → Endlosrekursion → Stack Overflow!',
      'Pointer auf eine lokale Variable zurückgeben (Dangling Pointer, da Stackframe nach return verfällt).',
    ],
    checklist: [
      'Call-by-Value vs. Pointer-Übergabe im Speicherbild zeichnen',
      'Rekursive Funktionen mit Basisfall und Rekursionsschritt entwerfen',
      'Stackframes beim Rekursions-Tracing Schritt für Schritt auswerten',
    ],
    exercises: [
      {
        id: 'gp1-ex-3',
        type: 'code_tracing',
        prompt: 'Welchen Wert gibt f(4) zurück?',
        codeSnippet: `int f(int n) {
    if (n <= 1) return 1;
    return n + f(n - 2);
}`,
        hint1: 'Verfolge die Aufrufe: f(4) → 4 + f(2) → ...',
        hint2: 'f(2) ruft f(0) auf, und 0 <= 1 greift beim Basisfall!',
        solutionSteps: [
          'f(4) = 4 + f(2)',
          'f(2) = 2 + f(0)',
          'f(0) = 1 (Basisfall n <= 1)',
          'Rückwärts einsetzen: f(2) = 2 + 1 = 3, f(4) = 4 + 3 = 7.',
        ],
        answer: '7',
      },
    ],
    flashcards: [
      {
        id: 'fc-gp1-3',
        topicId: 'gp1-functions-recursion',
        module: 'gp1',
        front: 'Welche zwei Bestandteile braucht jede korrekte rekursive Funktion?',
        back: '1. Einen Basisfall (Abbruchbedingung) ohne Selbstaufruf. 2. Einen Rekursionsschritt, der das Problem Richtung Basisfall verkleinert.',
      },
    ],
  },
  {
    id: 'gp1-arrays-strings-structs',
    module: 'gp1',
    chapter: 3,
    learningGoal: 'Nach dieser Einheit kannst du 1D/2D-Arrays, nullterminierte C-Strings und eigene Structs sicher deklarieren, durchlaufen und an Funktionen übergeben.',
    estimatedMinutes: 50,
    title: 'Arrays (1D/2D), C-Strings & Structs',
    subtitle: 'Array-Decay, Nullterminator \\0, strcmp & Pfeiloperator ->',
    definition:
      'Arrays liegen zusammenhängend im Speicher (Index 0 bis N-1). Strings sind char-Arrays mit abschließendem Nullbyte "\\0". Structs bündeln heterogene Daten; über Pointer greift man mit -> statt . zu.',
    intuition:
      'Ohne "\\0" weiß printf("%s", s) nicht, wo das Wort aufhört, und liest einfach im Speicher weiter. Und arr == brr vergleicht bei Strings nur Hausnummern (Adressen), niemals den Text!',
    codeExample: `typedef struct {
    char name[32];
    int punkte;
} Studi;

void bonus(Studi *s) {
    s->punkte += 5; // entspricht (*s).punkte += 5;
}`,
    pitfalls: [
      'Strings mit == vergleichen statt strcmp(a, b) == 0.',
      'Platz für das Nullbyte \\0 vergessen (für 5 Zeichen braucht man char s[6]).',
      'Out-of-Bounds-Zugriff auf arr[N] (C prüft keine Grenzen!).',
    ],
    checklist: [
      '1D/2D-Arrays an Funktionen übergeben (Spaltenzahl bei 2D angeben)',
      'strlen, strcpy, strcmp sicher anwenden',
      'typedef struct definieren und mit . sowie -> darauf zugreifen',
    ],
    exercises: [
      {
        id: 'gp1-ex-4',
        type: 'code_tracing',
        prompt: 'Was gibt dieser Code aus?',
        codeSnippet: `char s[] = "THI";
printf("%zu %zu", sizeof(s), strlen(s));`,
        hint1: 'sizeof zählt alle Bytes im Array inklusive Nullterminator.',
        hint2: 'strlen zählt nur die Zeichen bis zum ersten \\0.',
        solutionSteps: [
          '"THI" besteht aus T, H, I und \\0 → 4 Bytes für sizeof(s).',
          'strlen(s) zählt nur T, H, I → 3.',
        ],
        answer: '4 3',
      },
    ],
    flashcards: [
      {
        id: 'fc-gp1-4',
        topicId: 'gp1-arrays-strings-structs',
        module: 'gp1',
        front: 'Wie vergleicht man zwei C-Strings s1 und s2 korrekt auf Gleichheit?',
        back: 'Mit strcmp(s1, s2) == 0 (aus <string.h>). Niemals mit s1 == s2!',
      },
    ],
  },
  {
    id: 'gp1-pointers-malloc-lists',
    module: 'gp1',
    chapter: 4,
    learningGoal: 'Nach dieser Einheit kannst du Zeiger-Arithmetik anwenden, dynamischen Heap-Speicher ohne Memory-Leaks verwalten und verkettete Listen implementieren.',
    estimatedMinutes: 60,
    title: 'Pointer, malloc/free & Verkettete Listen',
    subtitle: 'Heap-Speicher, Pointer-Arithmetik & Node-Verkettung',
    definition:
      'Dynamischer Speicher wird zur Laufzeit mit malloc/calloc auf dem Heap angefordert, auf NULL geprüft und mit free wieder freigegeben. Verkettete Listen bestehen aus Knoten (struct Node) mit Nutzdaten und einem next-Pointer.',
    intuition:
      'Der Heap ist wie ein Mietlager: Du bekommst einen Schlüssel (Pointer) von malloc. Wenn du gehst, musst du mit free kündigen – sonst entsteht ein Memory Leak.',
    codeExample: `typedef struct Node {
    int val;
    struct Node *next;
} Node;

Node* push_front(Node *head, int v) {
    Node *n = malloc(sizeof(Node));
    if (!n) return head;
    n->val = v;
    n->next = head;
    return n;
}`,
    pitfalls: [
      'Memory Leak: malloc ohne passendes free.',
      'Use-After-Free: Speicher nach free() weiterlesen oder dereferenzieren.',
      'Beim Durchlaufen einer Liste den head-Pointer überschreiben statt cur = head.',
    ],
    checklist: [
      'malloc/calloc/realloc mit NULL-Check und free sicher anwenden',
      'Einfach verkettete Liste: Einfügen, Suchen, Löschen und komplettes Freigeben',
      'Pointer-Arithmetik (p + 1 springt um sizeof(*p) Bytes) verstehen',
    ],
    exercises: [
      {
        id: 'gp1-ex-5',
        type: 'code_fill',
        prompt: 'Vervollständige das Freigeben einer gesamten verketteten Liste ohne Use-After-Free:',
        codeSnippet: `Node *cur = head;
while (cur != NULL) {
    Node *tmp = ______;
    free(cur);
    cur = ______;
}`,
        hint1: 'Du musst dir den Nachfolger merken, BEVOR du cur mit free() freigibst.',
        hint2: 'Danach rückst du cur auf den gemerkten Nachfolger tmp.',
        solutionSteps: [
          'Node *tmp = cur->next;',
          'free(cur);',
          'cur = tmp;',
        ],
        answer: 'cur->next; / tmp;',
      },
    ],
    flashcards: [
      {
        id: 'fc-gp1-5',
        topicId: 'gp1-pointers-malloc-lists',
        module: 'gp1',
        front: 'Warum darf man nach free(cur) nicht mehr cur = cur->next schreiben?',
        back: 'Weil der Speicher von cur bereits freigegeben wurde (Use-After-Free / undefiniertes Verhalten). Man muss cur->next vorher in einer Hilfsvariable sichern.',
      },
    ],
  },

  // ================= MG1 ALGEBRA =================
  {
    id: 'mg1-alg-logic-sets',
    module: 'mg1_algebra',
    chapter: 1,
    learningGoal: 'Nach dieser Einheit kannst du logische Aussagen mit Wahrheitstafeln und De Morgan umformen sowie Abbildungen sicher auf Injektivität, Surjektivität und Bijektivität prüfen.',
    estimatedMinutes: 45,
    title: 'Aussagenlogik, Mengen & Abbildungen',
    subtitle: 'De Morgan, Implikation, Injektiv/Surjektiv/Bijektiv',
    definition:
      'Die Implikation A ⇒ B ist nur dann falsch, wenn A wahr und B falsch ist. Eine Abbildung f: A → B heißt injektiv (höchstens ein Urbild), surjektiv (mindestens ein Urbild) und bijektiv (beides, genau dann umkehrbar).',
    intuition:
      'Injektiv = keine zwei Pfeile treffen dasselbe Ziel. Surjektiv = jedes Ziel in B wird mindestens einmal getroffen. Bijektiv = perfekte 1-zu-1-Paarung.',
    formulaLatex: '\\neg(A \\land B) \\equiv \\neg A \\lor \\neg B \\qquad (A \\Rightarrow B) \\equiv (\\neg B \\Rightarrow \\neg A)',
    pitfalls: [
      'Implikation A ⇒ B ist wahr, sobald A falsch ist (ex falso quodlibet).',
      'Bei Injektivität/Surjektivität immer genau auf den gegebenen Zielbereich B achten (z. B. ℝ vs. ℝ₀⁺).',
    ],
    checklist: [
      'Wahrheitstafeln aufstellen und De Morgan / Kontraposition anwenden',
      'Injektivität, Surjektivität und Bijektivität formal beweisen',
    ],
    exercises: [
      {
        id: 'mg1-alg-ex-1',
        type: 'calculation',
        prompt: 'Prüfe, ob f: ℝ → ℝ mit f(x) = x² + 1 injektiv und/oder surjektiv ist.',
        hint1: 'Für Injektivität: Gibt es zwei verschiedene x mit demselben f(x)?',
        hint2: 'Für Surjektivität: Wird z. B. y = 0 erreicht?',
        solutionSteps: [
          'Nicht injektiv, da f(-1) = 2 = f(1), aber -1 ≠ 1.',
          'Nicht surjektiv, da x² + 1 ≥ 1 für alle x ∈ ℝ, also hat y = 0 kein Urbild.',
        ],
        answer: 'Weder injektiv noch surjektiv',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-alg-1',
        topicId: 'mg1-alg-logic-sets',
        module: 'mg1_algebra',
        front: 'Wann genau ist die Implikation A ⇒ B falsch?',
        back: 'Ausschließlich dann, wenn A wahr (1) und B falsch (0) ist.',
      },
    ],
  },
  {
    id: 'mg1-alg-induction-lgs',
    module: 'mg1_algebra',
    chapter: 2,
    learningGoal: 'Nach dieser Einheit kannst du vollständige Induktionsbeweise formal sauber führen, lineare Gleichungssysteme mit Gauß lösen und Determinanten berechnen.',
    estimatedMinutes: 55,
    title: 'Vollständige Induktion, LGS, Matrizen & Determinanten',
    subtitle: '4-Schritte-Induktion, Gauß-Algorithmus, Sarrus & Invertierbarkeit',
    definition:
      'Vollständige Induktion beweist Aussagen für alle n ≥ n₀ über IA, IV, IB und IS. Ein LGS (A|b) wird per Gauß auf Zeilenstufenform gebracht. Eine quadratische Matrix A ist genau dann invertierbar, wenn det(A) ≠ 0.',
    intuition:
      'Induktion ist wie Domino: Der erste Stein fällt (IA), und jeder Stein stößt den nächsten um (IS). Beim Gauß-Algorithmus eliminierst du schrittweise Unbekannte unterhalb der Hauptdiagonale.',
    formulaLatex: '\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc \\qquad \\sum_{k=1}^{n} k = \\frac{n(n+1)}{2}',
    pitfalls: [
      'Im Induktionsschritt die Behauptung schon voraussetzen (Zirkelschluss!).',
      'Regel von Sarrus auf 4×4-Matrizen anwenden (gilt NUR für 3×3!).',
    ],
    checklist: [
      'Induktionsbeweis formal sauber mit IA, IV, IB, IS aufschreiben',
      'LGS mit Gauß lösen (eindeutig, unendlich viele mit Parameter, oder unlösbar)',
      'Determinanten (2×2, 3×3 Sarrus, Laplace) und Inverse berechnen',
    ],
    exercises: [
      {
        id: 'mg1-alg-ex-2',
        type: 'calculation',
        prompt: 'Für welche Werte von t ∈ ℝ ist die Matrix A = [[2, t], [4, 6]] nicht invertierbar?',
        hint1: 'Eine Matrix ist genau dann nicht invertierbar, wenn det(A) = 0.',
        hint2: 'Berechne 2·6 - 4·t = 0.',
        solutionSteps: [
          'det(A) = 2 · 6 - 4 · t = 12 - 4t.',
          'Setze det(A) = 0 ⇒ 12 - 4t = 0 ⇒ t = 3.',
        ],
        answer: 't = 3',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-alg-2',
        topicId: 'mg1-alg-induction-lgs',
        module: 'mg1_algebra',
        front: 'Wann ist eine quadratische Matrix A invertierbar?',
        back: 'Genau dann, wenn det(A) ≠ 0 (bzw. Rang(A) = n).',
      },
    ],
  },

  // ================= MG1 ANALYSIS =================
  {
    id: 'mg1-ana-sequences-series',
    module: 'mg1_analysis',
    chapter: 1,
    learningGoal: 'Nach dieser Einheit kannst du Grenzwerte von Folgen bestimmen und Reihen mit Quotienten-, Wurzel- und Leibnizkriterium sicher auf Konvergenz untersuchen.',
    estimatedMinutes: 50,
    title: 'Folgen, Reihen & Grenzwerte',
    subtitle: 'Potenz-Kürzen, Geometrische Reihe, Quotienten- & Leibniz-Kriterium',
    definition:
      'Eine Reihe ∑ aₖ konvergiert nur, wenn aₖ → 0 (notwendig, nicht hinreichend!). Die geometrische Reihe ∑ qᵏ konvergiert für |q| < 1 gegen 1/(1-q).',
    intuition:
      'Bei Brüchen wie (3n² + 1)/(2n² - n) dominiert für n → ∞ immer die höchste Potenz von n – der Rest wird im Verhältnis winzig.',
    formulaLatex: '\\sum_{k=0}^{\\infty} q^k = \\frac{1}{1-q} \\; (|q| < 1) \\qquad \\lim_{n\\to\\infty}\\left(1+\\frac{1}{n}\\right)^n = e',
    pitfalls: [
      'Aus lim aₖ = 0 fälschlich auf Konvergenz schließen (Gegenbeispiel: harmonische Reihe ∑ 1/k divergiert!).',
      'Bei der geometrischen Reihe den Startindex k=1 statt k=0 übersehen.',
    ],
    checklist: [
      'Grenzwerte gebrochen-rationaler Folgen durch Kürzen der höchsten Potenz bestimmen',
      'Geometrische Reihe erkennen und Grenzwert berechnen',
      'Quotienten-, Wurzel- und Leibniz-Kriterium sicher anwenden',
    ],
    exercises: [
      {
        id: 'mg1-ana-ex-1',
        type: 'calculation',
        prompt: 'Berechne den Grenzwert der Reihe ∑ (ab k=0 bis ∞) von (2/3)ᵏ.',
        hint1: 'Es ist eine geometrische Reihe mit q = 2/3.',
        hint2: 'Nutze 1 / (1 - q).',
        solutionSteps: [
          '|q| = 2/3 < 1 ⇒ Reihe konvergiert.',
          'Grenzwert = 1 / (1 - 2/3) = 1 / (1/3) = 3.',
        ],
        answer: '3',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-ana-1',
        topicId: 'mg1-ana-sequences-series',
        module: 'mg1_analysis',
        front: 'Konvergiert die harmonische Reihe ∑ (1/k)?',
        back: 'Nein! Obwohl 1/k → 0 eine Nullfolge ist, divergiert die harmonische Reihe.',
      },
    ],
  },
  {
    id: 'mg1-ana-diff',
    module: 'mg1_analysis',
    chapter: 2,
    learningGoal: 'Nach dieser Einheit kannst du Funktionen auf Stetigkeit prüfen, komplexe Terme ableiten und unbestimmte Grenzwerte mit der Regel von L’Hôpital lösen.',
    estimatedMinutes: 50,
    title: 'Stetigkeit, Differentialrechnung & L’Hôpital',
    subtitle: 'Produkt-/Quotienten-/Kettenregel, Extrema & Grenzwerte',
    definition:
      'f ist stetig in x₀, wenn links- und rechtsseitiger Grenzwert gleich f(x₀) sind. Bei unbestimmten Ausdrücken 0/0 oder ∞/∞ darf nach L’Hôpital Zähler und Nenner getrennt abgeleitet werden.',
    intuition:
      'Die Kettenregel schält eine Zwiebel von außen nach innen: erst die äußere Funktion ableiten (Inneres stehen lassen), dann mit der inneren Ableitung multiplizieren.',
    formulaLatex: '(f(g(x)))^{\\prime} = f^{\\prime}(g(x)) \\cdot g^{\\prime}(x) \\qquad \\lim \\frac{f(x)}{g(x)} = \\lim \\frac{f^{\\prime}(x)}{g^{\\prime}(x)}',
    pitfalls: [
      'Innere Ableitung bei der Kettenregel vergessen!',
      'L’Hôpital anwenden, obwohl gar kein 0/0 oder ∞/∞ vorliegt.',
    ],
    checklist: [
      'Stetigkeit an Nahtstellen abschnittsweiser Funktionen prüfen',
      'Produkt-, Quotienten- und Kettenregel fehlerfrei anwenden',
      'Extrema (f\'=0, f\'\'≠0) und Wendepunkte (f\'\'=0, f\'\'\'≠0) bestimmen',
    ],
    exercises: [
      {
        id: 'mg1-ana-ex-2',
        type: 'calculation',
        prompt: 'Berechne die Ableitung f\'(x) von f(x) = e^(3x²).',
        hint1: 'Wende die Kettenregel an: äußere Funktion e^(u), innere Funktion u = 3x².',
        hint2: 'Die Ableitung von 3x² ist 6x.',
        solutionSteps: [
          'Äußere Ableitung: e^(3x²)',
          'Innere Ableitung: 6x',
          'Produkt: f\'(x) = 6x · e^(3x²).',
        ],
        answer: '6x · e^(3x²)',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-ana-2',
        topicId: 'mg1-ana-diff',
        module: 'mg1_analysis',
        front: 'Wann darf die Regel von L’Hôpital angewendet werden?',
        back: 'Nur bei unbestimmten Ausdrücken der Form 0/0 oder ∞/∞.',
      },
    ],
  },

  // ================= MG1 MÜ =================
  {
    id: 'mg1-mue-training',
    module: 'mg1_mue',
    chapter: 1,
    learningGoal: 'Nach dieser Einheit kannst du Betragsungleichungen durch saubere Fallunterscheidungen lösen und Umkehrfunktionen inklusive Definitionsbereich bestimmen.',
    estimatedMinutes: 40,
    title: 'MÜ-Rechentraining: Betragsungleichungen & Umkehrfunktion',
    subtitle: 'Kleinschrittige Klausur-Rechenwege für die 1,0',
    definition:
      'In den Mathematischen Übungen (MÜ) zählen saubere Fallunterscheidungen bei Beträgen und exakte Definitions-/Wertebereiche bei Umkehrfunktionen.',
    intuition:
      'Teile jeden Betrag |term| an seiner Nullstelle in zwei Fälle: term ≥ 0 (Betrag fällt weg) und term < 0 (Minuszeichen davor!). Vergiss am Ende nie den Schnitt mit der Fallbedingung.',
    formulaLatex: '|x - a| < r \\iff a - r < x < a + r \\qquad f(f^{-1}(y)) = y',
    pitfalls: [
      'Bei Multiplikation mit einer negativen Zahl dreht sich das Ungleichheitszeichen um!',
      'Lösungsmenge eines Falls nicht mit der Fallbedingung schneiden.',
    ],
    checklist: [
      'Betragsungleichungen mit sauberer Fallunterscheidung lösen',
      'Umkehrfunktion inklusive D_{f⁻¹} = W_f bestimmen',
    ],
    exercises: [
      {
        id: 'mg1-mue-ex-1',
        type: 'calculation',
        prompt: 'Bestimme die Lösungsmenge von |2x - 4| ≤ 6.',
        hint1: 'Schreibe die Betragsungleichung als Doppelungleichung -6 ≤ 2x - 4 ≤ 6.',
        hint2: 'Addiere 4 auf allen Seiten und teile dann durch 2.',
        solutionSteps: [
          '-6 ≤ 2x - 4 ≤ 6',
          '+4: -2 ≤ 2x ≤ 10',
          ':2: -1 ≤ x ≤ 5 ⇒ L = [-1, 5].',
        ],
        answer: '[-1, 5]',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-mue-1',
        topicId: 'mg1-mue-training',
        module: 'mg1_mue',
        front: 'Wie lautet der Definitionsbereich der Umkehrfunktion f⁻¹?',
        back: 'Der Definitionsbereich von f⁻¹ ist immer der Wertebereich von f (D_{f⁻¹} = W_f).',
      },
    ],
  },

  // ================= INF1 =================
  {
    id: 'inf1-numbers-ieee754',
    module: 'inf1',
    chapter: 1,
    learningGoal: 'Nach dieser Einheit kannst du Zahlen zwischen Dezimal, Binär und Hex umrechnen, im Zweierkomplement addieren und 32-Bit IEEE-754-Gleitkommazahlen kodieren.',
    estimatedMinutes: 45,
    title: 'Zahlensysteme, Zweierkomplement & IEEE 754',
    subtitle: 'Binär/Hex, negative Zahlen & 32-Bit Gleitkommazahlen',
    definition:
      'Negative Ganzzahlen werden im Zweierkomplement dargestellt (alle Bits invertieren + 1). IEEE 754 Single Precision (32 Bit) nutzt 1 Vorzeichenbit V, 8 Exponentbits E (Bias 127) und 23 Mantissenbits M.',
    intuition:
      'Beim Zweierkomplement hat das linkeste Bit (MSB) das Gewicht -2^(n-1). Bei IEEE 754 wird die Zahl immer auf 1,xxxx · 2^e normiert – die führende 1 vor dem Komma spart man sich im Speicher!',
    formulaLatex: '(-1)^V \\cdot (1 + M) \\cdot 2^{E - 127}',
    pitfalls: [
      'Bei IEEE 754 den Bias 127 vergessen oder die implizite führende 1 in die Mantisse schreiben.',
      'Beim Zweierkomplement nach dem Invertieren das +1 vergessen.',
    ],
    checklist: [
      'Dezimal ↔ Binär ↔ Hexadezimal (4er-Blöcke) blitzschnell umrechnen',
      'Zweierkomplement bilden, addieren und Overflow erkennen',
      'IEEE 754 (32 Bit) vorwärts und rückwärts berechnen',
    ],
    exercises: [
      {
        id: 'inf1-ex-1',
        type: 'calculation',
        prompt: 'Stelle -13 im 8-Bit-Zweierkomplement dar.',
        hint1: 'Schreibe zuerst +13 in 8-Bit Binär: 0000 1101.',
        hint2: 'Invertiere alle Bits (1111 0010) und addiere +1.',
        solutionSteps: [
          '+13 = 0000 1101',
          'Invertieren (Einerkomplement): 1111 0010',
          '+1 addieren: 1111 0011.',
        ],
        answer: '11110011',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-1',
        topicId: 'inf1-numbers-ieee754',
        module: 'inf1',
        front: 'Wie lautet der Bias bei IEEE 754 Single Precision (32 Bit)?',
        back: '127 (bei 8 Exponentbits: E = e + 127).',
      },
    ],
  },
  {
    id: 'inf1-digital-kv',
    module: 'inf1',
    chapter: 2,
    learningGoal: 'Nach dieser Einheit kannst du Wahrheitstabellen in DNF/KNF überführen, Boolesche Funktionen mit KV-Diagrammen minimieren und als Gatter-Schaltung zeichnen.',
    estimatedMinutes: 50,
    title: 'Digitaltechnik, Boolesche Algebra & KV-Diagramme',
    subtitle: 'DNF/KNF, Karnaugh-Veitch-Minimierung & Addierer',
    definition:
      'Boolesche Funktionen lassen sich als DNF (ODER-Verknüpfung von Mintermen) darstellen und mit KV-Diagrammen durch Zweierpotenz-Blöcke (1, 2, 4, 8) minimal vereinfachen.',
    intuition:
      'Ein KV-Diagramm ist wie eine gefaltete Wahrheitstafel: Benachbarte Felder unterscheiden sich immer nur in genau einer Variable (Gray-Code) – deshalb darfst du Blöcke auch über die Ränder hinweg bilden!',
    formulaLatex: '\\overline{A \\cdot B} = \\overline{A} + \\overline{B} \\qquad A + A \\cdot B = A',
    pitfalls: [
      'Im KV-Diagramm 3er- oder 6er-Blöcke bilden (nur Zweierpotenzen 1, 2, 4, 8 erlaubt!).',
      'Gray-Code-Reihenfolge (00, 01, 11, 10) an den Achsen verwechseln.',
    ],
    checklist: [
      'DNF aus Wahrheitstafel ablesen',
      'KV-Diagramme mit maximal großen Zweierpotenz-Blöcken minimieren',
      'Halbaddierer (Sum = A⊕B, Carry = A·B) und Volladdierer erklären',
    ],
    exercises: [
      {
        id: 'inf1-ex-2',
        type: 'theory',
        prompt: 'Vereinfache den booleschen Ausdruck Y = A·B + A·¬B.',
        hint1: 'Klammere A aus: A · (B + ¬B).',
        hint2: 'B + ¬B ist immer 1!',
        solutionSteps: [
          'Y = A · (B + ¬B)',
          'Da B + ¬B = 1 gilt: Y = A · 1 = A.',
        ],
        answer: 'A',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-2',
        topicId: 'inf1-digital-kv',
        module: 'inf1',
        front: 'Welche Blockgrößen sind im KV-Diagramm erlaubt?',
        back: 'Nur Zweierpotenzen: 1, 2, 4, 8, 16 (rechteckig, auch über Ränder hinweg).',
      },
    ],
  },
  {
    id: 'inf1-arch-automata',
    module: 'inf1',
    chapter: 3,
    learningGoal: 'Nach dieser Einheit kannst du den Von-Neumann-Befehlszyklus erklären, Grammatiken in die Chomsky-Hierarchie einordnen und endliche Automaten (DEA/NEA) konstruieren.',
    estimatedMinutes: 50,
    title: 'Rechnerarchitektur, Grammatiken & Endliche Automaten',
    subtitle: 'Von-Neumann-Zyklus, Chomsky-Hierarchie & DEA/NEA',
    definition:
      'Die Von-Neumann-Architektur speichert Code und Daten gemeinsam und arbeitet im Fetch-Decode-Execute-Zyklus. Endliche Automaten (DEA/NEA) erkennen reguläre Sprachen (Chomsky Typ 3).',
    intuition:
      'Ein DEA ist wie ein Getränkeautomat ohne Kurzzeitgedächtnis: Er weiß immer nur, in welchem Zustand er gerade ist, und reagiert auf das nächste Eingabezeichen.',
    formulaLatex: 'G = (V, \\Sigma, R, S) \\qquad \\text{Typ 3 (DEA)} \\subset \\text{Typ 2 (Keller)} \\subset \\text{Typ 1} \\subset \\text{Typ 0}',
    pitfalls: [
      'Beim DEA einen Übergang vergessen (jeder Zustand braucht für JEDES Zeichen aus Σ genau einen Pfeil!).',
      'Das leere Wort ε vergessen zu prüfen (Startzustand = Endzustand?).',
    ],
    checklist: [
      'Fetch-Decode-Execute-Zyklus und Register (PC, IR, SP) erklären',
      'Chomsky-Hierarchie (Typ 0–3) den Automatenmodellen zuordnen',
      'DEA für gegebene reguläre Sprachen (z. B. „endet auf 01“) zeichnen',
    ],
    exercises: [
      {
        id: 'inf1-ex-3',
        type: 'theory',
        prompt: 'Wie viele Zustände braucht ein minimaler DEA über Σ={0,1}, der genau alle Wörter akzeptiert, die auf "01" enden?',
        hint1: 'Du brauchst: Startzustand (noch nichts Passendes), Zustand nach "0", und Endzustand nach "01".',
        hint2: 'Prüfe alle Übergänge (auch bei "1" im Startzustand oder "0" im Endzustand).',
        solutionSteps: [
          'q0 (Start): bei 1 → q0, bei 0 → q1.',
          'q1 (letztes Zeichen 0): bei 0 → q1, bei 1 → q2.',
          'q2 (Endzustand, endet auf 01): bei 0 → q1, bei 1 → q0.',
          'Insgesamt 3 Zustände.',
        ],
        answer: '3 Zustände',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-3',
        topicId: 'inf1-arch-automata',
        module: 'inf1',
        front: 'Was sind die 3 Schritte des Von-Neumann-Befehlszyklus?',
        back: '1. Fetch (Befehl holen) → 2. Decode (Befehl entschlüsseln) → 3. Execute (Befehl ausführen)',
      },
    ],
  },
];
