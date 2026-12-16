import { TopicLesson } from '../types/learning';

export const MG1_ANALYSIS_LESSONS: TopicLesson[] = [
  // ================= MG1 ANALYSIS =================
  {
    id: 'mg1-ana-basics-check',
    module: 'mg1_analysis',
    chapter: 1,
    prerequisite: "Startpunkt – Rechenfundament für die gesamte Analysis (Kap. 1)",
    learningGoal:
      'Nach dieser Einheit beherrschst du Potenz-, Wurzel- und Logarithmengesetze, Bruchterme sowie Ungleichungen mit Fallunterscheidungen fehlerfrei als Fundament für die gesamte Analysis.',
    estimatedMinutes: 45,
    title: 'Grundlagen-Check: Potenzen, Logarithmen & Ungleichungen',
    subtitle: 'Termumformungen, Logarithmengesetze, Beträge & Fallunterscheidungen (Kap. 1)',
    definition:
      'Für a, b > 0 gelten die Logarithmengesetze: ln(a·b) = ln(a) + ln(b), ln(a/b) = ln(a) - ln(b), ln(aʳ) = r·ln(a) sowie e^(ln x) = x (x > 0). Bei Ungleichungen dreht sich das Ungleichheitszeichen um, sobald mit einer negativen Zahl multipliziert oder dividiert wird (deshalb bei Variablen im Nenner stets Fallunterscheidung nach Vorzeichen des Nenners!).',
    intuition:
      'Die meisten Fehler in Analysis-Klausuren passieren nicht bei schweren Sätzen, sondern bei einfachen Umformungen: √(a² + b²) ist NICHT a + b, und √(x²) ist |x| (nicht einfach x!).',
    formulaLatex: '\\ln(a \\cdot b) = \\ln a + \\ln b \\qquad \\sqrt{x^2} = |x| \\qquad a^{-n} = \\frac{1}{a^n}',
    pitfalls: [
      'Aus einer Summe kürzen ("aus Summen kürzen nur die Dummen") oder √(x² + 4) = x + 2 schreiben!',
      'Bei Bruch-Ungleichungen wie 1/(x - 2) > 3 einfach mit (x - 2) multiplizieren, ohne die Fälle x > 2 und x < 2 zu trennen!',
      'Definitionsbereich vergessen: ln(u) braucht u > 0, √u braucht u ≥ 0, Nenner ≠ 0.',
    ],
    checklist: [
      'Potenz-, Wurzel- und Logarithmengesetze fehlerfrei anwenden',
      'Bruch- und Betragsungleichungen mit sauberer Fallunterscheidung lösen',
      'Maximalen Definitionsbereich zusammengesetzter Terme bestimmen',
    ],
    exercises: [
      {
        id: 'mg1-ana-bas-1',
        type: 'calculation',
        prompt: 'Löse die Gleichung 2·ln(x) - ln(x + 6) = 0 für x > 0.',
        hint1: 'Nutze 2·ln(x) = ln(x²) und ln(a) - ln(b) = ln(a/b).',
        hint2: 'ln(u) = 0 ⇔ u = 1. Prüfe am Ende, ob die Lösungen im Definitionsbereich x > 0 liegen!',
        solutionSteps: [
          'ln(x²) - ln(x + 6) = 0 ⇒ ln(x² / (x + 6)) = 0.',
          'Exponentieren (e^...): x² / (x + 6) = 1 ⇒ x² = x + 6 ⇒ x² - x - 6 = 0.',
          'Faktorisieren: (x - 3)(x + 2) = 0 ⇒ x₁ = 3, x₂ = -2.',
          'Da x > 0 gelten muss, entfällt x₂ = -2. Einzige Lösung: x = 3.',
        ],
        answer: 'x = 3',
      },
      {
        id: 'mg1-ana-bas-2',
        type: 'calculation',
        prompt: 'Bestimme die Lösungsmenge der Bruchungleichung (x + 1) / (x - 2) ≥ 2.',
        hint1: 'Definitionsbereich: x ≠ 2. Unterscheide Fall 1 (x > 2) und Fall 2 (x < 2).',
        hint2: 'Im Fall 2 ist (x - 2) < 0 → Ungleichheitszeichen dreht sich um!',
        solutionSteps: [
          'Fall 1 (x > 2): x + 1 ≥ 2(x - 2) ⇒ x + 1 ≥ 2x - 4 ⇒ x ≤ 5. Schnitt mit x > 2: L₁ = (2, 5].',
          'Fall 2 (x < 2): x + 1 ≤ 2(x - 2) ⇒ x + 1 ≤ 2x - 4 ⇒ x ≥ 5. Schnitt mit x < 2: L₂ = ∅.',
          'Gesamtlösung: L = L₁ ∪ L₂ = (2, 5].',
        ],
        answer: 'L = (2, 5]',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-bas-1',
        topicId: 'mg1-ana-basics-check',
        module: 'mg1_analysis',
        front: 'Was ist √(x²) für beliebiges x ∈ ℝ?',
        back: '|x| (Betrag von x, NICHT einfach x, da für x = -3 gilt √((-3)²) = √9 = 3 = |-3|).',
      },
      {
        id: 'fc-mg1-bas-2',
        topicId: 'mg1-ana-basics-check',
        module: 'mg1_analysis',
        front: 'Worauf muss man achten, wenn man eine Ungleichung mit einem Term (x - a) multipliziert?',
        back: 'Fallunterscheidung! Für x > a bleibt das Zeichen gleich; für x < a dreht sich das Ungleichheitszeichen um (x = a ggf. ausschließen).',
      },
    ],
  },
  {
    id: 'mg1-ana-real-functions',
    module: 'mg1_analysis',
    chapter: 2,
    prerequisite: "Baut auf Kap. 1 (Terme, Logarithmen & Ungleichungen) auf (Kap. 2)",
    learningGoal:
      'Nach dieser Einheit kannst du für reelle Funktionen Definitions- und Wertebereich, Symmetrie, Monotonie, Beschränktheit und Umkehrfunktionen sicher bestimmen.',
    estimatedMinutes: 50,
    title: 'Reelle Funktionen: Eigenschaften & Umkehrfunktion',
    subtitle: 'Definitions-/Wertebereich, Symmetrie, Monotonie, Beschränktheit & f⁻¹ (Kap. 2)',
    definition:
      'Eine Funktion f: D → ℝ heißt gerade (achsensymmetrisch zur y-Achse), falls f(-x) = f(x), und ungerade (punktsymmetrisch zum Ursprung), falls f(-x) = -f(x). Sie heißt streng monoton wachsend, wenn aus x₁ < x₂ folgt f(x₁) < f(x₂). Jede streng monotone Funktion ist injektiv und besitzt auf ihrem Wertebereich W_f eine eindeutige Umkehrfunktion f⁻¹: W_f → D.',
    intuition:
      'Um die Umkehrfunktion f⁻¹ zu finden, schreibst du y = f(x), löst nach x auf und tauschst am Ende (falls gewünscht) x und y. Wichtig: Der Definitionsbereich von f⁻¹ ist immer der Wertebereich von f!',
    formulaLatex: 'f(-x) = f(x) \\text{ (gerade)} \\qquad f(-x) = -f(x) \\text{ (ungerade)} \\qquad D_{f^{-1}} = W_f',
    pitfalls: [
      'Bei Symmetrieprüfung muss zuerst geprüft werden, ob der Definitionsbereich D symmetrisch zu 0 ist!',
      'Beim Auflösen nach x (z. B. x² = y) das richtige Vorzeichen der Wurzel anhand des Definitionsbereichs von f wählen.',
    ],
    checklist: [
      'Maximalen Definitionsbereich D_f (Brüche, Wurzeln, Logarithmen) bestimmen',
      'Gerade/ungerade Symmetrie rechnerisch über f(-x) prüfen',
      'Umkehrfunktion f⁻¹ inklusive D_{f⁻¹} und W_{f⁻¹} bestimmen',
    ],
    exercises: [
      {
        id: 'mg1-ana-func-1',
        type: 'calculation',
        prompt: 'Bestimme den maximalen Definitionsbereich von f(x) = ln(x - 1) / √(9 - x²).',
        hint1: 'Zähler: ln(x - 1) verlangt x - 1 > 0. Nenner: √(9 - x²) verlangt 9 - x² > 0 (strikt > 0, da im Nenner!).',
        hint2: 'Schneide beide Bedingungen.',
        solutionSteps: [
          'Bedingung 1 (Logarithmus): x - 1 > 0 ⇒ x > 1.',
          'Bedingung 2 (Wurzel im Nenner): 9 - x² > 0 ⇒ x² < 9 ⇒ -3 < x < 3.',
          'Schnitt beider Bedingungen: 1 < x < 3 ⇒ D_f = (1, 3).',
        ],
        answer: 'D_f = (1, 3)',
      },
      {
        id: 'mg1-ana-func-2',
        type: 'calculation',
        prompt: 'Bestimme die Umkehrfunktion f⁻¹(x) und ihren Definitionsbereich für f: [0, ∞) → ℝ mit f(x) = e^(2x) + 1.',
        hint1: 'Bestimme zuerst den Wertebereich W_f für x ≥ 0: e^(2x) ≥ 1 ⇒ f(x) ≥ 2.',
        hint2: 'Löse y = e^(2x) + 1 nach x auf (mit ln).',
        solutionSteps: [
          'Wertebereich: Für x ≥ 0 ist e^(2x) ∈ [1, ∞) ⇒ W_f = [2, ∞) = D_{f⁻¹}.',
          'y = e^(2x) + 1 ⇒ y - 1 = e^(2x) ⇒ ln(y - 1) = 2x ⇒ x = 0,5 · ln(y - 1).',
          'Variablen tauschen: f⁻¹(x) = 0,5 · ln(x - 1) mit D_{f⁻¹} = [2, ∞).',
        ],
        answer: 'f⁻¹(x) = 0,5 · ln(x - 1), D_{f⁻¹} = [2, ∞)',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-func-1',
        topicId: 'mg1-ana-real-functions',
        module: 'mg1_analysis',
        front: 'Wann ist eine reelle Funktion f garantiert umkehrbar (auf ihrem Wertebereich)?',
        back: 'Wenn sie streng monoton (wachsend oder fallend) ist – denn strenge Monotonie impliziert Injektivität.',
      },
      {
        id: 'fc-mg1-func-2',
        topicId: 'mg1-ana-real-functions',
        module: 'mg1_analysis',
        front: 'Wie prüft man, ob f(x) gerade oder ungerade ist?',
        back: 'Man setzt -x ein: f(-x) = f(x) → gerade (y-Achse); f(-x) = -f(x) → ungerade (Ursprung).',
      },
    ],
  },
  {
    id: 'mg1-ana-sequences-series',
    module: 'mg1_analysis',
    chapter: 3,
    prerequisite: "Baut auf Kap. 1–2 (Beträge, Ungleichungen & Funktionen) auf (Kap. 3 & 4)",
    learningGoal:
      'Nach dieser Einheit kannst du Grenzwerte von Folgen bestimmen und Reihen mit geometrischer Reihe, Quotienten-, Wurzel-, Majoranten- und Leibnizkriterium sicher auf Konvergenz untersuchen.',
    estimatedMinutes: 60,
    title: 'Folgen, Reihen & Konvergenzkriterien',
    subtitle: 'Potenz-Kürzen, Geometrische Reihe, Quotienten-, Wurzel- & Leibniz-Kriterium (Kap. 3 & 4)',
    definition:
      'Eine Reihe ∑ aₖ konvergiert nur, wenn aₖ → 0 (notwendiges, aber NICHT hinreichendes Kriterium!). Die geometrische Reihe ∑ qᵏ konvergiert für |q| < 1 gegen 1/(1-q). Quotientenkriterium: Konvergenz falls lim |aₖ₊₁/aₖ| < 1, Divergenz falls > 1. Leibnizkriterium: Eine alternierende Reihe ∑ (-1)ᵏ bₖ konvergiert, wenn bₖ eine monoton fallende Nullfolge ist.',
    intuition:
      'Bei Brüchen wie (3n² + 1)/(2n² - n) dominiert für n → ∞ immer die höchste Potenz von n. Bei Reihen mit Fakultäten (k!) oder Potenzen (2ᵏ) ist das Quotientenkriterium dein bester Freund; bei (... )ᵏ das Wurzelkriterium.',
    formulaLatex: '\\sum_{k=0}^{\\infty} q^k = \\frac{1}{1-q} \\; (|q| < 1) \\qquad \\lim_{n\\to\\infty}\\left(1+\\frac{a}{n}\\right)^n = e^a',
    pitfalls: [
      'Aus lim aₖ = 0 fälschlich auf Konvergenz schließen (Gegenbeispiel: harmonische Reihe ∑ 1/k divergiert!).',
      'Bei der geometrischen Reihe den Startindex k=1 statt k=0 übersehen (dann lautet der Wert q/(1-q) statt 1/(1-q)!).',
      'Wenn beim Quotienten- oder Wurzelkriterium genau 1 herauskommt, liefert das Kriterium KEINE Aussage!',
    ],
    checklist: [
      'Grenzwerte gebrochen-rationaler Folgen und von (1 + a/n)ⁿ sicher bestimmen',
      'Geometrische Reihe erkennen und Grenzwert (auch bei Startindex k=1 oder k=2) berechnen',
      'Quotienten-, Wurzel-, Majoranten- und Leibniz-Kriterium sicher anwenden',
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
      {
        id: 'mg1-ana-seq-2',
        type: 'calculation',
        prompt: 'Untersuche die Reihe ∑ (k=1 bis ∞) (k² / 2ᵏ) mit dem Quotientenkriterium auf Konvergenz.',
        hint1: 'Bilde |aₖ₊₁ / aₖ| = ((k+1)² / 2ᵏ⁺¹) · (2ᵏ / k²).',
        hint2: 'Kürze 2ᵏ und berechne den Grenzwert für k → ∞.',
        solutionSteps: [
          '|aₖ₊₁ / aₖ| = ((k+1)² / k²) · (2ᵏ / 2ᵏ⁺¹) = ((k+1)/k)² · (1/2) = (1 + 1/k)² · (1/2).',
          'Für k → ∞ gilt (1 + 1/k)² → 1 ⇒ Grenzwert = 1/2 < 1.',
          'Nach dem Quotientenkriterium konvergiert die Reihe (sogar absolut).',
        ],
        answer: 'Konvergent (Grenzwert des Quotienten = 1/2 < 1)',
      },
      {
        id: 'mg1-ana-seq-3',
        type: 'calculation',
        prompt: 'Berechne den Grenzwert lim (n → ∞) (4n³ - 2n + 5) / (2n³ + 7n²).',
        hint1: 'Teile Zähler und Nenner durch die höchste Potenz n³.',
        hint2: 'Alle Terme mit 1/n, 1/n², 1/n³ gehen gegen 0.',
        solutionSteps: [
          'Kürzen mit n³: (4 - 2/n² + 5/n³) / (2 + 7/n).',
          'Für n → ∞: (4 - 0 + 0) / (2 + 0) = 4 / 2 = 2.',
        ],
        answer: '2',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-ana-1',
        topicId: 'mg1-ana-sequences-series',
        module: 'mg1_analysis',
        front: 'Konvergiert die harmonische Reihe ∑ (1/k)?',
        back: 'Nein! Obwohl 1/k → 0 eine Nullfolge ist, divergiert die harmonische Reihe (aber ∑ 1/k² konvergiert!).',
      },
      {
        id: 'fc-mg1-seq-2',
        topicId: 'mg1-ana-sequences-series',
        module: 'mg1_analysis',
        front: 'Welche 2 Bedingungen fordert das Leibniz-Kriterium für ∑ (-1)ᵏ bₖ?',
        back: '1. bₖ ist eine Nullfolge (lim bₖ = 0). 2. bₖ fällt monoton (bₖ₊₁ ≤ bₖ ≥ 0).',
      },
    ],
  },
  {
    id: 'mg1-ana-continuity-limits',
    module: 'mg1_analysis',
    chapter: 4,
    prerequisite: "Baut auf Kap. 2–3 (Funktionen & Grenzwerte von Folgen) auf (Kap. 5)",
    learningGoal:
      'Nach dieser Einheit kannst du Funktionsgrenzwerte bestimmen, abschnittsweise definierte Funktionen auf Stetigkeit an Nahtstellen prüfen und Nullstellen mit dem Zwischenwertsatz nachweisen.',
    estimatedMinutes: 50,
    title: 'Grenzwerte von Funktionen, Stetigkeit & Zwischenwertsatz',
    subtitle: 'Links-/Rechtsgrenzwert, Stetigkeit an Nahtstellen & Nullstellennachweis (Kap. 5)',
    definition:
      'Eine Funktion f ist stetig in x₀ ∈ D, wenn lim_{x→x₀⁻} f(x) = lim_{x→x₀⁺} f(x) = f(x₀) gilt. Zwischenwertsatz (Nullstellensatz von Bolzano): Ist f auf dem abgeschlossenen Intervall [a, b] stetig und haben f(a) und f(b) entgegengesetzte Vorzeichen (f(a)·f(b) < 0), so existiert mindestens eine Nullstelle c ∈ (a, b) mit f(c) = 0.',
    intuition:
      'Stetig heißt anschaulich: Du kannst den Graphen zeichnen, ohne den Stift abzusetzen. Bei abschnittsweisen Funktionen musst du an der Nahtstelle prüfen, ob der linke Ast exakt auf derselben Höhe ankommt wie der rechte Ast – und ob der Funktionswert dort auch genau auf diesem Punkt liegt.',
    formulaLatex: '\\lim_{x \\to x_0^-} f(x) = \\lim_{x \\to x_0^+} f(x) = f(x_0)',
    pitfalls: [
      'Bei Stetigkeit an einer Nahtstelle vergessen, auch den tatsächlichen Funktionswert f(x₀) zu vergleichen!',
      'Beim Zwischenwertsatz vergessen, ausdrücklich die Stetigkeit von f auf [a, b] zu begründen.',
    ],
    checklist: [
      'Stetigkeit an Nahtstellen abschnittsweiser Funktionen mit Parameter a, b bestimmen',
      'Hebbare Definitionslücken (z. B. (x²-1)/(x-1)) durch Faktorisieren und Kürzen erkennen',
      'Existenz einer Nullstelle sauber mit dem Zwischenwertsatz beweisen',
    ],
    exercises: [
      {
        id: 'mg1-ana-cont-1',
        type: 'calculation',
        prompt: 'Für welchen Wert von a ∈ ℝ ist f(x) = { a·x + 2 für x < 1; x² + 3 für x ≥ 1 } an der Stelle x₀ = 1 stetig?',
        hint1: 'Berechne den linksseitigen Grenzwert (x → 1⁻) und den rechtsseitigen Grenzwert / Funktionswert f(1).',
        hint2: 'Setze beide Ausdrücke gleich und löse nach a auf.',
        solutionSteps: [
          'Linksseitiger Grenzwert: lim_{x→1⁻} (a·x + 2) = a + 2.',
          'Rechtsseitiger Grenzwert & Funktionswert: f(1) = 1² + 3 = 4.',
          'Stetigkeit erfordert a + 2 = 4 ⇒ a = 2.',
        ],
        answer: 'a = 2',
      },
      {
        id: 'mg1-ana-cont-2',
        type: 'theory',
        prompt: 'Zeige mit dem Zwischenwertsatz, dass f(x) = x³ + x - 1 mindestens eine Nullstelle im Intervall [0, 1] besitzt.',
        hint1: 'Begründe zuerst, warum f auf [0, 1] stetig ist.',
        hint2: 'Berechne f(0) und f(1) und prüfe den Vorzeichenwechsel.',
        solutionSteps: [
          'f ist als Polynom auf ganz ℝ und somit insbesondere auf [0, 1] stetig.',
          'f(0) = 0 + 0 - 1 = -1 < 0.',
          'f(1) = 1 + 1 - 1 = +1 > 0.',
          'Da f(0) < 0 < f(1) (Vorzeichenwechsel), existiert nach dem Zwischenwertsatz mindestens ein c ∈ (0, 1) mit f(c) = 0.',
        ],
        answer: 'f stetig auf [0,1], f(0) = -1 < 0 und f(1) = 1 > 0 ⇒ Nullstelle in (0,1) nach ZWS.',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-cont-1',
        topicId: 'mg1-ana-continuity-limits',
        module: 'mg1_analysis',
        front: 'Welche 3 Voraussetzungen braucht der Nullstellensatz (Zwischenwertsatz) auf [a, b]?',
        back: '1. Abgeschlossenes Intervall [a, b], 2. f ist stetig auf [a, b], 3. Vorzeichenwechsel: f(a)·f(b) < 0.',
      },
    ],
  },
  {
    id: 'mg1-ana-diff',
    module: 'mg1_analysis',
    chapter: 5,
    prerequisite: "Baut auf Kap. 4 (Grenzwerte & Stetigkeit) auf (Kap. 6)",
    learningGoal:
      'Nach dieser Einheit kannst du komplexe Funktionen sicher ableiten, Extrema/Wendepunkte bestimmen, unbestimmte Grenzwerte mit L’Hôpital lösen und Linearisierungen (Tangente / Taylor-Polynom) aufstellen.',
    estimatedMinutes: 60,
    title: 'Differentialrechnung, Kurvendiskussion, L’Hôpital & Taylor',
    subtitle: 'Produkt-/Quotienten-/Kettenregel, Extrema, L’Hôpital & Tangenten-Approximation (Kap. 6)',
    definition:
      'Die Ableitung f\'(x₀) gibt die lokale Änderungsrate (Tangentensteigung) an. Bei unbestimmten Ausdrücken 0/0 oder ∞/∞ darf nach der Regel von L’Hôpital Zähler und Nenner getrennt abgeleitet werden. Die lineare Näherung (1. Taylor-Polynom) um x₀ lautet T₁(x) = f(x₀) + f\'(x₀)·(x - x₀).',
    intuition:
      'Die Kettenregel schält eine Zwiebel von außen nach innen: erst die äußere Funktion ableiten (Inneres stehen lassen), dann mit der inneren Ableitung multiplizieren. Das Taylor-Polynom baut eine komplizierte Funktion (wie eˣ oder sin x) in der Nähe von x₀ durch ein einfaches Polynom nach.',
    formulaLatex: '(f(g(x)))^{\\prime} = f^{\\prime}(g(x)) \\cdot g^{\\prime}(x) \\qquad T_n(x) = \\sum_{k=0}^{n} \\frac{f^{(k)}(x_0)}{k!}(x - x_0)^k',
    pitfalls: [
      'Innere Ableitung bei der Kettenregel vergessen!',
      'L’Hôpital anwenden, obwohl gar kein 0/0 oder ∞/∞ vorliegt (erst Zähler & Nenner getrennt prüfen!).',
      'Bei Quotientenregel das Minuszeichen im Zähler verwechseln: (u\'v - uv\') / v².',
    ],
    checklist: [
      'Produkt-, Quotienten- und Kettenregel fehlerfrei anwenden',
      'Extrema (f\'=0, f\'\'≠0) und Wendepunkte (f\'\'=0, f\'\'\'≠0) bestimmen',
      'Regel von L’Hôpital bei 0/0 und ∞/∞ (auch nach Umformung von 0·∞) anwenden',
      'Tangente / Taylor-Polynom 1. und 2. Grades um x₀ aufstellen',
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
      {
        id: 'mg1-ana-diff-2',
        type: 'calculation',
        prompt: 'Berechne mit der Regel von L’Hôpital: lim (x → 0) (e^(2x) - 1) / (3x).',
        hint1: 'Prüfe zuerst, ob 0/0 vorliegt: e⁰ - 1 = 0 und 3·0 = 0.',
        hint2: 'Leite Zähler und Nenner getrennt nach x ab.',
        solutionSteps: [
          'Zähler → 0, Nenner → 0 ⇒ unbestimmter Ausdruck "0/0", L’Hôpital erlaubt.',
          'Zähler ableiten: (e^(2x) - 1)\' = 2·e^(2x).',
          'Nenner ableiten: (3x)\' = 3.',
          'Grenzwert: lim (x → 0) (2·e^(2x)) / 3 = 2·1 / 3 = 2/3.',
        ],
        answer: '2/3',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-ana-2',
        topicId: 'mg1-ana-diff',
        module: 'mg1_analysis',
        front: 'Wann darf die Regel von L’Hôpital angewendet werden?',
        back: 'Nur bei unbestimmten Ausdrücken der Form 0/0 oder ∞/∞ (andere Formen wie 0·∞ müssen erst als Bruch umgeschrieben werden).',
      },
      {
        id: 'fc-mg1-diff-2',
        topicId: 'mg1-ana-diff',
        module: 'mg1_analysis',
        front: 'Wie lautet die Formel für die Tangente (Linearisierung T₁) von f an der Stelle x₀?',
        back: 'T₁(x) = f(x₀) + f\'(x₀) · (x - x₀).',
      },
    ],
  },
  {
    id: 'mg1-ana-integrals',
    module: 'mg1_analysis',
    chapter: 6,
    prerequisite: "Baut auf Kap. 5 (Ableitungsregeln & Stammfunktionen) auf (Kap. 6/7)",
    learningGoal:
      'Nach dieser Einheit kannst du bestimmte und unbestimmte Integrale mit Grundintegralen, Substitution und partieller Integration sicher berechnen.',
    estimatedMinutes: 55,
    title: 'Integralrechnung: Hauptsatz, Substitution & Partielle Integration',
    subtitle: 'Stammfunktionen, Flächenberechnung & Integrationstechniken (Fundament für DGLs)',
    definition:
      'Nach dem Hauptsatz der Differential- und Integralrechnung gilt ∫[a..b] f(x) dx = F(b) - F(a), wobei F\'(x) = f(x) eine Stammfunktion ist. Partielle Integration (Umkehrung der Produktregel): ∫ u\'·v dx = u·v - ∫ u·v\' dx. Substitution (Umkehrung der Kettenregel): ∫ f(g(x))·g\'(x) dx = ∫ f(u) du mit u = g(x), du = g\'(x) dx.',
    intuition:
      'Bei der partiellen Integration wählst du v so, dass es beim Ableiten einfacher wird (z. B. v = x → v\' = 1), und u\' so, dass du es leicht integrieren kannst (z. B. eˣ, sin x, cos x). Ausnahme: bei ln(x) wählt man v = ln(x) und u\' = 1!',
    formulaLatex: '\\int u^{\\prime} v\\,dx = u v - \\int u v^{\\prime}\\,dx \\qquad \\int_a^b f(x)\\,dx = F(b) - F(a)',
    pitfalls: [
      'Bei bestimmten Integralen und Substitution entweder die Grenzen mit-substituieren (u(a), u(b)) ODER am Ende rücksubstituieren – niemals mischen!',
      'Bei ∫ (1/x) dx = ln|x| + C die Betragsstriche nicht vergessen.',
    ],
    checklist: [
      'Grundintegrale (xⁿ, 1/x, eˣ, sin x, cos x) fehlerfrei anwenden',
      'Partielle Integration für x·eˣ, x·sin(x) und ln(x) sicher durchführen',
      'Substitutionsregel bei verketteten Integralen (inkl. Grenzen) anwenden',
    ],
    exercises: [
      {
        id: 'mg1-ana-int-1',
        type: 'calculation',
        prompt: 'Berechne das unbestimmte Integral ∫ x · eˣ dx mittels partieller Integration.',
        hint1: 'Wähle v = x (wird beim Ableiten zu 1) und u\' = eˣ (bleibt beim Integrieren eˣ).',
        hint2: 'Setze in u·v - ∫ u·v\' dx ein.',
        solutionSteps: [
          'v = x ⇒ v\' = 1; u\' = eˣ ⇒ u = eˣ.',
          '∫ x·eˣ dx = x·eˣ - ∫ 1·eˣ dx = x·eˣ - eˣ + C = (x - 1)·eˣ + C.',
        ],
        answer: '(x - 1)·eˣ + C',
      },
      {
        id: 'mg1-ana-int-2',
        type: 'calculation',
        prompt: 'Berechne das bestimmte Integral ∫[0..1] 2x · e^(x²) dx per Substitution.',
        hint1: 'Substituiere u = x² ⇒ du = 2x dx.',
        hint2: 'Neue Grenzen: x = 0 ⇒ u = 0; x = 1 ⇒ u = 1.',
        solutionSteps: [
          'u = x² ⇒ du = 2x dx.',
          'Grenzen: u(0) = 0, u(1) = 1.',
          '∫[0..1] e^u du = [e^u]₀¹ = e¹ - e⁰ = e - 1.',
        ],
        answer: 'e - 1',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-int-1',
        topicId: 'mg1-ana-integrals',
        module: 'mg1_analysis',
        front: 'Wie lautet die Formel für die partielle Integration?',
        back: '∫ u\' · v dx = u · v - ∫ u · v\' dx.',
      },
    ],
  },
  {
    id: 'mg1-ana-ode',
    module: 'mg1_analysis',
    chapter: 7,
    prerequisite: "Baut auf Kap. 5 (Ableitung) & Kap. 6 (Integration) auf (Kap. 7)",
    learningGoal:
      'Nach dieser Einheit kannst du gewöhnliche Differentialgleichungen 1. Ordnung klassifizieren, per Trennung der Variablen sowie für lineare DGLs 1. Ordnung lösen und die Konstante über ein Anfangswertproblem (AWP) bestimmen.',
    estimatedMinutes: 55,
    title: 'Gewöhnliche Differentialgleichungen (DGL 1. Ordnung)',
    subtitle: 'Trennung der Variablen, Lineare DGL 1. Ordnung & Anfangswertprobleme (Kap. 7)',
    definition:
      'Eine gewöhnliche Differentialgleichung (DGL) verknüpft eine unbekannte Funktion y(x) mit ihren Ableitungen (z. B. y\' = f(x, y)). Bei separierbaren DGLs der Form y\' = g(x)·h(y) bringt man alle y-Terme nach links und alle x-Terme nach rechts (dy/h(y) = g(x)dx) und integriert beide Seiten (Trennung der Variablen). Ein Anfangswertproblem (AWP) legt über y(x₀) = y₀ die Integrationskonstante C eindeutig fest.',
    intuition:
      'Bei einer DGL suchst du keine Zahl x, sondern eine ganze Funktion y(x)! Schreibe y\' als dy/dx, sortiere alle y auf die linke Seite und alle x auf die rechte Seite, setze vor beide Seiten ein Integralzeichen – fertig. Vergiss das "+ C" beim Integrieren nicht!',
    formulaLatex: 'y^{\\prime} = g(x)\\cdot h(y) \\implies \\int \\frac{1}{h(y)}\\,dy = \\int g(x)\\,dx + C',
    pitfalls: [
      'Integrationskonstante C vergessen oder erst NACH dem Auflösen nach y einfach "+ C" anhängen (z. B. bei ln|y| = x + C wird es zu y = K·eˣ, nicht eˣ + C!).',
      'Beim Teilen durch h(y) die konstanten Lösungen h(y) = 0 nicht vergessen zu prüfen!',
    ],
    checklist: [
      'Separierbare DGLs 1. Ordnung per Trennung der Variablen lösen',
      'Homogene und inhomogene lineare DGLs 1. Ordnung (y\' + a(x)y = b(x)) lösen',
      'Integrationskonstante C durch Einsetzen der Anfangsbedingung y(x₀) = y₀ bestimmen',
    ],
    exercises: [
      {
        id: 'mg1-ana-ode-1',
        type: 'calculation',
        prompt: 'Löse das Anfangswertproblem y\' = 2x · y mit y(0) = 3 durch Trennung der Variablen.',
        hint1: 'Schreibe dy/dx = 2x·y ⇒ (1/y) dy = 2x dx.',
        hint2: 'Integriere beide Seiten: ln|y| = x² + C ⇒ y(x) = K · e^(x²). Setze dann y(0) = 3 ein.',
        solutionSteps: [
          'Trennung der Variablen: (1/y) dy = 2x dx.',
          'Integration: ∫ (1/y) dy = ∫ 2x dx ⇒ ln|y| = x² + C.',
          'Auflösen nach y: y(x) = K · e^(x²) (mit K = ±e^C).',
          'Anfangsbedingung y(0) = 3: 3 = K · e⁰ = K ⇒ K = 3.',
          'Lösung: y(x) = 3 · e^(x²).',
        ],
        answer: 'y(x) = 3 · e^(x²)',
      },
      {
        id: 'mg1-ana-ode-2',
        type: 'calculation',
        prompt: 'Finde die allgemeine Lösung der DGL y\' = 3x² / y (für y ≠ 0).',
        hint1: 'Multipliziere mit y und dx: y dy = 3x² dx.',
        hint2: 'Integriere beide Seiten: (1/2)y² = x³ + C.',
        solutionSteps: [
          'Trennung der Variablen: y dy = 3x² dx.',
          'Integration: (1/2)y² = x³ + C ⇒ y² = 2x³ + 2C.',
          'Auflösen: y(x) = ±√(2x³ + K) mit K = 2C.',
        ],
        answer: 'y(x) = ±√(2x³ + K)',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-ode-1',
        topicId: 'mg1-ana-ode',
        module: 'mg1_analysis',
        front: 'Wann ist die Methode "Trennung der Variablen" bei einer DGL 1. Ordnung anwendbar?',
        back: 'Wenn sich die DGL als Produkt einer reinen x-Funktion und einer reinen y-Funktion schreiben lässt: y\' = g(x) · h(y).',
      },
      {
        id: 'fc-mg1-ode-2',
        topicId: 'mg1-ana-ode',
        module: 'mg1_analysis',
        front: 'Wozu dient die Anfangsbedingung y(x₀) = y₀ bei einem Anfangswertproblem (AWP)?',
        back: 'Sie bestimmt die Integrationskonstante C eindeutig, sodass aus der allgemeinen Lösungsschar eine eindeutige spezielle Lösung wird.',
      },
    ],
  },
  // ================= MG1 MÜ =================
  {
    id: 'mg1-mue-training',
    module: 'mg1_mue',
    chapter: 1,
    prerequisite: "Vertieft Analysis Kap. 1–2 (Beträge & Umkehrfunktion)",
    learningGoal:
      'Nach dieser Einheit kannst du Betragsungleichungen durch saubere Fallunterscheidungen lösen und Umkehrfunktionen inklusive Definitionsbereich sicher bestimmen.',
    estimatedMinutes: 45,
    title: 'MÜ-Rechentraining: Betragsungleichungen & Umkehrfunktion',
    subtitle: 'Kleinschrittige Klausur-Rechenwege für die 1,0',
    definition:
      'In den Mathematischen Übungen (MÜ) zählen saubere Fallunterscheidungen bei Beträgen und exakte Definitions-/Wertebereiche bei Umkehrfunktionen. Für jeden Betrag |term| gilt: term für term ≥ 0 und -(term) für term < 0.',
    intuition:
      'Teile jeden Betrag |term| an seiner Nullstelle in zwei Fälle: term ≥ 0 (Betrag fällt weg) und term < 0 (Minuszeichen davor!). Vergiss am Ende nie den Schnitt mit der Fallbedingung und die Vereinigung aller Teillösungen.',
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
      {
        id: 'mg1-mue-ex-2',
        type: 'calculation',
        prompt: 'Löse die Betragsungleichung |x - 3| > 2x.',
        hint1: 'Fall 1: x ≥ 3 (Betrag = x - 3). Fall 2: x < 3 (Betrag = -(x - 3) = 3 - x).',
        hint2: 'Schneide jede Teillösung mit der jeweiligen Fallbedingung!',
        solutionSteps: [
          'Fall 1 (x ≥ 3): x - 3 > 2x ⇒ -3 > x (x < -3). Schnitt mit x ≥ 3: L₁ = ∅.',
          'Fall 2 (x < 3): 3 - x > 2x ⇒ 3 > 3x ⇒ x < 1. Schnitt mit x < 3: L₂ = (-∞, 1).',
          'Gesamtlösung: L = L₁ ∪ L₂ = (-∞, 1).',
        ],
        answer: 'L = (-∞, 1)',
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
  {
    id: 'mg1-mue-exam-drill',
    module: 'mg1_mue',
    chapter: 2,
    prerequisite: "Vertieft Analysis Kap. 2–4 (Verkettung, Folgen & Stetigkeit)",
    learningGoal:
      'Nach dieser Einheit kannst du typische MGÜ-Klausuraufgaben zu verketteten Funktionen, Folgen-Konvergenz und Stetigkeit flüssig und fehlerfrei durchrechnen.',
    estimatedMinutes: 45,
    title: 'MÜ-Klausurdrill: Verkettung, Folgen & Stetigkeit',
    subtitle: 'Typische Übungsaufgaben aus den MGÜ1-Vorlesungen',
    definition:
      'In der MGÜ1-Klausurvorbereitung werden Algebra- und Analysis-Werkzeuge kombiniert: Verkettung (g ∘ f)(x) = g(f(x)) inklusive Definitionsbereich, Grenzwertberechnung bei Wurzel-Differenzen (mit 3. binomischer Formel erweitern!) und Stetigkeitsprüfung.',
    intuition:
      'Bei Ausdrücken wie √(n² + n) - n steht "∞ - ∞". Der Standard-Trick ist immer: Erweitere mit der konjugierten Summe (√(n² + n) + n) / (√(n² + n) + n), damit im Zähler per 3. binomischer Formel die Wurzel verschwindet!',
    formulaLatex: '\\sqrt{a} - \\sqrt{b} = \\frac{a - b}{\\sqrt{a} + \\sqrt{b}}',
    pitfalls: [
      'Bei √(n² + n) - n einfach "∞ - ∞ = 0" raten – der wahre Grenzwert ist 1/2!',
      'Bei Verkettung (g ∘ f) nicht vergessen, dass f(x) im Definitionsbereich von g liegen muss.',
    ],
    checklist: [
      'Wurzel-Grenzwerte (∞ - ∞) durch Erweitern mit der 3. binomischen Formel lösen',
      'Verkettungen (g ∘ f) und (f ∘ g) bilden und Definitionsbereiche abgleichen',
    ],
    exercises: [
      {
        id: 'mg1-mue-drill-1',
        type: 'calculation',
        prompt: 'Berechne den Grenzwert lim (n → ∞) (√(n² + n) - n).',
        hint1: 'Erweitere mit (√(n² + n) + n) / (√(n² + n) + n).',
        hint2: 'Im Zähler entsteht (n² + n) - n² = n. Kürze dann Zähler und Nenner durch n.',
        solutionSteps: [
          'Erweitern: ((n² + n) - n²) / (√(n² + n) + n) = n / (√(n² + n) + n).',
          'Durch n teilen (unter der Wurzel durch n²): 1 / (√(1 + 1/n) + 1).',
          'Für n → ∞: 1 / (√1 + 1) = 1/2.',
        ],
        answer: '1/2',
      },
      {
        id: 'mg1-mue-drill-2',
        type: 'calculation',
        prompt: 'Gegeben sind f(x) = x² + 1 und g(x) = √(x - 2). Bestimme (g ∘ f)(x) und den maximalen Definitionsbereich.',
        hint1: '(g ∘ f)(x) = g(f(x)) = √((x² + 1) - 2).',
        hint2: 'Der Ausdruck unter der Wurzel muss ≥ 0 sein.',
        solutionSteps: [
          '(g ∘ f)(x) = √(x² + 1 - 2) = √(x² - 1).',
          'Bedingung: x² - 1 ≥ 0 ⇒ x² ≥ 1 ⇒ |x| ≥ 1.',
          'Definitionsbereich: D = (-∞, -1] ∪ [1, ∞).',
        ],
        answer: '√(x² - 1), D = (-∞, -1] ∪ [1, ∞)',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-mue-2',
        topicId: 'mg1-mue-exam-drill',
        module: 'mg1_mue',
        front: 'Welchen Trick nutzt man bei Folgen-Grenzwerten der Form √(n² + an) - n?',
        back: 'Erweitern mit (√(n² + an) + n) / (√(n² + an) + n) (3. binomische Formel), dann durch n kürzen.',
      },
    ],
  },
];
