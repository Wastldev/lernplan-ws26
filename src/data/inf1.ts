import { TopicLesson } from '../types/learning';

export const INF1_LESSONS: TopicLesson[] = [
  {
    id: 'inf1-algo-info',
    module: 'inf1',
    chapter: 1,
    prerequisite: "Startpunkt – keine Vorkenntnisse nötig (einf1-1 & einf1-2)",
    learningGoal:
      'Nach dieser Einheit kannst du den Algorithmusbegriff mit seinen Eigenschaften exakt definieren, Zahlen zwischen Dezimal, Dual, Oktal und Hexadezimal umrechnen sowie Zeichencodierungen (ASCII/UTF-8) und Informationsgehalt (Bit/Byte) bestimmen.',
    estimatedMinutes: 45,
    title: 'Algorithmen, Zahlensysteme & Informationsdarstellung',
    subtitle: 'Algorithmus-Eigenschaften, Dual/Oktal/Hex, ASCII/UTF-8 & Bit-Bedarf (einf1-1, einf1-2)',
    definition:
      'Ein Algorithmus ist eine endliche, eindeutige Verarbeitungsvorschrift zur Lösung einer Problemklasse (Eigenschaften: Finitheit, Eindeutigkeit/Determinismus, Terminierung, Effektivität/Ausführbarkeit). Mit n Bits lassen sich genau 2ⁿ verschiedene Zustände darstellen; für M Zustände benötigt man mindestens ⌈log₂(M)⌉ Bits.',
    intuition:
      'Hexadezimal (Basis 16) ist die Abkürzung für Binär: genau 4 Bits ergeben 1 Hex-Ziffer (0–9, A–F). Oktal (Basis 8) fasst 3 Bits zusammen. ASCII codiert 128 Zeichen mit 7 Bit (1 Byte), während UTF-8 variabel 1 bis 4 Bytes nutzt und voll ASCII-kompatibel bleibt.',
    formulaLatex: 'n = \\lceil \\log_2(M) \\rceil \\qquad (d_k \\dots d_0)_B = \\sum_{i=0}^{k} d_i \\cdot B^i',
    pitfalls: [
      'Bei der Restwertmethode (Dezimal → Binär) die Reste von UNTEN nach OBEN ablesen, nicht von oben nach unten!',
      '1 KiB = 1024 Byte (2¹⁰), 1 kB = 1000 Byte (10³) – in Klausuren genau auf das "i" achten.',
      'Determiniertheit (gleiche Eingabe → gleiches Ergebnis) nicht mit Determinismus (nächster Schritt immer eindeutig festgelegt) verwechseln.',
    ],
    checklist: [
      'Alle Eigenschaften eines Algorithmus (Finitheit, Terminierung, Determinismus, Determiniertheit) erklären',
      'Dezimal ↔ Binär ↔ Oktal (3er-Blöcke) ↔ Hexadezimal (4er-Blöcke) fehlerfrei umrechnen',
      'Mindest-Bitanzahl ⌈log₂(M)⌉ und Unterschiede zwischen ASCII und UTF-8 bestimmen',
    ],
    exercises: [
      {
        id: 'inf1-algo-ex-1',
        type: 'calculation',
        prompt: 'Rechne die Dezimalzahl 187₁₀ in Binär, Oktal und Hexadezimal um.',
        hint1: 'Teile 187 wiederholt durch 2 (oder ziehe Zweierpotenzen 128, 32, 16, 8, 2, 1 ab).',
        hint2: 'Gruppiere das Binärergebnis von rechts in 4er-Blöcke (Hex) und 3er-Blöcke (Oktal).',
        solutionSteps: [
          '187 = 128 + 32 + 16 + 8 + 2 + 1 = 1011 1011₂.',
          'Hex (4er-Blöcke): 1011 = B, 1011 = B → 0xBB.',
          'Oktal (3er-Blöcke von rechts): 010 111 011 → 2 7 3 → 273₈.',
        ],
        answer: '10111011₂ / 273₈ / BB₁₆',
      },
      {
        id: 'inf1-algo-ex-2',
        type: 'calculation',
        prompt: 'Wie viele Bits werden mindestens benötigt, um 500 verschiedene Sensorkennungen eindeutig binär zu codieren?',
        hint1: 'Suche das kleinste n mit 2ⁿ ≥ 500.',
        hint2: 'Prüfe 2⁸ = 256 und 2⁹ = 512.',
        solutionSteps: [
          '2⁸ = 256 < 500 (reicht nicht).',
          '2⁹ = 512 ≥ 500 (reicht aus).',
          'Mindestens ⌈log₂(500)⌉ = 9 Bits.',
        ],
        answer: '9 Bits',
      },
      {
        id: 'inf1-algo-ex-3',
        type: 'theory',
        prompt: 'Erkläre den Unterschied zwischen einem deterministischen und einem determinierten Algorithmus.',
        hint1: 'Das eine bezieht sich auf jeden einzelnen Ausführungsschritt, das andere nur auf das Endergebnis.',
        hint2: 'Jeder deterministische Algorithmus ist determiniert – gilt auch die Umkehrung?',
        solutionSteps: [
          'Deterministisch: Zu jedem Zeitpunkt ist der nächste Ausführungsschritt eindeutig festgelegt.',
          'Determiniert: Bei gleicher Eingabe liefert der Algorithmus immer dasselbe Endergebnis (auch wenn zwischendurch z. B. parallele/zufällige Reihenfolgen möglich sind).',
        ],
        answer: 'Deterministisch = nächster Schritt eindeutig; Determiniert = gleiches Ergebnis bei gleicher Eingabe.',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-algo-1',
        topicId: 'inf1-algo-info',
        module: 'inf1',
        front: 'Wie viele Zustände lassen sich mit n Bits darstellen?',
        back: 'Genau 2ⁿ Zustände (z. B. 8 Bit = 256 Zustände: 0 bis 255).',
      },
      {
        id: 'fc-inf1-algo-2',
        topicId: 'inf1-algo-info',
        module: 'inf1',
        front: 'Warum ist UTF-8 rückwärtskompatibel zu ASCII?',
        back: 'Weil alle 128 ASCII-Zeichen (0x00–0x7F) in UTF-8 exakt gleich als 1 Byte mit führender 0 codiert werden.',
      },
    ],
  },
  {
    id: 'inf1-coding-hamming-huffman',
    module: 'inf1',
    chapter: 2,
    prerequisite: "Baut auf Kap. 1 (Binärdarstellung & Bit-Grundlagen) auf (einf1-2)",
    learningGoal:
      'Nach dieser Einheit kannst du Hamming-Distanzen berechnen, Fehlererkennung vs. Fehlerkorrektur über die Minimaldistanz d bestimmen, Gray-Codes anwenden und präfixfreie Huffman-Codes konstruieren.',
    estimatedMinutes: 50,
    title: 'Codierungstheorie: Parität, Hamming-Distanz, Gray & Huffman',
    subtitle: 'Fehlererkennung/-korrektur (d ≥ e+1 / 2k+1) & Datenkompression (einf1-2)',
    definition:
      'Die Hamming-Distanz H(u, v) zweier gleich langer Bitwörter ist die Anzahl der Stellen, an denen sie sich unterscheiden. Ein Code mit minimaler Hamming-Distanz d_min kann bis zu e = d_min - 1 Bitfehler erkennen und bis zu k = ⌊(d_min - 1) / 2⌋ Bitfehler korrigieren. Ein Huffman-Code ist ein optimaler, präfixfreier Code (kein Codewort ist Anfang eines anderen), der häufigen Zeichen kürzere Bitfolgen zuweist.',
    intuition:
      'Ein einzelnes Paritätsbit erhöht d_min von 1 auf 2 → 1-Bit-Fehler wird erkannt (aber nicht korrigiert). Für 1-Bit-Korrektur braucht man d_min ≥ 3 (z. B. Hamming-Code). Beim Huffman-Baum verschmilzt du immer die zwei Knoten mit den kleinsten Häufigkeiten, bis nur noch die Wurzel übrig ist.',
    formulaLatex: 'e = d_{\\min} - 1 \\text{ (Erkennung)} \\qquad k = \\left\\lfloor \\frac{d_{\\min} - 1}{2} \\right\\rfloor \\text{ (Korrektur)}',
    pitfalls: [
      'Bei d_min = 3 kann man ENTWEDER 2 Fehler erkennen ODER 1 Fehler korrigieren – nicht beides gleichzeitig!',
      'Präfixfreiheit verletzt: Wenn A = "0" und B = "01", ist der Code nicht eindeutig decodierbar (Blätter im Huffman-Baum dürfen keine Kinder haben!).',
    ],
    checklist: [
      'Hamming-Distanz und d_min einer Codetabelle bestimmen',
      'Maximale Anzahl erkennbarer und korrigierbarer Fehler aus d_min berechnen',
      'Huffman-Baum aus Zeichenhäufigkeiten aufbauen und mittlere Codewortlänge bestimmen',
    ],
    exercises: [
      {
        id: 'inf1-cod-ex-1',
        type: 'calculation',
        prompt: 'Ein Code besteht aus den 4 Codewörtern {00000, 00111, 11100, 11011}. Bestimme d_min sowie die maximale Anzahl erkennbarer und korrigierbarer Bitfehler.',
        hint1: 'Berechne die Hamming-Distanz zwischen allen Paaren (6 Paare).',
        hint2: 'Nutze e = d_min - 1 und k = ⌊(d_min - 1) / 2⌋.',
        solutionSteps: [
          'H(00000, 00111) = 3, H(00000, 11100) = 3, H(00000, 11011) = 4.',
          'H(00111, 11100) = 4, H(00111, 11011) = 3, H(11100, 11011) = 3.',
          'Minimale Distanz: d_min = 3.',
          'Erkennbar: e = 3 - 1 = 2 Fehler; Korrigierbar: k = ⌊(3 - 1)/2⌋ = 1 Fehler.',
        ],
        answer: 'd_min = 3; 2 Fehler erkennbar, 1 Fehler korrigierbar',
      },
      {
        id: 'inf1-cod-ex-2',
        type: 'calculation',
        prompt: 'Gegeben sind die Zeichen A (50%), B (25%), C (15%), D (10%). Bestimme die mittlere Codewortlänge eines optimalen Huffman-Codes.',
        hint1: 'Verschmelze D(10%) + C(15%) = 25%, dann 25% + B(25%) = 50%, dann 50% + A(50%) = 100%.',
        hint2: 'Längen: A = 1 Bit, B = 2 Bits, C = 3 Bits, D = 3 Bits.',
        solutionSteps: [
          'Codenlängen: l(A) = 1, l(B) = 2, l(C) = 3, l(D) = 3.',
          'Mittlere Länge L = 0,50·1 + 0,25·2 + 0,15·3 + 0,10·3 = 0,5 + 0,5 + 0,45 + 0,30 = 1,75 Bit/Zeichen.',
        ],
        answer: '1,75 Bit/Zeichen',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-cod-1',
        topicId: 'inf1-coding-hamming-huffman',
        module: 'inf1',
        front: 'Welche minimale Hamming-Distanz d_min braucht ein Code, um 1-Bit-Fehler sicher zu korrigieren?',
        back: 'd_min ≥ 3 (denn k = ⌊(3 - 1) / 2⌋ = 1).',
      },
      {
        id: 'fc-inf1-cod-2',
        topicId: 'inf1-coding-hamming-huffman',
        module: 'inf1',
        front: 'Welche Eigenschaft macht den Gray-Code für Sensoren und KV-Diagramme so besonders?',
        back: 'Zwei aufeinanderfolgende Codewörter unterscheiden sich immer an genau 1 Bitstelle (Hamming-Distanz = 1).',
      },
    ],
  },
  {
    id: 'inf1-numbers-ieee754',
    module: 'inf1',
    chapter: 3,
    prerequisite: "Baut auf Kap. 1 (Zahlensysteme) auf (einf1-3 & einf1-4)",
    learningGoal:
      'Nach dieser Einheit kannst du negative Ganzzahlen im Zweierkomplement darstellen und addieren (inkl. Overflow-Erkennung) sowie 32-Bit IEEE-754-Gleitkommazahlen vorwärts und rückwärts berechnen.',
    estimatedMinutes: 55,
    title: 'Negative Zahlen, Zweierkomplement & IEEE 754',
    subtitle: 'Zweierkomplement, Overflow & 32-Bit Gleitkommazahlen (einf1-3, einf1-4)',
    definition:
      'Im n-Bit-Zweierkomplement liegt der Wertebereich bei [-2ⁿ⁻¹, 2ⁿ⁻¹ - 1]; die Negation erfolgt durch Bit-Invertierung + 1. Ein Überlauf (Overflow) bei Addition tritt genau dann auf, wenn zwei Zahlen mit gleichem Vorzeichen ein Ergebnis mit entgegengesetztem Vorzeichen liefern. IEEE 754 Single Precision (32 Bit) nutzt 1 Vorzeichenbit V, 8 Exponentbits E (Bias 127) und 23 Mantissenbits M.',
    intuition:
      'Beim Zweierkomplement hat das linkeste Bit (MSB) das negative Gewicht -2ⁿ⁻¹. Bei IEEE 754 wird jede normale Zahl auf 1,xxxx · 2ᵉ normiert – die führende 1 vor dem Komma ist implizit und wird nicht mitgespeichert ("Hidden Bit").',
    formulaLatex: '(-1)^V \\cdot (1 + M) \\cdot 2^{E - 127} \\qquad [-2^{n-1},\\; 2^{n-1}-1]',
    pitfalls: [
      'Bei IEEE 754 den Bias 127 vergessen oder die implizite führende 1 in die Mantisse schreiben.',
      'Beim Zweierkomplement nach dem Invertieren das +1 vergessen.',
      'Carry-Out (Übertrag aus dem MSB) ist im Zweierkomplement NICHT automatisch ein Overflow! Overflow = Carry-In zum MSB ≠ Carry-Out aus dem MSB.',
    ],
    checklist: [
      'Zweierkomplement bilden, addieren/subtrahieren und Overflow erkennen',
      'IEEE 754 (32 Bit) von Dezimal nach Binär/Hex und rückwärts berechnen',
      'Sonderfälle in IEEE 754 (0, ±∞ bei E=255 & M=0, NaN bei E=255 & M≠0) kennen',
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
      {
        id: 'inf1-ex-1b',
        type: 'calculation',
        prompt: 'Codiere -6,75 in IEEE 754 Single Precision (32 Bit) und gib das Ergebnis in Hexadezimal an.',
        hint1: '6,75 = 6 + 0,5 + 0,25 = 110,11₂ = 1,1011₂ · 2².',
        hint2: 'V = 1 (negativ), E = 2 + 127 = 129 = 1000 0001₂, M = 1011000...0.',
        solutionSteps: [
          'Vorzeichen negativ → V = 1.',
          '6,75₁₀ = 110,11₂ = 1,1011₂ · 2² → e = 2.',
          'Exponent E = 2 + 127 = 129 = 10000001₂.',
          'Mantisse M (ohne führende 1) = 1011 0000 0000 0000 0000 000.',
          'Zusammensetzen: 1 10000001 10110000000000000000000₂ = 1100 0000 1101 1000 0000 0000 0000 0000₂ = 0xC0D80000.',
        ],
        answer: '0xC0D80000',
      },
      {
        id: 'inf1-ex-1c',
        type: 'calculation',
        prompt: 'Addiere im 8-Bit-Zweierkomplement: 0101 0000 (+80) + 0100 0000 (+64). Entsteht ein Overflow?',
        hint1: 'Addiere bitweise und prüfe das Vorzeichenbit (MSB) des Ergebnisses.',
        hint2: 'Der 8-Bit-Zweierkomplement-Bereich geht nur bis +127!',
        solutionSteps: [
          '0101 0000 + 0100 0000 = 1001 0000.',
          'Beide Summanden sind positiv (MSB = 0), aber das Ergebnis hat MSB = 1 (-112).',
          'Also liegt ein Overflow vor (80 + 64 = 144 > 127).',
        ],
        answer: '1001 0000 (Ja, Overflow!)',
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
      {
        id: 'fc-inf1-1b',
        topicId: 'inf1-numbers-ieee754',
        module: 'inf1',
        front: 'Wie groß ist der Wertebereich einer 8-Bit-Zahl im Zweierkomplement?',
        back: '-128 bis +127 (allgemein: -2ⁿ⁻¹ bis 2ⁿ⁻¹ - 1).',
      },
      {
        id: 'fc-inf1-1c',
        topicId: 'inf1-numbers-ieee754',
        module: 'inf1',
        front: 'Woran erkennt man in IEEE 754 die Sonderwerte ±∞ und NaN?',
        back: 'Alle Exponentbits sind 1 (E = 255). Ist die Mantisse M = 0, bedeutet es ±∞; ist M ≠ 0, bedeutet es NaN (Not a Number).',
      },
    ],
  },
  {
    id: 'inf1-fixedpoint',
    module: 'inf1',
    chapter: 4,
    prerequisite: "Baut auf Kap. 1 & 3 (Binärbrüche & Zweierkomplement) auf (einf1-4)",
    learningGoal:
      'Nach dieser Einheit kannst du binäre Festkommazahlen (Qm.n-Format) umrechnen, ihren Wertebereich und ihre Auflösung (Genauigkeit) bestimmen sowie Addition/Subtraktion und Überläufe analysieren.',
    estimatedMinutes: 40,
    title: 'Festkommazahlen: Darstellung, Auflösung & Arithmetik',
    subtitle: 'Qm.n-Format, Wertebereich, Quantisierungsfehler & Überlauf (einf1-4)',
    definition:
      'Bei einer Festkommazahl (Fixed-Point) ist die Position des Binärkommas fest vorgegeben: m Vorkommabits und n Nachkommabits (Format Qm.n). Die Nachkommabits haben die Gewichte 2⁻¹, 2⁻², ..., 2⁻ⁿ. Die kleinste darstellbare Schrittweite (Auflösung) ist Δ = 2⁻ⁿ; der maximale Rundungsfehler beträgt Δ/2 = 2⁻ⁿ⁻¹.',
    intuition:
      'Eine Festkommazahl ist eigentlich nur eine normale Ganzzahl, bei der wir uns im Kopf ein festes Komma denken (Skalierung um 2⁻ⁿ). Vorteil: extrem schnelle Integer-Hardware (z. B. in Mikrocontrollern). Nachteil: kleinerer Wertebereich als Gleitkommazahlen.',
    formulaLatex: '\\Delta = 2^{-n} \\qquad \\text{Unsigned Q}m.n:\\; [0,\\; 2^m - 2^{-n}] \\qquad \\text{Signed Q}m.n:\\; [-2^{m-1},\\; 2^{m-1} - 2^{-n}]',
    pitfalls: [
      'Nicht jede dezimale Nachkommazahl ist binär exakt darstellbar (z. B. 0,1₁₀ = 0,0001100110011...₂ ist periodisch!).',
      'Beim Addieren zweier Festkommazahlen müssen beide dasselbe Komma-Alignment (gleiches n) haben.',
      'Bei der Multiplikation zweier Qm.n-Zahlen hat das Produkt 2n Nachkommabits und muss anschließend um n Bits nach rechts geschoben (skaliert) werden.',
    ],
    checklist: [
      'Dezimalbrüche durch wiederholte Multiplikation mit 2 in Binärbrüche umrechnen',
      'Wertebereich und Auflösung Δ = 2⁻ⁿ für signierte und unsignierte Qm.n-Formate berechnen',
      'Addition/Subtraktion im Festkommaformat durchführen und Überlauf prüfen',
    ],
    exercises: [
      {
        id: 'inf1-fp-ex-1',
        type: 'calculation',
        prompt: 'Gegeben ist eine vorzeichenlose 8-Bit-Festkommazahl im Format Q4.4 (4 Vorkomma-, 4 Nachkommabits). Welchen Dezimalwert hat 0101.1010₂ und wie groß ist die Auflösung Δ?',
        hint1: 'Vorkomma 0101₂ = 5. Nachkomma: 1·2⁻¹ + 0·2⁻² + 1·2⁻³ + 0·2⁻⁴.',
        hint2: 'Auflösung Δ = 2⁻⁴ = 1/16.',
        solutionSteps: [
          'Vorkommateil: 4 + 1 = 5.',
          'Nachkommateil: 0,5 + 0,125 = 0,625.',
          'Gesamtwert: 5,625.',
          'Auflösung Δ = 2⁻⁴ = 1/16 = 0,0625.',
        ],
        answer: '5,625 (Auflösung Δ = 0,0625)',
      },
      {
        id: 'inf1-fp-ex-2',
        type: 'calculation',
        prompt: 'Bestimme den maximal darstellbaren Wert einer vorzeichenbehafteten (Zweierkomplement) Q4.4-Festkommazahl (4 Vorkomma- inkl. Vorzeichenbit, 4 Nachkommabits).',
        hint1: 'Größtes Bitmuster: 0111.1111₂.',
        hint2: 'Formel: 2^(4-1) - 2^(-4) = 8 - 1/16.',
        solutionSteps: [
          'Größte positive Zahl: 0111.1111₂.',
          'Vorkomma = 7, Nachkomma = 15/16 = 0,9375.',
          'Maximalwert = 7,9375 (Minimalwert = -8,0).',
        ],
        answer: '7,9375',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-fp-1',
        topicId: 'inf1-fixedpoint',
        module: 'inf1',
        front: 'Wie groß ist die Auflösung (kleinste Schrittweite) einer Festkommazahl mit n Nachkommabits?',
        back: 'Δ = 2⁻ⁿ (der maximale Rundungsfehler beim Runden zur nächsten Zahl beträgt Δ/2 = 2⁻ⁿ⁻¹).',
      },
      {
        id: 'fc-inf1-fp-2',
        topicId: 'inf1-fixedpoint',
        module: 'inf1',
        front: 'Warum lässt sich 0,1₁₀ im Binärsystem nicht exakt darstellen?',
        back: 'Weil 1/10 = 1/(2·5) den Primfaktor 5 im Nenner hat und somit im Dualsystem eine unendlich periodische Darstellung (0,000110011...) ergibt.',
      },
    ],
  },
  {
    id: 'inf1-transistors-cmos',
    module: 'inf1',
    chapter: 5,
    prerequisite: "Baut auf Kap. 1–2 (Logikpegel 0/1) auf (einf1-5)",
    learningGoal:
      'Nach dieser Einheit kannst du das Grundprinzip von MOSFET-Transistoren (nMOS/pMOS) als elektronische Schalter erklären und den Aufbau einfacher CMOS-Logikgatter (NOT, NAND, NOR) herleiten.',
    estimatedMinutes: 40,
    title: 'Transistoren & CMOS-Logikgatter',
    subtitle: 'nMOS/pMOS-Schalter, Pull-Up/Pull-Down-Netzwerk & NAND/NOR-Aufbau (einf1-5)',
    definition:
      'In der CMOS-Technik (Complementary Metal-Oxide-Semiconductor) werden pMOS-Transistoren im Pull-Up-Netzwerk (zu Vdd = logisch 1) und nMOS-Transistoren im Pull-Down-Netzwerk (zu GND = logisch 0) komplementär kombiniert. Ein nMOS leitet bei Gate = 1 (High), ein pMOS leitet bei Gate = 0 (Low).',
    intuition:
      'Ein CMOS-Gatter ist wie eine Wippe: Entweder zieht das obere Netz (pMOS) den Ausgang auf 1, oder das untere Netz (nMOS) zieht ihn auf 0 – niemals beide gleichzeitig! Deshalb verbraucht CMOS im Ruhezustand fast keinen Strom. Und weil CMOS immer invertiert, sind NAND und NOR einfacher (je 4 Transistoren) als AND und OR (je 6 Transistoren).',
    pitfalls: [
      'nMOS und pMOS verwechseln: nMOS schließt bei 1, pMOS schließt bei 0 (Kreis am Gate-Symbol!).',
      'Kurzschluss (Vdd direkt mit GND verbunden) oder Floating Output (Ausgang weder mit Vdd noch mit GND verbunden) beim Schaltungsentwurf vermeiden.',
      'Ein direktes CMOS-AND ohne Inverter dahinter gibt es nicht – man baut immer NAND + NOT.',
    ],
    checklist: [
      'Schaltverhalten von nMOS (leitet bei 1) und pMOS (leitet bei 0) sicher anwenden',
      'CMOS-Inverter (2 Transistoren), CMOS-NAND (4 Transistoren) und CMOS-NOR (4 Transistoren) skizzieren',
      'Erklären, warum NAND/NOR in CMOS effizienter sind als AND/OR',
    ],
    exercises: [
      {
        id: 'inf1-cmos-ex-1',
        type: 'theory',
        prompt: 'Wie sind die pMOS- und nMOS-Transistoren in einem 2-Eingangs-CMOS-NAND-Gatter verschaltet (Reihe vs. Parallel)?',
        hint1: 'Der Ausgang eines NAND ist nur dann 0 (GND), wenn A=1 UND B=1 gilt.',
        hint2: 'Für UND im Pull-Down-Netzwerk (nMOS) braucht man eine Reihenschaltung; das Pull-Up-Netzwerk (pMOS) ist dual dazu.',
        solutionSteps: [
          'Pull-Down (nMOS zu GND): Zwei nMOS in REIHE → leiten nur zusammen, wenn A=1 UND B=1 → Ausgang = 0.',
          'Pull-Up (pMOS zu Vdd): Zwei pMOS PARALLEL → sobald A=0 ODER B=0, leitet mindestens ein pMOS → Ausgang = 1.',
          'Insgesamt: 4 Transistoren.',
        ],
        answer: 'nMOS in Reihe (Pull-Down), pMOS parallel (Pull-Up), insgesamt 4 Transistoren.',
      },
      {
        id: 'inf1-cmos-ex-2',
        type: 'theory',
        prompt: 'Wie viele Transistoren benötigt ein 2-Eingangs-AND-Gatter in CMOS-Technik und warum?',
        hint1: 'CMOS-Gatter sind von Natur aus invertierend.',
        hint2: 'Wie baut man ein AND aus NAND und NOT?',
        solutionSteps: [
          'Ein CMOS-NAND benötigt 4 Transistoren (2 pMOS + 2 nMOS).',
          'Ein nachgeschalteter CMOS-Inverter (NOT) benötigt 2 Transistoren (1 pMOS + 1 nMOS).',
          'Zusammen: 4 + 2 = 6 Transistoren.',
        ],
        answer: '6 Transistoren (4 für NAND + 2 für nachgeschalteten Inverter).',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-cmos-1',
        topicId: 'inf1-transistors-cmos',
        module: 'inf1',
        front: 'Bei welchem Logikpegel am Gate leitet ein nMOS- bzw. ein pMOS-Transistor?',
        back: 'nMOS leitet bei High (1); pMOS leitet bei Low (0).',
      },
      {
        id: 'fc-inf1-cmos-2',
        topicId: 'inf1-transistors-cmos',
        module: 'inf1',
        front: 'Warum hat ein CMOS-Gatter im statischen Zustand (ohne Umschalten) nahezu keinen Stromverbrauch?',
        back: 'Weil Pull-Up- und Pull-Down-Netzwerk komplementär sind: Es existiert im Ruhezustand kein leitender Pfad von Vdd nach GND.',
      },
    ],
  },
  {
    id: 'inf1-digital-kv',
    module: 'inf1',
    chapter: 6,
    prerequisite: "Baut auf Kap. 5 (Logikgatter) auf (einf1-7 Teil 1)",
    learningGoal:
      'Nach dieser Einheit kannst du Wahrheitstabellen in DNF/KNF überführen, Boolesche Funktionen algebraisch und mit KV-Diagrammen minimieren sowie Halb-/Volladdierer und Multiplexer entwerfen.',
    estimatedMinutes: 55,
    title: 'Digitaltechnik, Boolesche Algebra & KV-Diagramme',
    subtitle: 'DNF/KNF, Karnaugh-Veitch-Minimierung, Addierer & Multiplexer (einf1-7 Teil 1)',
    definition:
      'Boolesche Funktionen lassen sich als DNF (Disjunktive Normalform: ODER-Verknüpfung von Mintermen) oder KNF (Konjunktive Normalform) darstellen und mit KV-Diagrammen durch maximal große Zweierpotenz-Blöcke (1, 2, 4, 8, 16) minimal vereinfachen. Don’t-Care-Werte (X) dürfen beliebig als 0 oder 1 genutzt werden, um größere Blöcke zu bilden.',
    intuition:
      'Ein KV-Diagramm ist eine gefaltete Wahrheitstafel: Benachbarte Felder unterscheiden sich immer nur in genau einer Variable (Gray-Code) – deshalb darfst du Blöcke auch über die Ränder (links↔rechts, oben↔unten) und über alle 4 Ecken hinweg bilden!',
    formulaLatex: '\\overline{A \\cdot B} = \\overline{A} + \\overline{B} \\qquad A + A \\cdot B = A \\qquad S = A \\oplus B',
    pitfalls: [
      'Im KV-Diagramm 3er- oder 6er-Blöcke bilden (nur Zweierpotenzen 1, 2, 4, 8 erlaubt!).',
      'Gray-Code-Reihenfolge (00, 01, 11, 10) an den Achsen verwechseln.',
      'Don’t-Care-Felder (X) zwanghaft abdecken wollen – man muss nur alle 1en abdecken, X-Felder sind optional!',
    ],
    checklist: [
      'DNF und KNF direkt aus einer Wahrheitstafel ablesen',
      '4-Variablen-KV-Diagramme (inkl. Don’t-Cares) minimal in DNF vereinfachen',
      'Halbaddierer (Sum = A⊕B, Carry = A·B), Volladdierer und Multiplexer erklären',
    ],
    exercises: [
      {
        id: 'inf1-ex-2',
        type: 'theory',
        prompt: 'Vereinfache den booleschen Ausdruck Y = A·B + A·¬B + ¬A·B algebraisch.',
        hint1: 'Fasse zuerst die ersten beiden Terme zusammen: A·(B + ¬B) = A.',
        hint2: 'Nutze danach das Absorptionsgesetz A + ¬A·B = A + B.',
        solutionSteps: [
          'Y = A·(B + ¬B) + ¬A·B = A·1 + ¬A·B = A + ¬A·B.',
          'Mit A = A + A·B gilt: A + A·B + ¬A·B = A + B·(A + ¬A) = A + B.',
        ],
        answer: 'A + B',
      },
      {
        id: 'inf1-ex-2b',
        type: 'theory',
        prompt: 'Eine 3-Variablen-Funktion f(A,B,C) hat 1en bei den Mintermen m0(000), m1(001), m4(100), m5(101). Bestimme die minimale DNF.',
        hint1: 'Schreibe die 4 Bitmuster untereinander: 000, 001, 100, 101.',
        hint2: 'Welche Variable bleibt in allen 4 Mintermen konstant?',
        solutionSteps: [
          'A wechselt (0 und 1) → fällt weg.',
          'C wechselt (0 und 1) → fällt weg.',
          'B ist in allen 4 Mintermen 0 → ¬B.',
          'Minimale DNF: f(A,B,C) = ¬B.',
        ],
        answer: '¬B',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-2',
        topicId: 'inf1-digital-kv',
        module: 'inf1',
        front: 'Welche Blockgrößen sind im KV-Diagramm erlaubt?',
        back: 'Nur Zweierpotenzen: 1, 2, 4, 8, 16 (rechteckig, auch über Ränder und Ecken hinweg).',
      },
      {
        id: 'fc-inf1-2b',
        topicId: 'inf1-digital-kv',
        module: 'inf1',
        front: 'Wie lauten die Gleichungen für Summe S und Übertrag C eines Halbaddierers?',
        back: 'S = A ⊕ B (XOR), C = A · B (AND).',
      },
    ],
  },
  {
    id: 'inf1-sequential-flipflops',
    module: 'inf1',
    chapter: 7,
    prerequisite: "Baut auf Kap. 6 (Schaltnetze & Boolesche Algebra) auf (einf1-7 Teil 2)",
    learningGoal:
      'Nach dieser Einheit kannst du Schaltnetze von Schaltwerken unterscheiden, die Funktion von SR-, D-, JK- und T-Flip-Flops sicher bestimmen sowie Mealy- und Moore-Automaten als Schaltwerk entwerfen.',
    estimatedMinutes: 55,
    title: 'Schaltwerke, Flip-Flops & Mealy-/Moore-Automaten',
    subtitle: 'SR-, D-, JK-, T-Flip-Flops, Taktflanken, Zustandstabellen & Automaten (einf1-7 Teil 2)',
    definition:
      'Im Gegensatz zu Schaltnetzen (Ausgang hängt nur vom aktuellen Eingang ab) besitzen Schaltwerke Speicher (Flip-Flops), sodass der Ausgang auch vom aktuellen Zustand abhängt. Taktflankengesteuerte Flip-Flops übernehmen neue Werte nur bei einer steigenden (oder fallenden) Taktflanke. Bei einem Moore-Automaten hängt die Ausgabe nur vom Zustand ab; bei einem Mealy-Automaten hängt sie vom Zustand UND der Eingabe ab.',
    intuition:
      'Das D-Flip-Flop (Delay) ist der einfachste 1-Bit-Speicher: Bei der Taktflanke merkt es sich einfach das, was am Eingang D anliegt (Q_next = D). Das JK-Flip-Flop löst den verbotenen Zustand (S=1, R=1) des SR-Flip-Flops elegant auf: Bei J=1, K=1 kippt (toggelt) der Ausgang einfach um!',
    formulaLatex: '\\text{D-FF: } Q^+ = D \\qquad \\text{T-FF: } Q^+ = T \\oplus Q \\qquad \\text{JK-FF: } Q^+ = J\\overline{Q} + \\overline{K}Q',
    pitfalls: [
      'Zustandsgesteuerte Latches nicht mit flankengesteuerten Flip-Flops verwechseln (Dreieck am Takteingang = Flankensteuerung).',
      'Beim SR-Flip-Flop ist S=1, R=1 der verbotene/undefinierte Zustand.',
      'Mealy vs. Moore: Moore reagiert erst mit dem nächsten Takt auf eine Eingabeänderung (Ausgabe steht IM Zustandskreis); Mealy reagiert sofort (Ausgabe steht AM Übergangspfeil).',
    ],
    checklist: [
      'Wahrheitstabellen von SR-, D-, JK- und T-Flip-Flops auswendig beherrschen',
      'Aus einem Zustandsübergangsdiagramm die Zustandstabelle und D-Flip-Flop-Ansteuergleichungen aufstellen',
      'Mealy- und Moore-Automaten unterscheiden und ineinander überführen',
    ],
    exercises: [
      {
        id: 'inf1-ff-ex-1',
        type: 'theory',
        prompt: 'Ein flankengesteuertes JK-Flip-Flop hat aktuell den Zustand Q = 1. Welchen Zustand Q+ hat es nach der nächsten Taktflanke für (a) J=0, K=0, (b) J=0, K=1 und (c) J=1, K=1?',
        hint1: '00 = Speichern, 01 = Reset (0), 10 = Set (1), 11 = Toggle (Invertieren).',
        hint2: 'Bei Q = 1 ergibt Toggle den Wert 0.',
        solutionSteps: [
          '(a) J=0, K=0 (Speichern): Q+ = Q = 1.',
          '(b) J=0, K=1 (Reset): Q+ = 0.',
          '(c) J=1, K=1 (Toggle): Q+ = ¬Q = 0.',
        ],
        answer: '(a) 1, (b) 0, (c) 0',
      },
      {
        id: 'inf1-ff-ex-2',
        type: 'calculation',
        prompt: 'Wie viele D-Flip-Flops benötigt ein binär codiertes Schaltwerk mindestens, um 10 verschiedene Zustände zu speichern?',
        hint1: 'Jedes Flip-Flop speichert 1 Bit. Mit k Flip-Flops sind 2ᵏ Zustände möglich.',
        hint2: 'Suche das kleinste k mit 2ᵏ ≥ 10.',
        solutionSteps: [
          '2³ = 8 < 10 (reicht nicht).',
          '2⁴ = 16 ≥ 10 (reicht aus).',
          'Man benötigt mindestens 4 Flip-Flops.',
        ],
        answer: '4 Flip-Flops',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-ff-1',
        topicId: 'inf1-sequential-flipflops',
        module: 'inf1',
        front: 'Was ist der Unterschied zwischen einem Moore- und einem Mealy-Automaten?',
        back: 'Moore: Ausgabe hängt NUR vom aktuellen Zustand ab (steht im Zustand). Mealy: Ausgabe hängt vom aktuellen Zustand UND von der aktuellen Eingabe ab (steht am Übergangspfeil).',
      },
      {
        id: 'fc-inf1-ff-2',
        topicId: 'inf1-sequential-flipflops',
        module: 'inf1',
        front: 'Wie verhält sich ein JK-Flip-Flop bei J = 1 und K = 1 an der Taktflanke?',
        back: 'Es toggelt (invertiert seinen Zustand: Q+ = ¬Q).',
      },
    ],
  },
  {
    id: 'inf1-arch-assembler',
    module: 'inf1',
    chapter: 8,
    prerequisite: "Baut auf Kap. 3 & 7 (Zweierkomplement, Register & Takt) auf (einf1-8)",
    learningGoal:
      'Nach dieser Einheit kannst du die Von-Neumann-Architektur, den Fetch-Decode-Execute-Zyklus, zentrale Register (PC, IR, SP, Statusflags) und einfache Assembler-/Maschinensprache-Programme (inkl. Schleifen & Sprüngen) sicher nachvollziehen.',
    estimatedMinutes: 55,
    title: 'Rechnerarchitektur & Maschinensprache (Assembler)',
    subtitle: 'Von-Neumann-Zyklus, Register, Flags, Speicherzugriffe & Sprünge (einf1-8)',
    definition:
      'Die Von-Neumann-Architektur speichert Programme und Daten im selben Hauptspeicher und arbeitet Befehle im Fetch-Decode-Execute-Zyklus ab. Zentrale Register sind PC/IP (Program Counter: Adresse des nächsten Befehls), IR (Instruction Register), SP (Stack Pointer) und das Statusregister (Zero-Flag Z, Carry C, Negative/Sign N, Overflow V). Bedingte Sprünge (BEQ/JZ, BNE/JNZ, BLT) prüfen diese Flags.',
    intuition:
      'Assembler ist C ohne Komfort: Statt for-Schleifen vergleichst du zwei Register (CMP), setzt damit Flags im Statusregister und springst mit einem bedingten Sprung (z. B. JNZ) zurück an eine Marke (Label).',
    codeExample: `; Beispiel: Summe von 1 bis 5 in R1 berechnen (Pseudo-Assembler)
    MOV R0, #5      ; Schleifenzähler = 5
    MOV R1, #0      ; Summe = 0
LOOP:
    ADD R1, R1, R0  ; R1 = R1 + R0
    SUB R0, R0, #1  ; R0 = R0 - 1 (setzt Zero-Flag, wenn R0 == 0)
    JNZ LOOP        ; Springe zu LOOP, solange Zero-Flag == 0
    HALT            ; Ergebnis in R1 = 15`,
    pitfalls: [
      'Unmittelbare Adressierung (#5 = Wert 5) nicht mit direkter/indirekter Speicheradressierung ([R0] = Wert an Speicheradresse R0) verwechseln!',
      'Bei der Ausführung von Fetch wird der PC bereits auf den NÄCHSTEN Befehl erhöht.',
      'Von-Neumann-Flaschenhals: Da Code und Daten denselben Bus nutzen, begrenzt die Busbandbreite die CPU-Leistung (Gegenentwurf: Harvard-Architektur).',
    ],
    checklist: [
      'Fetch-Decode-Execute-Zyklus und Aufgabe von ALU, Steuerwerk, PC, IR, SP erklären',
      'Adressierungsarten (unmittelbar, Register, direkt, register-indirekt) unterscheiden',
      'Kleine Assembler-Schleifen und Verzweigungen per Registertabelle Schritt für Schritt tracen',
    ],
    exercises: [
      {
        id: 'inf1-asm-ex-1',
        type: 'code_tracing',
        prompt: 'Welcher Wert steht nach Ausführung dieses Assembler-Snippets in Register R2?',
        codeSnippet: `    MOV R1, #4
    MOV R2, #1
L1: ADD R2, R2, R2
    SUB R1, R1, #1
    JNZ L1`,
        hint1: 'ADD R2, R2, R2 verdoppelt R2 in jedem Schleifendurchlauf.',
        hint2: 'Die Schleife läuft genau 4-mal (R1: 4 → 3 → 2 → 1 → 0).',
        solutionSteps: [
          'Start: R1 = 4, R2 = 1.',
          'Durchlauf 1: R2 = 2, R1 = 3 (Z=0 → Sprung).',
          'Durchlauf 2: R2 = 4, R1 = 2 (Z=0 → Sprung).',
          'Durchlauf 3: R2 = 8, R1 = 1 (Z=0 → Sprung).',
          'Durchlauf 4: R2 = 16, R1 = 0 (Z=1 → kein Sprung).',
          'Endergebnis: R2 = 16.',
        ],
        answer: '16',
      },
      {
        id: 'inf1-asm-ex-2',
        type: 'theory',
        prompt: 'Worin besteht der zentrale Unterschied zwischen der Von-Neumann- und der Harvard-Architektur?',
        hint1: 'Wie sind Programmspeicher und Datenspeicher bzw. ihre Busse organisiert?',
        hint2: 'Denke an den Von-Neumann-Flaschenhals.',
        solutionSteps: [
          'Von-Neumann: Gemeinsamer Speicher und gemeinsamer Bus für Befehle und Daten.',
          'Harvard: Getrennte Speicher und getrennte Busse für Befehle und Daten → gleichzeitiges Laden von Befehl und Datum möglich.',
        ],
        answer: 'Von-Neumann: gemeinsamer Speicher/Bus für Code & Daten; Harvard: getrennte Speicher/Busse.',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-3',
        topicId: 'inf1-arch-assembler',
        module: 'inf1',
        front: 'Was sind die 3 Schritte des Von-Neumann-Befehlszyklus?',
        back: '1. Fetch (Befehl holen) → 2. Decode (Befehl entschlüsseln) → 3. Execute (Befehl ausführen)',
      },
      {
        id: 'fc-inf1-asm-2',
        topicId: 'inf1-arch-assembler',
        module: 'inf1',
        front: 'Welche Aufgabe hat das Register PC (Program Counter / Befehlszähler)?',
        back: 'Es speichert die Speicheradresse des nächsten auszuführenden Maschinenbefehls.',
      },
    ],
  },
  {
    id: 'inf1-memory-periphery',
    module: 'inf1',
    chapter: 9,
    prerequisite: "Baut auf Kap. 8 (CPU, Register & Bus-Architektur) auf (einf1-9)",
    learningGoal:
      'Nach dieser Einheit kannst du die Speicherhierarchie (Register → Cache → RAM → SSD), Bus-Systeme (Daten-, Adress-, Steuerbus), adressierbaren Speicherraum sowie Peripherie-Anbindung (Polling, Interrupts, DMA) erklären.',
    estimatedMinutes: 45,
    title: 'Speicherhierarchie, Busse & Peripherie',
    subtitle: 'Cache/RAM/ROM, Adressraum-Berechnung, Polling, Interrupts & DMA (einf1-9)',
    definition:
      'Die Speicherhierarchie verbindet schnellen, kleinen, teuren Speicher (Register, L1/L2/L3-Cache, SRAM) mit langsamem, großem, günstigem Speicher (DRAM/RAM, SSD/HDD) unter Ausnutzung von zeitlicher und räumlicher Lokalität. Ein Systembus besteht aus Adressbus (Breite a Bit → max. 2ᵃ adressierbare Speicherzellen), Datenbus und Steuerbus. Peripherie kommuniziert per Polling (aktives Warten), Interrupts (ereignisgesteuert) oder DMA (Direct Memory Access ohne CPU-Last).',
    intuition:
      'Polling ist, als würdest du alle 5 Sekunden zur Haustür laufen und nachsehen, ob ein Paket da ist. Ein Interrupt ist die Türklingel: Du arbeitest weiter und unterbrichst erst, wenn es klingelt. DMA ist ein Assistent, der das Paket direkt ins Lager trägt, ohne dich überhaupt zu stören.',
    formulaLatex: '\\text{Max. Speicher} = 2^{\\text{Adressbusbreite}} \\cdot \\text{Wortbreite}',
    pitfalls: [
      'SRAM (schnell, Flip-Flops, Cache, kein Refresh) vs. DRAM (Kondensatoren, Hauptspeicher, braucht periodischen Refresh) verwechseln.',
      'Bei der Adressraum-Berechnung genau prüfen, ob Byte-adressierbar (1 Byte pro Adresse) oder Wort-adressierbar angegeben ist.',
    ],
    checklist: [
      'Speicherhierarchie (Geschwindigkeit, Größe, Flüchtigkeit) und Lokalitätsprinzip erklären',
      'Maximal adressierbaren Speicher aus der Adressbusbreite berechnen',
      'Polling, Interrupts und DMA vergleichen',
    ],
    exercises: [
      {
        id: 'inf1-mem-ex-1',
        type: 'calculation',
        prompt: 'Ein byte-adressierbarer Prozessor besitzt einen 24-Bit-Adressbus. Wie groß ist der maximal direkt adressierbare Hauptspeicher in MiB?',
        hint1: '2²⁴ Bytes = 2⁴ · 2²⁰ Bytes.',
        hint2: '1 MiB = 2²⁰ Bytes.',
        solutionSteps: [
          'Anzahl adressierbarer Bytes = 2²⁴.',
          '2²⁴ = 2⁴ · 2²⁰ = 16 · 1 MiB = 16 MiB.',
        ],
        answer: '16 MiB',
      },
      {
        id: 'inf1-mem-ex-2',
        type: 'theory',
        prompt: 'Warum nutzt man für große Datenübertragungen (z. B. von SSD in den RAM) DMA statt Polling oder Einzelbyte-Interrupts?',
        hint1: 'Wer kopiert bei Polling/Interrupts jedes einzelne Byte?',
        hint2: 'Was kann die CPU während eines DMA-Transfers tun?',
        solutionSteps: [
          'Bei Polling verschwendet die CPU 100% ihrer Rechenzeit mit Warten.',
          'Bei Einzelbyte-Interrupts entsteht massiver Overhead durch ständige Kontextwechsel.',
          'DMA (Direct Memory Access) überträgt ganze Datenblöcke direkt zwischen Peripherie und RAM, sodass die CPU währenddessen andere Aufgaben ausführen kann.',
        ],
        answer: 'DMA überträgt Datenblöcke direkt zwischen Peripherie und RAM und entlastet so die CPU.',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-mem-1',
        topicId: 'inf1-memory-periphery',
        module: 'inf1',
        front: 'Was ist der Unterschied zwischen SRAM und DRAM?',
        back: 'SRAM (Static RAM): aus Flip-Flops, sehr schnell, teuer, kein Refresh nötig (→ CPU-Cache). DRAM (Dynamic RAM): aus Kondensatoren, hohe Dichte, günstiger, braucht regelmäßigen Refresh (→ Hauptspeicher).',
      },
      {
        id: 'fc-inf1-mem-2',
        topicId: 'inf1-memory-periphery',
        module: 'inf1',
        front: 'Nenne die 3 Teilbusse eines klassischen Rechnerbusses.',
        back: '1. Adressbus (wohin?), 2. Datenbus (was?), 3. Steuerbus (Lesen/Schreiben/Takt/Interrupts).',
      },
    ],
  },
  {
    id: 'inf1-arch-automata',
    module: 'inf1',
    chapter: 10,
    prerequisite: "Baut auf Kap. 1 & 7 (Algorithmen & Zustandsautomaten) auf (einf1-9 & 10)",
    learningGoal:
      'Nach dieser Einheit kannst du formale Sprachen, Grammatiken (Chomsky-Hierarchie Typ 0–3), reguläre Ausdrücke und endliche Automaten (DEA/NEA) sicher konstruieren und Wort-Akzeptanz formal prüfen.',
    estimatedMinutes: 55,
    title: 'Formale Sprachen, Grammatiken & Endliche Automaten',
    subtitle: 'Chomsky-Hierarchie, Reguläre Ausdrücke & DEA/NEA (einf1-9, einf1-10)',
    definition:
      'Eine Grammatik G = (V, Σ, P, S) erzeugt eine formale Sprache L(G) ⊆ Σ*. Die Chomsky-Hierarchie gliedert Sprachen in Typ 3 (regulär ↔ DEA/NEA), Typ 2 (kontextfrei ↔ Kellerautomat), Typ 1 (kontextsensitiv) und Typ 0 (rekursiv aufzählbar ↔ Turingmaschine). Ein DEA ist ein 5-Tupel (Q, Σ, δ, q₀, F), bei dem δ: Q × Σ → Q total und eindeutig ist.',
    intuition:
      'Ein DEA ist wie ein Getränkeautomat ohne Kurzzeitgedächtnis: Er weiß immer nur, in welchem Zustand er gerade ist, und reagiert auf das nächste Eingabezeichen. Ein NEA darf mehrere mögliche Pfeile für dasselbe Zeichen (oder ε-Übergänge) haben – akzeptiert wird, sobald mindestens ein Pfad in einem Endzustand landet.',
    formulaLatex: 'G = (V, \\Sigma, P, S) \\qquad \\text{Typ 3 (DEA)} \\subset \\text{Typ 2 (Keller)} \\subset \\text{Typ 1} \\subset \\text{Typ 0}',
    pitfalls: [
      'Beim DEA einen Übergang vergessen (jeder Zustand braucht für JEDES Zeichen aus Σ genau einen Pfeil – ggf. einen Fehler-/Fangzustand!).',
      'Das leere Wort ε vergessen zu prüfen (ε ∈ L genau dann, wenn der Startzustand q₀ ∈ F ein Endzustand ist).',
      'Die Sprache {aⁿbⁿ | n ≥ 1} ist NICHT regulär (Typ 2, kontextfrei), weil ein endlicher Automat nicht beliebig hoch zählen kann!',
    ],
    checklist: [
      'Chomsky-Hierarchie (Typ 0–3) den Produktionsregeln und Automatenmodellen zuordnen',
      'DEA für gegebene reguläre Sprachen (z. B. „endet auf 01“, „gerade Anzahl 1en“) zeichnen',
      'Wort-Akzeptanz durch schrittweise Übergangsfolge δ*(q₀, w) prüfen',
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
      {
        id: 'inf1-ex-3b',
        type: 'theory',
        prompt: 'Welcher reguläre Ausdruck beschreibt alle Wörter über Σ={a,b}, die mit "a" beginnen und mit "b" enden?',
        hint1: 'Am Anfang muss zwingend ein a stehen, am Ende zwingend ein b.',
        hint2: 'Dazwischen darf eine beliebige Folge aus a und b stehen (auch leer).',
        solutionSteps: [
          'Start: a',
          'Mitte: (a|b)* (beliebig viele a oder b, inkl. 0-mal)',
          'Ende: b',
          'Regulärer Ausdruck: a(a|b)*b.',
        ],
        answer: 'a(a|b)*b',
      },
    ],
    flashcards: [
      {
        id: 'fc-inf1-aut-1',
        topicId: 'inf1-arch-automata',
        module: 'inf1',
        front: 'Welcher Chomsky-Typ entspricht regulären Sprachen und welchem Automatenmodell?',
        back: 'Chomsky Typ 3 (reguläre Sprachen) ↔ Endlicher Automat (DEA / NEA).',
      },
      {
        id: 'fc-inf1-aut-2',
        topicId: 'inf1-arch-automata',
        module: 'inf1',
        front: 'Warum kann kein endlicher Automat (DEA) die Sprache L = {aⁿbⁿ | n ≥ 0} erkennen?',
        back: 'Weil ein DEA nur endlich viele Zustände hat und daher nicht beliebig viele vorangegangene "a" zählen kann, um sie mit der Anzahl der "b" abzugleichen (dafür braucht man einen Kellerautomaten, Typ 2).',
      },
    ],
  },
];
