import { TopicLesson } from '../types/learning';

export const MG1_ALGEBRA_LESSONS: TopicLesson[] = [
  {
    id: 'mg1-alg-logic-sets',
    module: 'mg1_algebra',
    chapter: 1,
    prerequisite: "Startpunkt – keine Vorkenntnisse nötig (Skript Kap. 1)",
    learningGoal:
      'Nach dieser Einheit kannst du logische Aussagen mit Wahrheitstafeln auswerten, Äquivalenzen (De Morgan, Kontraposition, Implikationsauflösung) beweisen und Quantoren korrekt negieren.',
    estimatedMinutes: 50,
    title: 'Aussagenlogik, Wahrheitstafeln & Quantoren',
    subtitle: 'Junktoren, De Morgan, Implikation, Kontraposition & Quantorennegation',
    definition:
      'Die Implikation A ⇒ B ist äquivalent zu ¬A ∨ B und nur dann falsch, wenn A wahr und B falsch ist. Ihre Kontraposition ¬B ⇒ ¬A hat exakt dieselbe Wahrheitstafel. Eine Tautologie ist unter jeder Belegung wahr, eine Kontradiktion immer falsch. Beim Negieren von Quantoren gilt: ¬(∀x: P(x)) ≡ ∃x: ¬P(x) und ¬(∃x: P(x)) ≡ ∀x: ¬P(x).',
    intuition:
      'Die Implikation "Wenn es regnet (A), ist die Straße nass (B)" wird nur dann zur Lüge, wenn es regnet (A=1), aber die Straße trocken bleibt (B=0). Regnet es nicht (A=0), ist die Aussage automatisch wahr – egal ob die Straße nass oder trocken ist.',
    formulaLatex: '(A \\Rightarrow B) \\equiv (\\neg A \\lor B) \\equiv (\\neg B \\Rightarrow \\neg A) \\qquad \\neg(A \\land B) \\equiv \\neg A \\lor \\neg B',
    pitfalls: [
      'Implikation A ⇒ B ist wahr, sobald A falsch ist (ex falso quodlibet).',
      'Kontraposition (¬B ⇒ ¬A, äquivalent!) nicht mit der Umkehrung (B ⇒ A, NICHT äquivalent!) verwechseln.',
      'Negation der Implikation: ¬(A ⇒ B) ist A ∧ ¬B (NICHT A ⇒ ¬B!).',
    ],
    checklist: [
      'Wahrheitstafeln für zusammengesetzte Aussagen (2–3 Variablen) fehlerfrei aufstellen',
      'De Morgan, Distributivgesetz, Implikationsauflösung und Kontraposition anwenden',
      'Aussagen mit All- (∀) und Existenzquantor (∃) sauber negieren',
    ],
    exercises: [
      {
        id: 'mg1-alg-log-1',
        type: 'theory',
        prompt: 'Negiere die folgende Aussage vollständig (so dass das Negationszeichen ¬ nicht mehr vor Quantoren oder Implikationen steht): ∀x ∈ ℝ: (x > 2 ⇒ x² > 4).',
        hint1: 'Zuerst wird ∀ zu ∃ und das Innere wird negiert.',
        hint2: 'Nutze ¬(A ⇒ B) ≡ A ∧ ¬B.',
        solutionSteps: [
          'Negation des Allquantors: ∃x ∈ ℝ: ¬(x > 2 ⇒ x² > 4).',
          'Negation der Implikation: ¬(A ⇒ B) ≡ A ∧ ¬B.',
          'Ergebnis: ∃x ∈ ℝ: (x > 2 ∧ x² ≤ 4).',
        ],
        answer: '∃x ∈ ℝ: (x > 2 ∧ x² ≤ 4)',
      },
      {
        id: 'mg1-alg-log-2',
        type: 'theory',
        prompt: 'Zeige durch Umformung (ohne Wahrheitstafel), dass (A ⇒ B) ∧ (A ⇒ ¬B) äquivalent zu ¬A ist.',
        hint1: 'Ersetze beide Implikationen durch ¬A ∨ B bzw. ¬A ∨ ¬B.',
        hint2: 'Klammere ¬A mit dem Distributivgesetz aus.',
        solutionSteps: [
          '(A ⇒ B) ∧ (A ⇒ ¬B) ≡ (¬A ∨ B) ∧ (¬A ∨ ¬B).',
          'Distributivgesetz: ≡ ¬A ∨ (B ∧ ¬B).',
          'Da B ∧ ¬B ≡ 0 (Kontradiktion): ≡ ¬A ∨ 0 ≡ ¬A.',
        ],
        answer: '¬A',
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
      {
        id: 'fc-mg1-alg-1b',
        topicId: 'mg1-alg-logic-sets',
        module: 'mg1_algebra',
        front: 'Wie lautet die Negation der Implikation ¬(A ⇒ B)?',
        back: 'A ∧ ¬B (also A gilt, aber B gilt nicht).',
      },
    ],
  },
  {
    id: 'mg1-alg-maps',
    module: 'mg1_algebra',
    chapter: 2,
    prerequisite: "Baut auf Kap. 1 (Aussagenlogik & Quantoren) auf (Skript Kap. 1/2)",
    learningGoal:
      'Nach dieser Einheit kannst du Mengenoperationen (inkl. Potenzmenge und Kartesisches Produkt) sicher anwenden sowie Abbildungen formal auf Injektivität, Surjektivität, Bijektivität, Verkettung und Umkehrbarkeit prüfen.',
    estimatedMinutes: 50,
    title: 'Mengen, Kartesisches Produkt & Abbildungen',
    subtitle: 'Potenzmenge, Injektiv/Surjektiv/Bijektiv, Verkettung & Umkehrabbildung',
    definition:
      'Für eine endliche Menge A mit |A| = n hat die Potenzmenge P(A) genau 2ⁿ Elemente, und |A × B| = |A| · |B|. Eine Abbildung f: A → B heißt injektiv (aus f(x₁)=f(x₂) folgt x₁=x₂), surjektiv (zu jedem y ∈ B existiert x ∈ A mit f(x)=y) und bijektiv (injektiv und surjektiv; genau dann existiert die Umkehrabbildung f⁻¹: B → A).',
    intuition:
      'Injektiv = keine zwei Pfeile treffen dasselbe Ziel. Surjektiv = jedes Ziel in B wird mindestens einmal getroffen. Bijektiv = perfekte 1-zu-1-Paarung, die man rückwärts laufen lassen kann.',
    formulaLatex: '|\\mathcal{P}(A)| = 2^{|A|} \\qquad (g \\circ f)(x) = g(f(x))',
    pitfalls: [
      'Bei Injektivität/Surjektivität immer genau auf den gegebenen Definitions- und Zielbereich achten (z. B. f(x)=x² auf ℝ → ℝ vs. ℝ₀⁺ → ℝ₀⁺)!',
      'Verkettung (g ∘ f)(x) = g(f(x)): erst f anwenden, dann g – von rechts nach links!',
    ],
    checklist: [
      'Schnitt, Vereinigung, Differenz, Potenzmenge und Kartesisches Produkt berechnen',
      'Injektivität und Surjektivität formal beweisen oder durch konkretes Gegenbeispiel widerlegen',
      'Verkettung (g ∘ f) und Umkehrabbildung f⁻¹ bestimmen',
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
      {
        id: 'mg1-alg-map-2',
        type: 'calculation',
        prompt: 'Zeige, dass f: ℝ → ℝ mit f(x) = 3x - 5 bijektiv ist, und bestimme f⁻¹(y).',
        hint1: 'Injektiv: Setze f(x₁) = f(x₂) und folgere x₁ = x₂.',
        hint2: 'Surjektiv & Inverse: Löse y = 3x - 5 nach x auf.',
        solutionSteps: [
          'Injektiv: 3x₁ - 5 = 3x₂ - 5 ⇒ 3x₁ = 3x₂ ⇒ x₁ = x₂.',
          'Surjektiv: Für beliebiges y ∈ ℝ setze x = (y + 5)/3 ∈ ℝ. Dann ist f(x) = 3·((y+5)/3) - 5 = y.',
          'Da injektiv und surjektiv ⇒ bijektiv mit f⁻¹(y) = (y + 5) / 3.',
        ],
        answer: 'Bijektiv; f⁻¹(y) = (y + 5) / 3',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-map-1',
        topicId: 'mg1-alg-maps',
        module: 'mg1_algebra',
        front: 'Wie beweist man formal, dass eine Abbildung f: A → B injektiv ist?',
        back: 'Man nimmt f(x₁) = f(x₂) für beliebige x₁, x₂ ∈ A an und zeigt durch Umformung, dass x₁ = x₂ folgen muss.',
      },
      {
        id: 'fc-mg1-map-2',
        topicId: 'mg1-alg-maps',
        module: 'mg1_algebra',
        front: 'Wie viele Elemente hat die Potenzmenge P(A) einer Menge mit 4 Elementen?',
        back: '2⁴ = 16 Elemente (inklusive der leeren Menge ∅ und A selbst).',
      },
    ],
  },
  {
    id: 'mg1-alg-induction-lgs',
    module: 'mg1_algebra',
    chapter: 3,
    prerequisite: "Baut auf Kap. 1–2 (Logik, Kontraposition & Mengen) auf (Skript Kap. 2)",
    learningGoal:
      'Nach dieser Einheit kannst du direkte, indirekte (Kontraposition) und Widerspruchsbeweise unterscheiden, Summen-/Produktnotation (inkl. Indexverschiebung) sicher anwenden und vollständige Induktionsbeweise formal sauber führen.',
    estimatedMinutes: 60,
    title: 'Beweismethoden, Sigma-Notation & Vollständige Induktion',
    subtitle: 'Direkt/Indirekt/Widerspruch, Summenformeln & 4-Schritte-Induktion',
    definition:
      'Vollständige Induktion beweist eine Aussage A(n) für alle n ≥ n₀ in 4 klaren Schritten: Induktionsanfang (IA: zeige A(n₀)), Induktionsvoraussetzung (IV: nimm A(n) für ein festes n an), Induktionsbehauptung (IB: formuliere A(n+1)) und Induktionsschritt (IS: beweise A(n+1) unter Verwendung der IV).',
    intuition:
      'Induktion ist wie Domino: Der erste Stein fällt (IA), und du beweist, dass jeder fallende Stein n den nächsten Stein n+1 umstößt (IS). Bei Summen spaltet man im IS fast immer den letzten Summanden (k = n+1) ab, um die IV einzusetzen!',
    formulaLatex: '\\sum_{k=1}^{n} k = \\frac{n(n+1)}{2} \\qquad \\sum_{k=0}^{n} q^k = \\frac{q^{n+1}-1}{q-1} \\; (q \\neq 1)',
    pitfalls: [
      'Im Induktionsschritt die Behauptung schon als wahr voraussetzen (Zirkelschluss!). Immer auf einer Seite (z. B. linke Seite für n+1) starten und zur rechten Seite umformen.',
      'Bei Indexverschiebung: Erhöht man die Grenzen um +1, muss man im Term jedes k durch (k - 1) ersetzen!',
    ],
    checklist: [
      'Direkten Beweis, Kontraposition (¬B ⇒ ¬A) und Widerspruchsbeweis (A ∧ ¬B ⇒ Widerspruch) anwenden',
      'Summen- (∑) und Produktnotation (∏) inklusive Indexverschiebung umformen',
      'Induktionsbeweise für Summenformeln, Ungleichungen und Teilbarkeitsaussagen sauber aufschreiben',
    ],
    exercises: [
      {
        id: 'mg1-alg-ind-1',
        type: 'calculation',
        prompt: 'Beweise per vollständiger Induktion für alle n ≥ 1: ∑ (k=1 bis n) (2k - 1) = n².',
        hint1: 'IA für n=1: 2(1)-1 = 1 = 1². Im IS spalte den Summanden für k = n+1 ab.',
        hint2: 'Setze die IV (= n²) ein und wende die 1. binomische Formel an.',
        solutionSteps: [
          'IA (n = 1): Linke Seite = 2·1 - 1 = 1; Rechte Seite = 1² = 1. (✓)',
          'IV: Es gelte ∑(k=1..n) (2k - 1) = n² für ein festes n ≥ 1.',
          'IB (n → n+1): ∑(k=1..n+1) (2k - 1) = (n + 1)².',
          'IS: ∑(k=1..n+1) (2k - 1) = [∑(k=1..n) (2k - 1)] + (2(n+1) - 1) =(IV) n² + 2n + 1 = (n + 1)². q.e.d.',
        ],
        answer: 'n² + (2n + 1) = (n + 1)² (q.e.d.)',
      },
      {
        id: 'mg1-alg-ind-2',
        type: 'calculation',
        prompt: 'Beweise per vollständiger Induktion, dass 4ⁿ - 1 für alle n ∈ ℕ₀ durch 3 teilbar ist.',
        hint1: 'IA für n=0: 4⁰ - 1 = 0 = 3·0. Im IS schreibe 4ⁿ⁺¹ - 1 = 4 · 4ⁿ - 1.',
        hint2: 'Trick: Zerlege 4 · 4ⁿ - 1 = 4 · (4ⁿ - 1) + 3.',
        solutionSteps: [
          'IA (n = 0): 4⁰ - 1 = 0, durch 3 teilbar. (✓)',
          'IV: 3 | (4ⁿ - 1), also 4ⁿ - 1 = 3k für ein k ∈ ℤ.',
          'IS: 4ⁿ⁺¹ - 1 = 4 · 4ⁿ - 1 = 4 · (4ⁿ - 1) + 4 - 1 = 4 · (4ⁿ - 1) + 3.',
          'Einsetzen der IV: 4 · (3k) + 3 = 3 · (4k + 1), offensichtlich durch 3 teilbar. q.e.d.',
        ],
        answer: '4ⁿ⁺¹ - 1 = 4(4ⁿ - 1) + 3 = 3(4k + 1) (durch 3 teilbar)',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-ind-1',
        topicId: 'mg1-alg-induction-lgs',
        module: 'mg1_algebra',
        front: 'Was sind die 4 Bestandteile eines vollständigen Induktionsbeweises?',
        back: '1. Induktionsanfang (IA), 2. Induktionsvoraussetzung (IV), 3. Induktionsbehauptung (IB), 4. Induktionsschritt (IS).',
      },
      {
        id: 'fc-mg1-ind-2',
        topicId: 'mg1-alg-induction-lgs',
        module: 'mg1_algebra',
        front: 'Wie funktioniert ein Widerspruchsbeweis für A ⇒ B?',
        back: 'Man nimmt an, dass A wahr und B falsch ist (A ∧ ¬B), und leitet daraus einen logischen Widerspruch her.',
      },
    ],
  },
  {
    id: 'mg1-alg-binomial-pascal',
    module: 'mg1_algebra',
    chapter: 4,
    prerequisite: "Baut auf Kap. 3 (Sigma-Notation & Induktion) auf (Skript Kap. 2)",
    learningGoal:
      'Nach dieser Einheit kannst du Binomialkoeffizienten berechnen, Identitäten mit dem Pascalschen Dreieck beweisen und Potenzen (a + b)ⁿ mit dem Binomischen Lehrsatz entwickeln.',
    estimatedMinutes: 40,
    title: 'Binomialkoeffizienten, Pascalsches Dreieck & Binomischer Lehrsatz',
    subtitle: 'n über k, Symmetrie, Additionsgesetz & Entwicklung von (a + b)ⁿ',
    definition:
      'Der Binomialkoeffizient (n über k) = n! / (k! · (n - k)!) gibt die Anzahl der k-elementigen Teilmengen einer n-elementigen Menge an. Es gelten Symmetrie (n über k) = (n über n-k) und das Pascalsche Additionsgesetz (n über k) + (n über k+1) = (n+1 über k+1). Der Binomische Lehrsatz lautet (a + b)ⁿ = ∑ (k=0..n) (n über k) · aⁿ⁻ᵏ · bᵏ.',
    intuition:
      'Im Pascalschen Dreieck ist jede Zahl einfach die Summe der beiden Zahlen direkt schräg darüber. Und die n-te Zeile liefert dir sofort alle Koeffizienten für (a + b)ⁿ!',
    formulaLatex: '\\binom{n}{k} = \\frac{n!}{k!(n-k)!} \\qquad (a+b)^n = \\sum_{k=0}^{n} \\binom{n}{k} a^{n-k} b^k',
    pitfalls: [
      '0! ist 1 (NICHT 0!), daher ist (n über 0) = 1 und (n über n) = 1.',
      'Bei (a - b)ⁿ das Minuszeichen zu b mitnehmen: (-b)ᵏ erzeugt alternierende Vorzeichen (-1)ᵏ!',
    ],
    checklist: [
      'Binomialkoeffizienten schnell durch Kürzen von Fakultäten berechnen',
      'Einzelne Koeffizienten von (a + b)ⁿ ohne komplettes Ausmultiplizieren bestimmen',
      'Summe einer Zeile im Pascalschen Dreieck ∑ (n über k) = 2ⁿ herleiten',
    ],
    exercises: [
      {
        id: 'mg1-alg-bin-1',
        type: 'calculation',
        prompt: 'Bestimme den Koeffizienten vor x³ in der Entwicklung von (2x - 1)⁵.',
        hint1: 'Nutze den Binomischen Lehrsatz mit a = 2x, b = -1, n = 5.',
        hint2: 'Für x³ braucht man (2x)³ · (-1)², also k = 2 (bzw. n - k = 3).',
        solutionSteps: [
          'Term mit x³: (5 über 2) · (2x)³ · (-1)².',
          '(5 über 2) = (5·4)/(2·1) = 10.',
          '(2x)³ = 8x³, (-1)² = +1.',
          'Produkt: 10 · 8x³ · 1 = 80x³ ⇒ Koeffizient ist 80.',
        ],
        answer: '80',
      },
      {
        id: 'mg1-alg-bin-2',
        type: 'calculation',
        prompt: 'Berechne ∑ (k=0 bis 6) (6 über k) ohne jeden einzelnen Term auszurechnen.',
        hint1: 'Setze im Binomischen Lehrsatz (a + b)ⁿ einfach a = 1 und b = 1.',
        hint2: '(1 + 1)⁶ = 2⁶.',
        solutionSteps: [
          'Nach dem Binomischen Lehrsatz: (1 + 1)⁶ = ∑ (k=0..6) (6 über k) · 1⁶⁻ᵏ · 1ᵏ = ∑ (6 über k).',
          'Also ist die Summe 2⁶ = 64.',
        ],
        answer: '64',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-bin-1',
        topicId: 'mg1-alg-binomial-pascal',
        module: 'mg1_algebra',
        front: 'Wie lautet das Additionsgesetz des Pascalschen Dreiecks?',
        back: '(n über k) + (n über k+1) = (n+1 über k+1).',
      },
    ],
  },
  {
    id: 'mg1-alg-lgs-gauss',
    module: 'mg1_algebra',
    chapter: 5,
    prerequisite: "Baut auf Kap. 1–3 (Äquivalenzumformungen) auf (Skript Kap. 3)",
    learningGoal:
      'Nach dieser Einheit kannst du lineare Gleichungssysteme (LGS) mit dem Gauß-Algorithmus in Zeilenstufenform bringen, die Lösbarkeit (eindeutig, unendlich viele, unlösbar) anhand des Rangs entscheiden und Parameterlösungen sauber angeben.',
    estimatedMinutes: 55,
    title: 'Lineare Gleichungssysteme (LGS) & Gauß-Algorithmus',
    subtitle: 'Zeilenstufenform, Lösbarkeitskriterium & Parameterlösungen',
    definition:
      'Ein LGS Ax = b wird als erweiterte Koeffizientenmatrix (A|b) durch elementare Zeilenumformungen (Zeilen tauschen, Zeile mit c ≠ 0 multiplizieren, Vielfaches einer Zeile zu einer anderen addieren) auf Zeilenstufenform gebracht. Es gilt: Unlösbar falls Rang(A) < Rang(A|b) (Nullzeile mit rechter Seite ≠ 0); eindeutig lösbar falls Rang(A) = Rang(A|b) = n; unendlich viele Lösungen mit (n - Rang(A)) freien Parametern falls Rang(A) = Rang(A|b) < n.',
    intuition:
      'Beim Gauß-Algorithmus erzeugst du spaltenweise Nullen unterhalb der Pivotelemente, bis eine Treppe entsteht. Danach setzt du von unten nach oben rückwärts ein (Rückwärtseinsetzen).',
    formulaLatex: '\\text{Anzahl freier Parameter} = n - \\operatorname{Rang}(A)',
    pitfalls: [
      'Niemals eine Zeile mit 0 multiplizieren oder zwei Gleichungen subtrahieren und dabei die rechte Seite b vergessen!',
      'Bei einer Nullzeile [0 0 0 | 5] sofort stoppen: 0 = 5 ist ein Widerspruch → L = ∅.',
    ],
    checklist: [
      'Erweiterte Matrix (A|b) per Gauß-Algorithmus auf Zeilenstufenform bringen',
      'Alle 3 Lösungsfälle (eindeutig, Parameterlösung, unlösbar) sicher erkennen',
      'Lösungsmenge L in Vektorschreibweise (x₀ + t·v) angeben',
    ],
    exercises: [
      {
        id: 'mg1-alg-lgs-1',
        type: 'calculation',
        prompt: 'Löse das LGS mit Gauß: (1) x + 2y - z = 3, (2) 2x + 5y + z = 11, (3) x + 2y + 2z = 9.',
        hint1: 'Eliminiere x in Zeile (2) mit Z2 - 2·Z1 und in Zeile (3) mit Z3 - Z1.',
        hint2: 'Aus Zeile (3) erhältst du direkt z = 2, dann rückwärts einsetzen.',
        solutionSteps: [
          'Z2 ← Z2 - 2·Z1: 0x + 1y + 3z = 5.',
          'Z3 ← Z3 - Z1: 0x + 0y + 3z = 6 ⇒ z = 2.',
          'In Z2 einsetzen: y + 3(2) = 5 ⇒ y = -1.',
          'In Z1 einsetzen: x + 2(-1) - 2 = 3 ⇒ x = 7.',
        ],
        answer: 'x = 7, y = -1, z = 2',
      },
      {
        id: 'mg1-alg-lgs-2',
        type: 'calculation',
        prompt: 'Bestimme die Lösungsmenge des LGS: (1) x + y + z = 2, (2) 2x + 2y + 3z = 5.',
        hint1: 'Z2 ← Z2 - 2·Z1 liefert z = 1.',
        hint2: 'Da 2 Gleichungen und 3 Unbekannte vorliegen, wähle y = t ∈ ℝ als freien Parameter.',
        solutionSteps: [
          'Z2 - 2·Z1: z = 1.',
          'In Z1: x + y + 1 = 2 ⇒ x = 1 - y.',
          'Setze y = t ∈ ℝ ⇒ (x, y, z) = (1 - t, t, 1) = (1, 0, 1) + t·(-1, 1, 0).',
        ],
        answer: 'L = { (1, 0, 1)ᵀ + t·(-1, 1, 0)ᵀ | t ∈ ℝ }',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-lgs-1',
        topicId: 'mg1-alg-lgs-gauss',
        module: 'mg1_algebra',
        front: 'Wann genau ist ein LGS Ax = b unlösbar?',
        back: 'Genau dann, wenn Rang(A) < Rang(A|b) gilt (in Zeilenstufenform entsteht eine Zeile [0 ... 0 | c] mit c ≠ 0).',
      },
      {
        id: 'fc-mg1-lgs-2',
        topicId: 'mg1-alg-lgs-gauss',
        module: 'mg1_algebra',
        front: 'Wie viele freie Parameter hat ein lösbares LGS mit n Unbekannten und Rang r?',
        back: 'Genau n - r freie Parameter.',
      },
    ],
  },
  {
    id: 'mg1-alg-matrices-rank-inv',
    module: 'mg1_algebra',
    chapter: 6,
    prerequisite: "Baut auf Kap. 5 (LGS & Gauß-Algorithmus) auf (Skript Kap. 5)",
    learningGoal:
      'Nach dieser Einheit kannst du Matrizen sicher multiplizieren und transponieren, den Rang einer Matrix bestimmen sowie die Inverse A⁻¹ mit dem Gauß-Jordan-Verfahren berechnen.',
    estimatedMinutes: 55,
    title: 'Matrizen, Rang & Inverse (Gauß-Jordan)',
    subtitle: 'Matrixmultiplikation, Transponierte, Rangbestimmung & A⁻¹',
    definition:
      'Das Produkt A · B einer (m×k)-Matrix A und einer (k×n)-Matrix B ergibt eine (m×n)-Matrix ("Zeile mal Spalte"); Matrixmultiplikation ist im Allgemeinen NICHT kommutativ (A·B ≠ B·A). Der Rang(A) ist die Anzahl der Nicht-Nullzeilen in Zeilenstufenform. Eine quadratische (n×n)-Matrix A ist genau dann invertierbar (A·A⁻¹ = Iₙ), wenn Rang(A) = n (bzw. det(A) ≠ 0). Zur Berechnung von A⁻¹ bringt man (A | Iₙ) per Gauß-Jordan auf (Iₙ | A⁻¹).',
    intuition:
      'Für A·B müssen die inneren Dimensionen zusammenpassen: (m×k)·(k×n) → (m×n). Beim Gauß-Jordan-Verfahren wendest du alle Zeilenumformungen, die A zur Einheitsmatrix I machen, gleichzeitig auf I an – das Ergebnis auf der rechten Seite ist automatisch A⁻¹!',
    formulaLatex: '(A \\cdot B)^T = B^T \\cdot A^T \\qquad (A \\cdot B)^{-1} = B^{-1} \\cdot A^{-1} \\qquad (A \\mid I_n) \\leadsto (I_n \\mid A^{-1})',
    pitfalls: [
      'A·B ≠ B·A! Auch beim Transponieren und Invertieren eines Produkts dreht sich die Reihenfolge um: (AB)ᵀ = BᵀAᵀ und (AB)⁻¹ = B⁻¹A⁻¹.',
      'Bei der 2×2-Inversen nicht vergessen, durch det(A) = ad - bc zu teilen!',
    ],
    checklist: [
      'Matrixmultiplikation (Zeile × Spalte) und Dimensionen sicher prüfen',
      'Rang einer Matrix per Gauß-Elimination bestimmen',
      'Inverse einer 2×2-Matrix per Formel und einer 3×3-Matrix per Gauß-Jordan (A|I) berechnen',
    ],
    exercises: [
      {
        id: 'mg1-alg-mat-1',
        type: 'calculation',
        prompt: 'Berechne die Inverse A⁻¹ der Matrix A = [[2, 1], [5, 3]] und mache die Probe A · A⁻¹ = I.',
        hint1: 'Für 2×2 gilt: A⁻¹ = (1 / (ad - bc)) · [[d, -b], [-c, a]].',
        hint2: 'Berechne zuerst det(A) = 2·3 - 1·5 = 1.',
        solutionSteps: [
          'det(A) = 2·3 - 1·5 = 6 - 5 = 1 ≠ 0 ⇒ invertierbar.',
          'A⁻¹ = (1/1) · [[3, -1], [-5, 2]] = [[3, -1], [-5, 2]].',
          'Probe: [[2,1],[5,3]] · [[3,-1],[-5,2]] = [[6-5, -2+2], [15-15, -5+6]] = [[1,0],[0,1]]. (✓)',
        ],
        answer: '[[3, -1], [-5, 2]]',
      },
      {
        id: 'mg1-alg-mat-2',
        type: 'calculation',
        prompt: 'Bestimme den Rang der Matrix M = [[1, 2, 3], [2, 4, 6], [1, 3, 5]].',
        hint1: 'Z2 ← Z2 - 2·Z1 und Z3 ← Z3 - Z1.',
        hint2: 'Zähle die verbleibenden Nicht-Nullzeilen.',
        solutionSteps: [
          'Z2 - 2·Z1 = [0, 0, 0] (Nullzeile!).',
          'Z3 - Z1 = [0, 1, 2].',
          'Zeilenstufenform: [[1, 2, 3], [0, 1, 2], [0, 0, 0]] → 2 Nicht-Nullzeilen.',
          'Rang(M) = 2.',
        ],
        answer: 'Rang(M) = 2',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-mat-1',
        topicId: 'mg1-alg-matrices-rank-inv',
        module: 'mg1_algebra',
        front: 'Wie lautet die Regel für (A · B)ᵀ und (A · B)⁻¹?',
        back: '(A · B)ᵀ = Bᵀ · Aᵀ und (A · B)⁻¹ = B⁻¹ · A⁻¹ (Reihenfolge dreht sich um!).',
      },
      {
        id: 'fc-mg1-mat-2',
        topicId: 'mg1-alg-matrices-rank-inv',
        module: 'mg1_algebra',
        front: 'Wie berechnet man die Inverse einer 3×3-Matrix mit dem Gauß-Jordan-Verfahren?',
        back: 'Man schreibt (A | I₃) auf und bringt die linke Seite per Zeilenumformungen auf I₃. Auf der rechten Seite steht dann A⁻¹.',
      },
    ],
  },
  {
    id: 'mg1-alg-determinants',
    module: 'mg1_algebra',
    chapter: 7,
    prerequisite: "Baut auf Kap. 6 (Matrizen, Rang & Invertierbarkeit) auf (Skript Kap. 6)",
    learningGoal:
      'Nach dieser Einheit kannst du Determinanten von 2×2-, 3×3- (Sarrus) und n×n-Matrizen (Laplace-Entwicklung & Gauß-Eigenschaften) sicher berechnen und über Invertierbarkeit entscheiden.',
    estimatedMinutes: 50,
    title: 'Determinanten: Sarrus, Laplace & Rechenregeln',
    subtitle: '2×2, 3×3 Sarrus, Laplace-Entwicklung, Zeilenoperationen & Invertierbarkeit',
    definition:
      'Die Determinante ordnet jeder quadratischen Matrix A eine reelle Zahl det(A) zu. A ist genau dann invertierbar, wenn det(A) ≠ 0. Rechenregeln: det(A·B) = det(A)·det(B), det(Aᵀ) = det(A), det(A⁻¹) = 1/det(A), det(λ·A) = λⁿ·det(A). Zeilentausch ändert das Vorzeichen; Addieren eines Vielfachen einer Zeile zu einer anderen ändert det(A) NICHT.',
    intuition:
      'Für 3×3-Matrizen ist Sarrus am schnellsten. Ab 4×4-Matrizen erzeugt man zuerst mit Gauß möglichst viele Nullen in einer Zeile/Spalte und entwickelt dann nach Laplace (Schachbrett-Vorzeichen (-1)^(i+j) nicht vergessen!) – oder bringt A komplett auf Dreiecksform (det = Produkt der Diagonaleinträge).',
    formulaLatex: '\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc \\qquad \\det(\\lambda A) = \\lambda^n \\det(A)',
    pitfalls: [
      'Regel von Sarrus auf 4×4-Matrizen anwenden (gilt NUR für 3×3!).',
      'Bei det(λ·A) für eine n×n-Matrix den Faktor λ nur einmal statt λⁿ herausziehen!',
      'Beim Laplace-Entwicklungssatz das Schachbrett-Vorzeichen (-1)^(i+j) vergessen.',
    ],
    checklist: [
      '2×2-Determinanten und 3×3-Determinanten (Sarrus) fehlerfrei berechnen',
      'Laplace-Entwicklung nach der Zeile/Spalte mit den meisten Nullen durchführen',
      'Auswirkung von Zeilenoperationen auf det(A) sicher anwenden',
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
      {
        id: 'mg1-alg-det-2',
        type: 'calculation',
        prompt: 'Berechne det(B) für B = [[1, 0, 2], [3, 4, 0], [0, 5, 1]] per Laplace-Entwicklung nach der 1. Zeile.',
        hint1: '1. Zeile hat eine 0 an Position (1,2) – nur (1,1) und (1,3) müssen berechnet werden.',
        hint2: 'Vorzeichen: (+1)·1·det([[4,0],[5,1]]) + (+1)·2·det([[3,4],[0,5]]).',
        solutionSteps: [
          'det(B) = 1 · (4·1 - 0·5) - 0 + 2 · (3·5 - 4·0).',
          '= 1 · 4 + 2 · 15 = 4 + 30 = 34.',
        ],
        answer: '34',
      },
    ],
    flashcards: [
      {
        id: 'fc-mg1-alg-2',
        topicId: 'mg1-alg-determinants',
        module: 'mg1_algebra',
        front: 'Wann ist eine quadratische Matrix A invertierbar?',
        back: 'Genau dann, wenn det(A) ≠ 0 (bzw. Rang(A) = n).',
      },
      {
        id: 'fc-mg1-det-2',
        topicId: 'mg1-alg-determinants',
        module: 'mg1_algebra',
        front: 'Wie ändert sich det(A), wenn man zwei Zeilen einer Matrix vertauscht?',
        back: 'Das Vorzeichen der Determinante kehrt sich um (Faktor -1).',
      },
    ],
  },
];
