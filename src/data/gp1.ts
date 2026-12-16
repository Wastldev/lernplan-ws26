import { TopicLesson } from '../types/learning';

export const GP1_LESSONS: TopicLesson[] = [
  {
    id: 'gp1-basics',
    module: 'gp1',
    chapter: 1,
    prerequisite: "Startpunkt – keine Vorkenntnisse nötig (gdp1-1 & gdp1-2)",
    learningGoal:
      'Nach dieser Einheit kannst du die C-Build-Pipeline erklären, Datentypen, implizite/explizite Typumwandlungen, Operatoren (inkl. Bit- & Kurzschlussoperatoren) sowie Schleifen und printf/scanf fehlerfrei anwenden.',
    estimatedMinutes: 55,
    title: 'C-Grundlagen, Datentypen, Operatoren & I/O',
    subtitle: 'Build-Pipeline, Integer-Division, Kurzschlussauswertung, Schleifen & printf/scanf',
    definition:
      'C ist eine statisch typisierte, kompilierte Programmiersprache. Die Übersetzung erfolgt in 4 Phasen: Präprozessor (#include, #define) → Compiler (C nach Assembler) → Assembler (Objektcode .o) → Linker (Verbinden mit Bibliotheken wie libc zur ausführbaren Datei). Ausdrücke werden nach Operatorrangfolge ausgewertet; bei logischem && und || gilt Kurzschlussauswertung (Short-Circuiting).',
    intuition:
      'Der Compiler prüft jeden Typ streng vorab. Bei 5 / 2 sieht er zwei int-Werte und verwirft den Rest gnadenlos (= 2), außer du erzwingst mit (double)5 / 2 eine Gleitkomma-Division. Bei (a != 0 && b / a > 2) wird b / a gar nicht erst ausgeführt, wenn a == 0 ist – das rettet dich vor Division durch 0.',
    codeExample: `#include <stdio.h>

int main(void) {
    int a = 5, b = 2;
    double erg = (double)a / b; // Expliziter Cast -> 2.50
    int mask = 0x0F;            // Bitmaske: untere 4 Bits
    int lowNibble = a & mask;   // Bitweises UND -> 5

    printf("Ergebnis: %.2lf, Nibble: %d\\n", erg, lowNibble);
    return 0;
}`,
    pitfalls: [
      'if (x = 5) statt if (x == 5): weist x den Wert 5 zu und ist immer wahr!',
      'scanf("%lf", &x) benötigt bei double zwingend %lf (bei float %f) und den Adressoperator &.',
      'Semikolon direkt nach for(...); oder while(...); erzeugt eine leere Schleife.',
      'Bitweises & / | nicht mit logischem && / || verwechseln (z. B. 2 & 1 == 0, aber 2 && 1 == 1).',
      'Signed Integer Overflow ist in C Undefined Behavior (UB), nicht garantiert Wrap-Around.',
    ],
    checklist: [
      '4 Phasen der Build-Pipeline (Präprozessor → Compiler → Assembler → Linker) erklären',
      'Integer-Division vs. explizites Casting (double)a / b sicher anwenden',
      'Pre-/Post-Inkrement (++i vs. i++) und Kurzschlussauswertung (&&, ||) exakt tracen',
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
      {
        id: 'gp1-ex-1b',
        type: 'code_tracing',
        prompt: 'Was gibt folgender Code mit Kurzschlussauswertung aus?',
        codeSnippet: `int a = 0, b = 5;
if (a != 0 && ++b > 5) {
    a = 1;
}
if (a == 0 || ++b > 5) {
    a = 2;
}
printf("%d %d", a, b);`,
        hint1: 'Bei && wird der rechte Operand nur ausgewertet, wenn der linke wahr ist.',
        hint2: 'Bei || wird der rechte Operand nur ausgewertet, wenn der linke falsch ist.',
        solutionSteps: [
          'Erstes if: a != 0 ist falsch (0). Wegen &&-Kurzschluss wird ++b NICHT ausgeführt. b bleibt 5.',
          'Zweites if: a == 0 ist wahr (1). Wegen ||-Kurzschluss wird ++b wieder NICHT ausgeführt. b bleibt 5, a wird 2.',
          'Ausgabe: "2 5".',
        ],
        answer: '2 5',
      },
      {
        id: 'gp1-ex-1c',
        type: 'code_tracing',
        prompt: 'Was gibt diese Schleife mit continue und break aus?',
        codeSnippet: `int s = 0;
for (int i = 1; i <= 6; i++) {
    if (i % 2 == 0) continue;
    if (i == 5) break;
    s += i;
}
printf("%d", s);`,
        hint1: 'continue springt direkt zum Schleifeninkrement (i++).',
        hint2: 'break verlässt die Schleife sofort, bevor s += i ausgeführt wird.',
        solutionSteps: [
          'i = 1: ungerade, != 5 → s = 1.',
          'i = 2: gerade → continue.',
          'i = 3: ungerade, != 5 → s = 1 + 3 = 4.',
          'i = 4: gerade → continue.',
          'i = 5: ungerade, == 5 → break (Schleife endet).',
          'Ausgabe: "4".',
        ],
        answer: '4',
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
      {
        id: 'fc-gp1-1c',
        topicId: 'gp1-basics',
        module: 'gp1',
        front: 'Was bedeutet Kurzschlussauswertung (Short-Circuiting) bei && und ||?',
        back: 'Sobald das Ergebnis durch den linken Operanden feststeht (falsch bei &&, wahr bei ||), wird der rechte Operand gar nicht mehr ausgewertet.',
      },
      {
        id: 'fc-gp1-1d',
        topicId: 'gp1-basics',
        module: 'gp1',
        front: 'Welche Format-Specifier braucht scanf für float vs. double?',
        back: 'float: %f, double: %lf (immer mit Adressoperator &, z. B. scanf("%lf", &x)).',
      },
    ],
  },
  {
    id: 'gp1-switch-enum-typedef',
    module: 'gp1',
    chapter: 2,
    prerequisite: "Baut auf Kap. 1 (Datentypen & Kontrollstrukturen) auf (gdp1-3)",
    learningGoal:
      'Nach dieser Einheit kannst du switch-Anweisungen inklusive Fall-through und default sicher tracen sowie bool, enum und typedef sauber zur Strukturierung von C-Code einsetzen.',
    estimatedMinutes: 40,
    title: 'Vertiefung C: switch, bool, enum & typedef',
    subtitle: 'Fall-through, <stdbool.h>, Aufzählungstypen & Typ-Aliase (gdp1-3)',
    definition:
      'switch verzweigt anhand eines ganzzahligen Ausdrucks (int, char, enum) direkt zum passenden case-Label; ohne break läuft die Ausführung in den nächsten case weiter (Fall-through). <stdbool.h> stellt bool, true (1) und false (0) bereit. enum definiert benannte Ganzzahlkonstanten (Standardstart 0, +1 pro Eintrag). typedef vergibt einen neuen Aliasnamen für einen bestehenden Datentyp.',
    intuition:
      'Stell dir switch wie Sprungmarken in einem Skript vor: case 2: springt zu Zeile 2, aber nur break sagt "Stopp, raus hier!". enum ersetzt magische Zahlen wie 0, 1, 2 durch sprechende Namen wie ROT, GELB, GRUEN.',
    codeExample: `#include <stdio.h>
#include <stdbool.h>

typedef enum {
    AMPEL_ROT = 1,
    AMPEL_GELB,     // automatisch 2
    AMPEL_GRUEN     // automatisch 3
} Ampel;

bool darfFahren(Ampel a) {
    switch (a) {
        case AMPEL_GRUEN:
            return true;
        case AMPEL_ROT:
        case AMPEL_GELB: // bewusstes Fall-through
            return false;
        default:
            return false;
    }
}`,
    pitfalls: [
      'Vergessenes break in einem switch-case führt zu unbeabsichtigtem Fall-through!',
      'switch funktioniert NICHT mit float, double oder Strings (char*) – nur mit ganzzahligen Typen (int, char, enum).',
      'Ohne #include <stdbool.h> (vor C23) sind bool, true und false unbekannte Bezeichner.',
      'In C ist jeder Wert != 0 logisch wahr (auch negative Zahlen wie -1), nur 0 ist falsch.',
    ],
    checklist: [
      'switch mit break, gewolltem Fall-through und default fehlerfrei tracen',
      'enum-Werte mit und ohne explizite Startwerte bestimmen',
      'bool aus <stdbool.h> und typedef korrekt anwenden',
    ],
    exercises: [
      {
        id: 'gp1-sw-ex-1',
        type: 'code_tracing',
        prompt: 'Was gibt dieser switch-Block aus? Achte genau auf fehlende breaks!',
        codeSnippet: `int x = 2, res = 0;
switch (x) {
    case 1: res += 10; break;
    case 2: res += 20;
    case 3: res += 30; break;
    default: res += 100;
}
printf("%d", res);`,
        hint1: 'x ist 2, also springt switch direkt zu case 2.',
        hint2: 'Hinter case 2 steht kein break – es fällt in case 3 durch!',
        solutionSteps: [
          'Sprung zu case 2: res = 0 + 20 = 20.',
          'Kein break → Fall-through in case 3: res = 20 + 30 = 50.',
          'break beendet den switch (default wird nicht ausgeführt).',
          'Ausgabe: "50".',
        ],
        answer: '50',
      },
      {
        id: 'gp1-sw-ex-2',
        type: 'code_tracing',
        prompt: 'Welche Zahlenwerte haben die enum-Konstanten A, B, C und D?',
        codeSnippet: `enum Status { A, B = 5, C, D = 2 };
printf("%d %d %d %d", A, B, C, D);`,
        hint1: 'Ohne Zuweisung startet das erste Element bei 0.',
        hint2: 'Jedes nachfolgende Element ohne Zuweisung ist Vorgänger + 1.',
        solutionSteps: [
          'A hat keinen expliziten Wert → 0.',
          'B = 5.',
          'C folgt auf B → 5 + 1 = 6.',
          'D = 2 (Doppelte oder kleinere Werte sind in C-enums erlaubt).',
          'Ausgabe: "0 5 6 2".',
        ],
        answer: '0 5 6 2',
      },
      {
        id: 'gp1-sw-ex-3',
        type: 'theory',
        prompt: 'Warum kompiliert switch (x) nicht, wenn x vom Typ double oder char* (String) ist?',
        hint1: 'Welchen Datentyp erwartet die C-Spezifikation für switch-Ausdrücke und case-Labels?',
        hint2: 'Denke an Sprungtabellen und exakte Gleichheitsvergleiche.',
        solutionSteps: [
          'C erlaubt im switch-Kopf ausschließlich ganzzahlige Typen (int, char, short, long, enum, bool).',
          'Gleitkommazahlen (double) sind ungenau für exakte Vergleiche; Strings (char*) sind nur Pointer-Adressen und keine primitiven Werte.',
          'Lösung: if / else if (bei Strings mit strcmp) verwenden.',
        ],
        answer: 'switch erlaubt in C nur ganzzahlige Typen (int, char, enum); für double/Strings muss if/else if genutzt werden.',
      },
    ],
    flashcards: [
      {
        id: 'fc-gp1-sw-1',
        topicId: 'gp1-switch-enum-typedef',
        module: 'gp1',
        front: 'Was passiert in einem switch-Statement, wenn am Ende eines case-Blocks kein break steht?',
        back: 'Fall-through: Die Ausführung läuft ohne erneute Prüfung direkt in den nächsten case-Block hinein.',
      },
      {
        id: 'fc-gp1-sw-2',
        topicId: 'gp1-switch-enum-typedef',
        module: 'gp1',
        front: 'Welchen Header braucht man in C99/C11 für bool, true und false?',
        back: '#include <stdbool.h>',
      },
      {
        id: 'fc-gp1-sw-3',
        topicId: 'gp1-switch-enum-typedef',
        module: 'gp1',
        front: 'Welchen Standardwert hat das erste Element eines enum und wie werden die folgenden nummeriert?',
        back: 'Start bei 0, jedes weitere Element ohne explizite Zuweisung erhält Vorgänger + 1.',
      },
    ],
  },
  {
    id: 'gp1-separate-compilation',
    module: 'gp1',
    chapter: 3,
    prerequisite: "Baut auf Kap. 1–2 (Build-Pipeline & Typen) auf (gdp1-4)",
    learningGoal:
      'Nach dieser Einheit kannst du C-Programme sauber auf Header- (.h) und Implementierungsdateien (.c) aufteilen, Include-Guards schreiben, static/extern richtig nutzen und Compiler- von Linker-Fehlern unterscheiden.',
    estimatedMinutes: 45,
    title: 'Getrennte Übersetzung, Header, Include-Guards & Linkage',
    subtitle: '.h vs. .c, #ifndef-Guards, static, extern & Linker-Fehler (gdp1-4)',
    definition:
      'Bei getrennter Übersetzung wird jede .c-Datei (Übersetzungseinheit) einzeln zu einer Objektdatei (.o) kompiliert und erst am Ende vom Linker zusammengebunden. Header-Dateien (.h) enthalten nur Deklarationen (Funktionsprototypen, Struct-Typen, extern-Deklarationen), während .c-Dateien die Definitionen (Funktionsrümpfe, globale Variablen) enthalten. Include-Guards (#ifndef/#define/#endif) verhindern Mehrfacheinbindung.',
    intuition:
      'Die .h-Datei ist die Speisekarte (was es gibt und wie man es bestellt), die .c-Datei ist die Küche (wie es zubereitet wird). static auf Dateiebene macht eine Funktion/Variable "privat" für diese eine Küche; extern sagt "die globale Variable steht in einer anderen .c-Datei".',
    codeExample: `// math_utils.h
#ifndef MATH_UTILS_H
#define MATH_UTILS_H

extern int call_count; // Deklaration (kein Speicher angelegt!)
int square(int x);     // Funktionsprototyp

#endif // MATH_UTILS_H

// math_utils.c
#include "math_utils.h"

int call_count = 0;         // Definition (Speicher angelegt)
static int helper(int x) {  // Nur in math_utils.c sichtbar (internal linkage)
    return x * x;
}
int square(int x) {
    call_count++;
    return helper(x);
}`,
    pitfalls: [
      'Funktionsdefinitionen oder globale Variablendefinitionen direkt in eine .h-Datei schreiben → "multiple definition" Linker-Fehler, sobald 2 .c-Dateien den Header einbinden!',
      'Include-Guards vergessen → Compiler-Fehler wegen doppelter Struct-/Typdefinitionen.',
      'Funktion im Header deklariert, aber zugehörige .c-Datei beim Linken vergessen → "undefined reference to ..." Linker-Fehler.',
      'static innerhalb einer Funktion vs. auf Dateiebene verwechseln: In einer Funktion behält eine static-Variable ihren Wert über Aufrufe hinweg; auf Dateiebene beschränkt static die Sichtbarkeit auf diese .c-Datei.',
    ],
    checklist: [
      'Unterschied zwischen Deklaration (.h) und Definition (.c) erklären',
      'Include-Guard mit #ifndef / #define / #endif fehlerfrei schreiben',
      'Die zwei Bedeutungen von static (lokal vs. Dateiebene) und extern unterscheiden',
      'Compiler-Fehler (Syntax/Typ) von Linker-Fehler (undefined reference / multiple definition) trennen',
    ],
    exercises: [
      {
        id: 'gp1-sep-ex-1',
        type: 'theory',
        prompt: 'Du kompilierst main.c und util.c. Der Build bricht ab mit: "undefined reference to `calc`". Ist das ein Compiler- oder Linker-Fehler und was sind zwei typische Ursachen?',
        hint1: 'Der Compiler hat den Aufruf von calc() in main.c akzeptiert (der Prototyp war also bekannt).',
        hint2: 'Wer sucht am Ende den tatsächlichen Maschinencode zu einem Funktionsnamen?',
        solutionSteps: [
          'Es ist ein Linker-Fehler (Phase 4).',
          'Ursache 1: util.c (oder util.o) wurde beim Linken nicht mit angegeben (z. B. gcc main.c statt gcc main.c util.c).',
          'Ursache 2: calc wurde im Header deklariert, aber in util.c gar nicht (oder mit Schreibfehler / als static) definiert.',
        ],
        answer: 'Linker-Fehler: fehlende .c/.o-Datei beim Linken oder fehlende/static Definition von calc.',
      },
      {
        id: 'gp1-sep-ex-2',
        type: 'code_tracing',
        prompt: 'Was gibt dieses Programm aus? Achte auf die lokale static-Variable!',
        codeSnippet: `int nextId(void) {
    static int id = 10;
    id += 5;
    return id;
}
int main(void) {
    printf("%d %d %d", nextId(), nextId(), nextId());
}`,
        hint1: 'Eine lokale static-Variable wird nur einmalig beim Programmstart initialisiert.',
        hint2: 'Sie liegt nicht auf dem Stack, sondern im statischen Datensegment und behält ihren Wert.',
        solutionSteps: [
          '1. Aufruf: id startet bei 10, wird 15, gibt 15 zurück.',
          '2. Aufruf: id ist noch 15, wird 20, gibt 20 zurück.',
          '3. Aufruf: id ist noch 20, wird 25, gibt 25 zurück.',
          'Ausgabe: "15 20 25" (Hinweis: Auswertungsreihenfolge von Funktionsargumenten in printf ist in C eigentlich unspezifiziert – in Klausuren bei sequentiellen Aufrufen gilt 15, 20, 25).',
        ],
        answer: '15 20 25',
      },
      {
        id: 'gp1-sep-ex-3',
        type: 'code_fill',
        prompt: 'Ergänze den fehlenden Include-Guard für die Header-Datei sensor.h:',
        codeSnippet: `______ SENSOR_H
______ SENSOR_H

double read_sensor(void);

______`,
        hint1: 'Prüfe zuerst, ob das Makro noch nicht definiert ist (#ifndef).',
        hint2: 'Definiere es dann (#define) und schließe am Ende mit #endif.',
        solutionSteps: [
          'Zeile 1: #ifndef SENSOR_H',
          'Zeile 2: #define SENSOR_H',
          'Letzte Zeile: #endif',
        ],
        answer: '#ifndef / #define / #endif',
      },
    ],
    flashcards: [
      {
        id: 'fc-gp1-sep-1',
        topicId: 'gp1-separate-compilation',
        module: 'gp1',
        front: 'Wozu dienen Include-Guards (#ifndef ... #define ... #endif) in Header-Dateien?',
        back: 'Sie verhindern, dass derselbe Header innerhalb einer Übersetzungseinheit mehrfach eingebunden wird (was zu Redefinitions-Fehlern führt).',
      },
      {
        id: 'fc-gp1-sep-2',
        topicId: 'gp1-separate-compilation',
        module: 'gp1',
        front: 'Was sind die zwei unterschiedlichen Bedeutungen des Schlüsselworts static in C?',
        back: '1. Auf Dateiebene (global): Internal Linkage – Variable/Funktion ist nur in dieser .c-Datei sichtbar. 2. In einer Funktion (lokal): Lebensdauer = gesamtes Programm, Wert bleibt zwischen Aufrufen erhalten.',
      },
      {
        id: 'fc-gp1-sep-3',
        topicId: 'gp1-separate-compilation',
        module: 'gp1',
        front: 'Was bewirkt extern int count; in einer Header-Datei?',
        back: 'Es deklariert eine globale Variable ohne Speicher anzulegen und teilt dem Compiler mit, dass sie in einer anderen .c-Datei definiert ist.',
      },
    ],
  },
  {
    id: 'gp1-functions-recursion',
    module: 'gp1',
    chapter: 4,
    prerequisite: "Baut auf Kap. 1–3 (Modularisierung & Stack) auf (gdp1-5)",
    learningGoal:
      'Nach dieser Einheit kannst du Funktionen modular aufbauen, Call-by-Value von Call-by-Reference (über Pointer) unterscheiden und rekursive Aufruf-Stacks exakt tracen.',
    estimatedMinutes: 50,
    title: 'Funktionen, Call-by-Value, Stackframes & Rekursion',
    subtitle: 'Speichermodell, Pointer-Parameter & rekursive Zerlegung (gdp1-5)',
    definition:
      'In C werden Argumente immer per Call-by-Value übergeben: Die aufgerufene Funktion erhält eine Kopie des Werts in ihrem eigenen Stackframe. Um Originalvariablen des Aufrufers zu verändern, übergibt man deren Speicheradresse (Pointer). Bei Rekursion ruft eine Funktion sich selbst auf, bis ein Basisfall die Kette beendet.',
    intuition:
      'Jeder Funktionsaufruf legt einen neuen Zettel (Stackframe) auf den Stapel. Wenn eine Funktion sich selbst aufruft (Rekursion), stapeln sich die Zettel, bis der Basisfall erreicht ist – dann werden sie von oben nach unten (LIFO) wieder abgebaut.',
    codeExample: `void swap(int *a, int *b) {
    int tmp = *a;
    *a = *b;
    *b = tmp;
}

int ggt(int a, int b) {
    if (b == 0) return a;        // Basisfall
    return ggt(b, a % b);        // Euklidischer Algorithmus
}`,
    pitfalls: [
      'Basisfall bei Rekursion vergessen → Endlosrekursion → Stack Overflow!',
      'Pointer auf eine lokale Variable zurückgeben (Dangling Pointer, da der Stackframe nach return verfällt).',
      'In swap(int a, int b) ohne Pointer werden nur die lokalen Kopien getauscht – die Originale in main bleiben unverändert.',
    ],
    checklist: [
      'Call-by-Value vs. Pointer-Übergabe im Speicherbild zeichnen',
      'Rekursive Funktionen mit Basisfall und Rekursionsschritt entwerfen',
      'Stackframes beim Rekursions-Tracing (auch mit Ausgaben vor/nach dem rekursiven Aufruf!) auswerten',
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
      {
        id: 'gp1-ex-3b',
        type: 'code_tracing',
        prompt: 'Klausurklassiker! Was gibt printRec(3) aus?',
        codeSnippet: `void printRec(int n) {
    if (n <= 0) return;
    printf("%d ", n);
    printRec(n - 1);
    printf("%d ", n);
}`,
        hint1: 'Das erste printf läuft beim Abstieg (Stack-Aufbau), das zweite beim Aufstieg (Stack-Abbau).',
        hint2: 'Zeichne den Aufrufbaum: 3 → 2 → 1 → 0 (return) → zurück zu 1 → 2 → 3.',
        solutionSteps: [
          'printRec(3) gibt "3 " aus und ruft printRec(2) auf.',
          'printRec(2) gibt "2 " aus und ruft printRec(1) auf.',
          'printRec(1) gibt "1 " aus und ruft printRec(0) auf (return).',
          'Rückkehr zu printRec(1): gibt "1 " aus.',
          'Rückkehr zu printRec(2): gibt "2 " aus.',
          'Rückkehr zu printRec(3): gibt "3 " aus.',
          'Gesamtausgabe: "3 2 1 1 2 3".',
        ],
        answer: '3 2 1 1 2 3',
      },
      {
        id: 'gp1-ex-3c',
        type: 'code_tracing',
        prompt: 'Was gibt main() aus? Achte auf Call-by-Value vs. Pointer!',
        codeSnippet: `void modify(int a, int *b) {
    a = a + 10;
    *b = *b + a;
}
int main(void) {
    int x = 3, y = 4;
    modify(x, &y);
    printf("%d %d", x, y);
}`,
        hint1: 'x wird als Kopie (Call-by-Value) übergeben, y als Adresse.',
        hint2: 'In modify wird zuerst a lokal auf 13 erhöht, dann wird *b (also y) um 13 erhöht.',
        solutionSteps: [
          'a startet als Kopie von x = 3 → a wird 13 (x in main bleibt 3!).',
          '*b greift direkt auf y (4) zu → y = 4 + 13 = 17.',
          'Ausgabe: "3 17".',
        ],
        answer: '3 17',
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
      {
        id: 'fc-gp1-3b',
        topicId: 'gp1-functions-recursion',
        module: 'gp1',
        front: 'Warum darf eine Funktion keinen Pointer auf eine lokale Variable zurückgeben?',
        back: 'Weil der Stackframe der Funktion beim return abgebaut wird – der Pointer zeigt danach auf ungültigen Speicher (Dangling Pointer / Undefined Behavior).',
      },
    ],
  },
  {
    id: 'gp1-arrays-strings-structs',
    module: 'gp1',
    chapter: 5,
    prerequisite: "Baut auf Kap. 2–4 (typedef, Funktionen & Speicher) auf (gdp1-6)",
    learningGoal:
      'Nach dieser Einheit kannst du 1D/2D-Arrays, nullterminierte C-Strings, verschachtelte Structs (inkl. Speicherlayout/Padding) und deren Übergabe an Funktionen sicher beherrschen.',
    estimatedMinutes: 55,
    title: 'Arrays (1D/2D), C-Strings & Structs',
    subtitle: 'Array-Decay, Nullterminator \\0, strcmp, Pfeiloperator -> & Struct-Padding (gdp1-6)',
    definition:
      'Arrays liegen zusammenhängend im Speicher (Index 0 bis N-1) und zerfallen bei Funktionsübergabe zu einem Pointer auf das erste Element (Array-Decay). Strings sind char-Arrays mit abschließendem Nullbyte "\\0". Structs bündeln heterogene Daten; der Compiler kann zwischen Feldern Füllbytes (Padding) für Alignment einfügen, sodass sizeof(struct) größer als die Summe der Einzelfelder sein kann.',
    intuition:
      'Ohne "\\0" weiß printf("%s", s) nicht, wo das Wort aufhört, und liest im Speicher weiter. Und arr == brr vergleicht bei Strings nur Speicheradressen, niemals den Text! Bei Structs gilt: Übergabe per Wert kopiert das ganze Struct; Übergabe per Pointer (const Studi *s) ist schnell und erlaubt Änderungen über s->feld.',
    codeExample: `#include <stdio.h>
#include <string.h>

typedef struct {
    char name[32];
    int punkte;
} Studi;

void bonus(Studi *s, int add) {
    s->punkte += add; // entspricht (*s).punkte += add;
}

int sumMatrix(int rows, int cols, int m[][3]) {
    int sum = 0;
    for (int r = 0; r < rows; r++)
        for (int c = 0; c < cols; c++)
            sum += m[r][c];
    return sum;
}`,
    pitfalls: [
      'Strings mit == vergleichen statt strcmp(a, b) == 0.',
      'Platz für das Nullbyte \\0 vergessen (für 5 Zeichen braucht man char s[6]).',
      'sizeof(arr) innerhalb einer Funktion liefert nur die Pointer-Größe (z. B. 8 Bytes), NICHT die Array-Länge (Array-Decay)!',
      'Out-of-Bounds-Zugriff auf arr[N] (C prüft keine Array-Grenzen!).',
    ],
    checklist: [
      '1D/2D-Arrays an Funktionen übergeben (Länge als extra Parameter, Spaltenzahl bei 2D angeben)',
      'strlen, strcpy, strncpy, strcmp sicher anwenden',
      'typedef struct (auch verschachtelt) definieren und mit . sowie -> darauf zugreifen',
      'Grundprinzip von Struct-Alignment / Padding bei sizeof(struct) verstehen',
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
      {
        id: 'gp1-ex-4b',
        type: 'code_tracing',
        prompt: 'Was gibt dieses Programm aus? Achte auf Array-Decay!',
        codeSnippet: `void test(int a[]) {
    a[1] = 99;
}
int main(void) {
    int arr[3] = {10, 20, 30};
    test(arr);
    printf("%d %d", arr[0], arr[1]);
}`,
        hint1: 'Arrays werden in C nicht kopiert, sondern als Zeiger auf das erste Element übergeben.',
        hint2: 'Änderungen an a[1] verändern direkt arr[1] in main.',
        solutionSteps: [
          'test(arr) übergibt die Adresse von arr[0].',
          'a[1] = 99 überschreibt arr[1] direkt im Speicher.',
          'Ausgabe: "10 99".',
        ],
        answer: '10 99',
      },
      {
        id: 'gp1-ex-4c',
        type: 'theory',
        prompt: 'Ein Struct hat die Felder: char a; (1 Byte), int b; (4 Bytes), char c; (1 Byte). Warum ist sizeof(struct) auf einem 64-Bit-System typischerweise 12 Bytes statt 6 Bytes?',
        hint1: 'CPUs lesen 4-Byte-int am liebsten an Adressen, die durch 4 teilbar sind (Alignment).',
        hint2: 'Auch die Gesamtgröße des Structs wird auf ein Vielfaches des größten Alignments (4) aufgerundet.',
        solutionSteps: [
          'Offset 0: char a (1 Byte), gefolgt von 3 Padding-Bytes, damit int b an Offset 4 beginnt.',
          'Offset 4..7: int b (4 Bytes).',
          'Offset 8: char c (1 Byte), gefolgt von 3 Trailing-Padding-Bytes, damit Arrays aus diesem Struct ausgerichtet bleiben.',
          'Gesamtgröße: 1 + 3 + 4 + 1 + 3 = 12 Bytes.',
        ],
        answer: '12 Bytes wegen Alignment-Padding (3 Bytes nach a, 3 Bytes nach c).',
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
      {
        id: 'fc-gp1-4b',
        topicId: 'gp1-arrays-strings-structs',
        module: 'gp1',
        front: 'Was bedeutet Array-Decay bei der Übergabe eines Arrays an eine Funktion?',
        back: 'Der Array-Name zerfällt zu einem Zeiger auf das erste Element (&arr[0]). Deshalb geht die Längeninformation verloren und muss als separater Parameter übergeben werden.',
      },
      {
        id: 'fc-gp1-4c',
        topicId: 'gp1-arrays-strings-structs',
        module: 'gp1',
        front: 'Wofür ist der Pfeiloperator p->feld eine Kurzschreibweise?',
        back: 'Für (*p).feld (Dereferenzierung eines Struct-Pointers und anschließender Feldzugriff).',
      },
    ],
  },
  {
    id: 'gp1-pointers-memory',
    module: 'gp1',
    chapter: 6,
    prerequisite: "Baut auf Kap. 4–5 (Call-by-Value, Arrays & Structs) auf (gdp1-7 Teil 1)",
    learningGoal:
      'Nach dieser Einheit beherrschst du Zeiger, Adressoperator &, Dereferenzierung *, Pointer-Arithmetik, Zeiger-auf-Zeiger (**) sowie die Speicherbereiche (Stack, Heap, Data, Text) sicher auf Klausurniveau.',
    estimatedMinutes: 65,
    title: 'Pointer, Speicherobjekte & Pointer-Arithmetik',
    subtitle: '&, *, Pointer-Arithmetik, const-Pointer & Speicherlayout (gdp1-7 Teil 1)',
    definition:
      'Ein Pointer (Zeiger) ist eine Variable, die die Speicheradresse eines anderen Objekts speichert. Mit &x erhält man die Adresse von x, mit *p greift man auf den Wert an der Adresse p zu. Bei Pointer-Arithmetik springt p + k automatisch um k * sizeof(*p) Bytes weiter. Der Ausdruck a[i] ist in C exakt definiert als *(a + i).',
    intuition:
      'Ein Pointer ist wie ein Zettel mit einer Hausnummer. int *p = &x schreibt die Hausnummer von x auf den Zettel. *p = 42 geht zu diesem Haus und legt 42 hinein. p + 1 geht zum nächsten Haus desselben Typs (bei int also +4 Bytes, bei double +8 Bytes).',
    codeExample: `#include <stdio.h>

int main(void) {
    int arr[] = {10, 20, 30, 40};
    int *p = arr;          // zeigt auf arr[0] (10)
    int *q = &arr[3];      // zeigt auf arr[3] (40)

    p += 2;                // zeigt jetzt auf arr[2] (30)
    printf("*p = %d, diff = %td\\n", *p, q - p); // 30, 1
    return 0;
}`,
    pitfalls: [
      'Uninitialisierte Zeiger (Wild Pointer) dereferenzieren → Absturz (Segmentation Fault) oder Undefined Behavior.',
      'NULL-Pointer dereferenzieren → Segmentation Fault.',
      'Pointer-Arithmetik in Bytes rechnen statt in Elementen: p + 1 erhöht die Adresse um sizeof(*p) Bytes, nicht um 1 Byte!',
      'const int *p (Wert konstant, Pointer änderbar) vs. int * const p (Pointer konstant, Wert änderbar) verwechseln.',
    ],
    checklist: [
      'Speicherbilder mit Variablen, Adressen und Pfeilen sauber aufzeichnen',
      'Pointer-Arithmetik (p + k, p++, q - p) und Äquivalenz a[i] == *(a + i) sicher anwenden',
      'Unterschied zwischen const int *p und int * const p erklären',
      'Die 4 Speicherbereiche (Text/Code, Data/BSS, Stack, Heap) unterscheiden',
    ],
    exercises: [
      {
        id: 'gp1-ptr-ex-1',
        type: 'code_tracing',
        prompt: 'Klausur-Tracing: Was gibt dieses Pointer-Programm aus?',
        codeSnippet: `int a[] = {5, 10, 15, 20, 25};
int *p = a + 1;
*p = *(p + 2) + 1;
p++;
printf("%d %d %d", a[1], *p, *(p - 1));`,
        hint1: 'p startet bei &a[1] (Wert 10). p + 2 zeigt auf a[3] (Wert 20).',
        hint2: 'Danach wird p++ ausgeführt, sodass p auf a[2] zeigt.',
        solutionSteps: [
          'p = a + 1 → p zeigt auf a[1].',
          '*(p + 2) ist a[3] = 20. Also wird *p (= a[1]) auf 20 + 1 = 21 gesetzt.',
          'p++ → p zeigt jetzt auf a[2] (Wert 15).',
          'a[1] = 21, *p = a[2] = 15, *(p - 1) = a[1] = 21.',
          'Ausgabe: "21 15 21".',
        ],
        answer: '21 15 21',
      },
      {
        id: 'gp1-ptr-ex-2',
        type: 'code_tracing',
        prompt: 'Was gibt dieser Code mit Doppelzeiger (int **) aus?',
        codeSnippet: `int x = 4, y = 9;
int *p = &x;
int **pp = &p;
**pp = 7;
*pp = &y;
*p = 12;
printf("%d %d", x, y);`,
        hint1: '**pp greift auf x zu. *pp greift auf den Zeiger p selbst zu!',
        hint2: 'Durch *pp = &y zeigt p anschließend auf y statt auf x.',
        solutionSteps: [
          '**pp = 7 setzt x = 7.',
          '*pp = &y ändert p, sodass p nun auf y zeigt.',
          '*p = 12 setzt y = 12.',
          'Ausgabe: "7 12".',
        ],
        answer: '7 12',
      },
      {
        id: 'gp1-ptr-ex-3',
        type: 'calculation',
        prompt: 'Ein double-Array d (sizeof(double) == 8) beginnt an Speicheradresse 0x1000. Welche Adresse hat &d[3] in Hexadezimal?',
        hint1: 'Formel: Basisadresse + Index * sizeof(Element).',
        hint2: '3 * 8 = 24 dezimal. Was ist 24 in Hexadezimal?',
        solutionSteps: [
          'Offset = 3 * 8 Bytes = 24 Bytes.',
          '24 dezimal = 1 * 16 + 8 = 0x18.',
          '0x1000 + 0x18 = 0x1018.',
        ],
        answer: '0x1018',
      },
    ],
    flashcards: [
      {
        id: 'fc-gp1-ptr-1',
        topicId: 'gp1-pointers-memory',
        module: 'gp1',
        front: 'Wie ist der Array-Zugriff a[i] in C über Pointer-Arithmetik definiert?',
        back: 'a[i] ist exakt äquivalent zu *(a + i).',
      },
      {
        id: 'fc-gp1-ptr-2',
        topicId: 'gp1-pointers-memory',
        module: 'gp1',
        front: 'Was ist der Unterschied zwischen const int *p und int * const p?',
        back: 'const int *p: Der Wert *p ist unveränderlich, der Pointer p darf umgebogen werden. int * const p: Der Pointer p ist konstant, der Wert *p darf geändert werden.',
      },
      {
        id: 'fc-gp1-ptr-3',
        topicId: 'gp1-pointers-memory',
        module: 'gp1',
        front: 'Was ist ein Wild Pointer vs. ein Dangling Pointer?',
        back: 'Wild Pointer: uninitialisierter Pointer (zufällige Adresse). Dangling Pointer: Pointer auf Speicher, der bereits freigegeben wurde (free oder verlassener Stackframe).',
      },
    ],
  },
  {
    id: 'gp1-pointers-malloc-lists',
    module: 'gp1',
    chapter: 7,
    prerequisite: "Baut auf Kap. 6 (Pointer & Speicherobjekte) auf (gdp1-7 Teil 2)",
    learningGoal:
      'Nach dieser Einheit kannst du dynamischen Heap-Speicher (malloc, calloc, realloc, free) ohne Memory-Leaks verwalten, verkettete Listen implementieren und typische Altklausur-Fehlersuchen lösen.',
    estimatedMinutes: 65,
    title: 'Heap-Speicher (malloc/free), Verkettete Listen & Altklausur-Drill',
    subtitle: 'malloc/calloc/realloc, Memory-Leaks, Node-Verkettung & Fehlersuche (gdp1-7 Teil 2)',
    definition:
      'Dynamischer Speicher wird zur Laufzeit mit malloc (uninitialisiert), calloc (mit 0 initialisiert) oder realloc (Größenänderung) auf dem Heap angefordert, zwingend auf NULL geprüft und mit free wieder freigegeben. Verkettete Listen bestehen aus dynamischen Knoten (struct Node) mit Nutzdaten und einem next-Pointer.',
    intuition:
      'Der Heap ist wie ein Mietlager: Du bekommst einen Schlüssel (Pointer) von malloc. Wenn du gehst, musst du mit free kündigen (sonst Memory Leak), darfst danach aber nicht mehr hinein (Use-After-Free) und nicht zweimal kündigen (Double Free).',
    codeExample: `#include <stdlib.h>

typedef struct Node {
    int val;
    struct Node *next;
} Node;

Node* push_front(Node *head, int v) {
    Node *n = malloc(sizeof(Node));
    if (n == NULL) return head;
    n->val = v;
    n->next = head;
    return n;
}

void free_list(Node *head) {
    Node *cur = head;
    while (cur != NULL) {
        Node *tmp = cur->next;
        free(cur);
        cur = tmp;
    }
}`,
    pitfalls: [
      'Memory Leak: malloc ohne passendes free (oder Pointer überschrieben, bevor free aufgerufen wurde).',
      'Use-After-Free: Speicher nach free() weiterlesen oder dereferenzieren.',
      'Double Free: free(p) zweimal auf derselben Adresse aufrufen (Abhilfe: p = NULL; nach free(p)).',
      'Buffer Overflow: malloc(strlen(s)) statt malloc(strlen(s) + 1) für das Nullbyte \\0!',
    ],
    checklist: [
      'malloc, calloc, realloc mit NULL-Check und free sicher anwenden',
      'Einfach verkettete Liste: Einfügen (vorne/hinten), Suchen, Zählen und komplettes Freigeben',
      'Typische Speicherfehler (Memory Leak, Double Free, Buffer Overflow, Dangling Pointer) in fremdem C-Code finden',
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
      {
        id: 'gp1-ex-5b',
        type: 'theory',
        prompt: 'Altklausur-Fehlersuche: Finde ALLE 3 Speicherfehler in dieser Funktion!',
        codeSnippet: `char* duplicate(const char *src) {
    char *dst = malloc(strlen(src));
    strcpy(dst, src);
    free(dst);
    return dst;
}`,
        hint1: 'Prüfe die allozierte Größe (Nullterminator!), den NULL-Check und das return.',
        hint2: 'Was passiert, wenn dst vor dem return freigegeben wird?',
        solutionSteps: [
          'Fehler 1 (Buffer Overflow): strlen(src) + 1 nötig für das Nullbyte \\0.',
          'Fehler 2 (Fehlender NULL-Check): Wenn malloc fehlschlägt, führt strcpy(NULL, src) zum Absturz.',
          'Fehler 3 (Dangling Pointer / Use-After-Free): free(dst) gibt den Speicher frei, bevor er an den Aufrufer zurückgegeben wird.',
        ],
        answer: '1. +1 für \\0 fehlt (Buffer Overflow), 2. NULL-Check fehlt, 3. free(dst) vor return (Dangling Pointer).',
      },
      {
        id: 'gp1-ex-5c',
        type: 'code_fill',
        prompt: 'Vervollständige die Funktion, die die Summe aller Werte einer einfach verketteten Liste berechnet:',
        codeSnippet: `int sum_list(const Node *head) {
    int sum = 0;
    for (const Node *cur = head; ______; ______) {
        sum += ______;
    }
    return sum;
}`,
        hint1: 'Die Schleife läuft, solange cur nicht NULL ist.',
        hint2: 'Der Schritt geht über cur = cur->next; der Wert steht in cur->val.',
        solutionSteps: [
          'Bedingung: cur != NULL',
          'Schritt: cur = cur->next',
          'Summand: cur->val',
        ],
        answer: 'cur != NULL; cur = cur->next / cur->val',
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
      {
        id: 'fc-gp1-5b',
        topicId: 'gp1-pointers-malloc-lists',
        module: 'gp1',
        front: 'Was ist der Unterschied zwischen malloc(n * sizeof(int)) und calloc(n, sizeof(int))?',
        back: 'malloc lässt den Speicher uninitialisiert (Zufallswerte); calloc initialisiert alle Bytes mit 0.',
      },
      {
        id: 'fc-gp1-5c',
        topicId: 'gp1-pointers-malloc-lists',
        module: 'gp1',
        front: 'Wie verhindert man nach free(p) versehentliches Use-After-Free oder Double Free?',
        back: 'Indem man den Zeiger direkt danach auf NULL setzt (p = NULL;). free(NULL) ist in C sicher und tut nichts.',
      },
    ],
  },
  {
    id: 'gp1-bits-fileio-args',
    module: 'gp1',
    chapter: 8,
    prerequisite: "Baut auf Kap. 5–6 (Strings, Arrays & Pointer) auf (Vertiefung)",
    learningGoal:
      'Nach dieser Einheit kannst du Bitmasken (&, |, ^, ~, <<, >>) zum Setzen, Löschen, Toggeln und Prüfen einzelner Bits einsetzen sowie Datei-I/O (FILE*, fopen/fclose) und Kommandozeilenargumente (argc/argv) sicher nutzen.',
    estimatedMinutes: 50,
    title: 'Bitoperationen, Datei-I/O & Kommandozeilenargumente',
    subtitle: 'Bitmasken, Shifts, FILE* (fopen/fgets/fprintf) & argc/argv (1,0-Vertiefung)',
    definition:
      'Bitoperatoren arbeiten direkt auf der Binärdarstellung ganzzahliger Typen: Setzen von Bit k mit x |= (1u << k), Löschen mit x &= ~(1u << k), Toggeln mit x ^= (1u << k) und Prüfen mit (x & (1u << k)) != 0. Dateien werden über FILE *fp = fopen(name, modus) geöffnet, auf NULL geprüft und mit fclose(fp) geschlossen. main(int argc, char *argv[]) erhält die Argumentanzahl argc und die Argument-Strings argv[0..argc-1].',
    intuition:
      'Bitmasken sind wie Lichtschalter in einem Sicherungskasten: 1u << k baut einen Finger, der genau auf Schalter k zeigt. ODER (|) schaltet ein, UND-NICHT (& ~) schaltet aus, XOR (^) kippt um. Bei argv ist argv[0] immer der Programmname selbst, das erste echte Argument steht in argv[1]!',
    codeExample: `#include <stdio.h>
#include <stdint.h>

uint8_t setBit(uint8_t reg, int k)   { return reg |  (uint8_t)(1u << k); }
uint8_t clearBit(uint8_t reg, int k) { return reg & ~(uint8_t)(1u << k); }
uint8_t toggleBit(uint8_t reg, int k){ return reg ^  (uint8_t)(1u << k); }

int main(int argc, char *argv[]) {
    if (argc < 2) return 1;
    FILE *fp = fopen(argv[1], "r");
    if (!fp) return 1;
    char line[128];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("%s", line);
    }
    fclose(fp);
    return 0;
}`,
    pitfalls: [
      'Bitweise Operatoren auf signed int mit Linksshift in das Vorzeichenbit vermeiden → besser unsigned (1u << k) verwenden!',
      'fopen-Rückgabewert nicht auf NULL prüfen oder fclose(fp) vergessen.',
      'argv[1] direkt lesen ohne vorher if (argc >= 2) zu prüfen → Segmentation Fault!',
    ],
    checklist: [
      'Alle 4 Bit-Idiome (Set, Clear, Toggle, Test) auswendig hinschreiben',
      'Dateien zeilenweise mit fopen, NULL-Check, fgets und fclose verarbeiten',
      'Kommandozeilenargumente über argc und argv[1..argc-1] sicher auswerten',
    ],
    exercises: [
      {
        id: 'gp1-bit-ex-1',
        type: 'calculation',
        prompt: 'Gegeben ist uint8_t x = 0b00101100 (44). Welchen Binär- und Dezimalwert hat x nach: x = (x | (1u << 1)) & ~(1u << 3)?',
        hint1: 'Bit 0 ist ganz rechts! (1u << 1) = 0b00000010, (1u << 3) = 0b00001000.',
        hint2: 'Setze zuerst Bit 1 auf 1, lösche dann Bit 3 auf 0.',
        solutionSteps: [
          'Start: 0010 1100 (Bits 5, 3, 2 sind 1).',
          'x | (1u << 1) setzt Bit 1 → 0010 1110.',
          '& ~(1u << 3) löscht Bit 3 → 0010 0110.',
          'Dezimal: 32 + 4 + 2 = 38.',
        ],
        answer: '00100110₂ (38)',
      },
      {
        id: 'gp1-bit-ex-2',
        type: 'code_tracing',
        prompt: 'Das Programm ./app input.txt 42 wird aufgerufen. Welchen Wert haben argc, argv[0] und argv[2]?',
        hint1: 'argv[0] ist immer der Programmaufruf selbst.',
        hint2: 'Alle Elemente in argv sind C-Strings (char*), auch "42"!',
        solutionSteps: [
          'argc = 3 (3 Einträge: "./app", "input.txt", "42").',
          'argv[0] = "./app".',
          'argv[2] = "42" (als String, nicht als int!).',
        ],
        answer: 'argc = 3, argv[0] = "./app", argv[2] = "42"',
      },
    ],
    flashcards: [
      {
        id: 'fc-gp1-bit-1',
        topicId: 'gp1-bits-fileio-args',
        module: 'gp1',
        front: 'Wie löscht man gezielt Bit k in einer Ganzzahl x (ohne andere Bits zu verändern)?',
        back: 'x &= ~(1u << k);',
      },
      {
        id: 'fc-gp1-bit-2',
        topicId: 'gp1-bits-fileio-args',
        module: 'gp1',
        front: 'Was steht in argv[0] bei int main(int argc, char *argv[])?',
        back: 'Immer der Name/Pfad des aufgerufenen Programms selbst; das erste echte Argument steht in argv[1].',
      },
    ],
  },
];
