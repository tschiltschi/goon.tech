'use strict';

module.exports = {
  id: 'cpp',
  title: 'C++',
  icon: '⚙️',
  color: '#0ea5e9',
  description: 'Schnell und hardwarenah: für Spiele, Engines und Systemsoftware.',
  units: [
    {
      title: 'Grundlagen',
      description: 'Programmaufbau, Ausgabe und Variablen',
      lessons: [
        {
          title: 'Hallo, C++!',
          intro: {
            text: 'Ein C++-Programm startet in main(). Mit std::cout und dem Operator << gibst du Text aus, std::endl beendet die Zeile.',
            code: '#include <iostream>\n\nint main() {\n  std::cout << "Hallo, C++!" << std::endl;\n  return 0;\n}',
          },
          exercises: [
            { type: 'choice', prompt: 'Wo beginnt die Ausführung eines C++-Programms?', options: ['in der ersten Zeile', 'in main()', 'in start()', 'im #include'], answer: 1, explain: 'Jedes Programm startet in der Funktion main().' },
            { type: 'input', prompt: 'Ergänze das Objekt für die Ausgabe.', code: 'std::___ << "Hi";', answer: ['cout'], explain: 'std::cout ist der Ausgabestrom.' },
            { type: 'choice', prompt: 'Welche Header-Datei brauchst du für std::cout?', options: ['<stdio>', '<iostream>', '<string>', '<output>'], answer: 1, explain: '#include <iostream> stellt cin und cout bereit.' },
            { type: 'input', prompt: 'Ergänze den Ausgabe-Operator.', code: 'std::cout ___ "Code";', answer: ['<<'], explain: '<< schiebt Daten in den Ausgabestrom.' },
            { type: 'order', prompt: 'Baue die Ausgabe von "Hi".', tokens: ['std::cout', '<<', '"Hi"', ';'], distractors: ['>>'], explain: 'std::cout << "Hi";' },
          ],
        },
        {
          title: 'Variablen & Typen',
          intro: {
            text: 'C++ ist statisch typisiert. Wichtige Typen: int, double, bool, char und std::string. Mit auto bestimmt der Compiler den Typ selbst.',
            code: 'int alter = 21;\ndouble preis = 4.99;\nbool aktiv = true;\nchar note = \'A\';\nauto zahl = 42; // int',
          },
          exercises: [
            { type: 'choice', prompt: 'Welcher Typ speichert eine Kommazahl?', options: ['int', 'double', 'char', 'bool'], answer: 1, explain: 'double speichert Gleitkommazahlen.' },
            { type: 'input', prompt: 'Ergänze den Typ für eine ganze Zahl.', code: '___ punkte = 100;', answer: ['int', 'auto'], explain: 'int (oder auto) für ganze Zahlen.' },
            { type: 'choice', prompt: 'Was gibt dieser Code aus?', code: 'int a = 9;\nint b = 2;\nstd::cout << a / b;', options: ['4.5', '4', '5', 'Fehler'], answer: 1, explain: 'Ganzzahl-Division schneidet die Nachkommastellen ab.' },
            { type: 'choice', prompt: 'Wie schreibt man ein einzelnes Zeichen (char)?', options: ['"A"', "'A'", '`A`', 'A'], answer: 1, explain: 'char-Literale stehen in einfachen Anführungszeichen.' },
            { type: 'input', prompt: 'Lass den Compiler den Typ bestimmen.', code: '___ x = 3.5;', answer: ['auto'], explain: 'auto leitet den Typ aus dem Wert ab (hier double).' },
          ],
        },
        {
          title: 'Eingabe & Strings',
          intro: {
            text: 'std::cin liest Eingaben mit dem Operator >>. Für Text nutzt du std::string aus <string>. Mit + verbindest du Strings.',
            code: '#include <string>\n\nstd::string name;\nstd::cin >> name;\nstd::cout << "Hallo " + name << std::endl;\nstd::cout << name.length();',
          },
          exercises: [
            { type: 'input', prompt: 'Ergänze das Objekt für die Eingabe.', code: 'int zahl;\nstd::___ >> zahl;', answer: ['cin'], explain: 'std::cin ist der Eingabestrom.' },
            { type: 'choice', prompt: 'Welcher Operator liest aus std::cin?', options: ['<<', '>>', '=', '->'], answer: 1, explain: '>> holt Daten aus dem Eingabestrom.' },
            { type: 'choice', prompt: 'Was ergibt std::string("Code") + "Tag"?', options: ['"Code Tag"', '"CodeTag"', 'Fehler', '7'], answer: 1, explain: '+ hängt Strings ohne Leerzeichen aneinander.' },
            { type: 'input', prompt: 'Ermittle die Länge des Strings.', code: 'auto n = wort.___();', answer: ['length', 'size'], explain: 'length() oder size() liefert die Anzahl der Zeichen.' },
          ],
        },
      ],
    },
    {
      title: 'Kontrollfluss',
      description: 'Bedingungen, Schleifen und Container',
      lessons: [
        {
          title: 'if und switch',
          intro: {
            text: 'if prüft eine Bedingung in runden Klammern. switch wählt anhand eines Werts aus mehreren case-Fällen. break verhindert das Durchrutschen in den nächsten Fall.',
            code: 'int note = 2;\nif (note <= 2) {\n  std::cout << "gut";\n} else {\n  std::cout << "geht so";\n}\nswitch (note) {\n  case 1: std::cout << "sehr gut"; break;\n  default: std::cout << "ok";\n}',
          },
          exercises: [
            { type: 'choice', prompt: 'Was gibt das if-Beispiel mit note = 2 aus?', options: ['gut', 'geht so', 'sehr gut', 'nichts'], answer: 0, explain: '2 <= 2 ist true.' },
            { type: 'input', prompt: 'Ergänze das Schlüsselwort, das einen case beendet.', code: 'case 1:\n  std::cout << "eins";\n  ___;', answer: ['break'], explain: 'Ohne break läuft das Programm in den nächsten case weiter.' },
            { type: 'choice', prompt: 'Welcher Operator bedeutet "oder"?', options: ['or', '||', '&&', '|>'], answer: 1, explain: '|| ist das logische Oder.' },
            { type: 'order', prompt: 'Baue den Kopf: wenn x ungleich 0', tokens: ['if', '(', 'x', '!=', '0', ')', '{'], distractors: ['<>'], explain: 'if (x != 0) {' },
          ],
        },
        {
          title: 'Schleifen',
          intro: {
            text: 'for eignet sich für Zählschleifen, while für Wiederholungen mit Bedingung. Mit der range-based for-Schleife läufst du über alle Elemente.',
            code: 'for (int i = 0; i < 3; i++) {\n  std::cout << i; // 012\n}\nint n = 3;\nwhile (n > 0) {\n  n--;\n}',
          },
          exercises: [
            { type: 'choice', prompt: 'Wie oft läuft for (int i = 0; i < 6; i++)?', options: ['5', '6', '7', 'unendlich'], answer: 1, explain: 'i nimmt die Werte 0 bis 5 an.' },
            { type: 'input', prompt: 'Ergänze das Schlüsselwort für die Bedingungsschleife.', code: '___ (leben > 0) {\n  spielen();\n}', answer: ['while'], explain: 'while wiederholt, solange die Bedingung gilt.' },
            { type: 'choice', prompt: 'Was gibt dieser Code aus?', code: 'int s = 0;\nfor (int i = 1; i <= 4; i++) s += i;\nstd::cout << s;', options: ['4', '10', '1234', '6'], answer: 1, explain: '1 + 2 + 3 + 4 = 10' },
            { type: 'input', prompt: 'Verringere n um 1.', code: 'n___;', answer: ['--'], explain: 'n-- verringert n um eins.' },
          ],
        },
        {
          title: 'std::vector',
          intro: {
            text: 'std::vector ist ein Array mit variabler Länge aus <vector>. push_back() fügt hinzu, size() zählt, [i] greift auf ein Element zu.',
            code: '#include <vector>\n\nstd::vector<int> z = {4, 8, 15};\nz.push_back(16);\nstd::cout << z[0];      // 4\nstd::cout << z.size();  // 4\nfor (int x : z) std::cout << x;',
          },
          exercises: [
            { type: 'input', prompt: 'Füge 42 am Ende hinzu.', code: 'zahlen.___(42);', answer: ['push_back'], explain: 'push_back() hängt ein Element an.' },
            { type: 'choice', prompt: 'Was ist v[1] bei std::vector<int> v = {7, 8, 9}?', options: ['7', '8', '9', 'Fehler'], answer: 1, explain: 'Index 1 ist das zweite Element.' },
            { type: 'choice', prompt: 'Wie ermittelst du die Anzahl der Elemente?', options: ['v.length', 'v.size()', 'len(v)', 'v.count'], answer: 1, explain: 'Container in C++ nutzen size().' },
            { type: 'order', prompt: 'Laufe über alle Elemente von v.', tokens: ['for', '(', 'int', 'x', ':', 'v', ')'], distractors: ['in'], explain: 'for (int x : v) ist die range-based for-Schleife.' },
          ],
        },
      ],
    },
    {
      title: 'Funktionen & Objekte',
      description: 'Funktionen, Referenzen, Zeiger und Klassen',
      lessons: [
        {
          title: 'Funktionen',
          intro: {
            text: 'Funktionen haben einen Rückgabetyp, einen Namen und Parameter. void bedeutet: keine Rückgabe.',
            code: 'int quadrat(int x) {\n  return x * x;\n}\n\nvoid gruss(std::string name) {\n  std::cout << "Hi " << name;\n}',
          },
          exercises: [
            { type: 'input', prompt: 'Ergänze den Rückgabetyp.', code: '___ summe(int a, int b) {\n  return a + b;\n}', answer: ['int'], explain: 'Zwei ints addiert ergeben einen int.' },
            { type: 'choice', prompt: 'Was gibt quadrat(5) aus dem Beispiel zurück?', options: ['10', '25', '55', '5'], answer: 1, explain: '5 * 5 = 25' },
            { type: 'choice', prompt: 'Was bedeutet void als Rückgabetyp?', options: ['Die Funktion ist leer', 'Die Funktion gibt nichts zurück', 'Die Funktion ist privat', 'Die Funktion ist ungültig'], answer: 1, explain: 'void-Funktionen liefern keinen Wert.' },
            { type: 'input', prompt: 'Gib das Ergebnis zurück.', code: 'bool istGerade(int n) {\n  ___ n % 2 == 0;\n}', answer: ['return'], explain: 'return liefert das Ergebnis an den Aufrufer.' },
          ],
        },
        {
          title: 'Referenzen & Zeiger',
          intro: {
            text: 'Eine Referenz (&) ist ein zweiter Name für eine Variable. Ein Zeiger (*) speichert eine Adresse. &x liefert die Adresse von x, *p den Wert dahinter.',
            code: 'int x = 5;\nint& ref = x;   // Referenz\nref = 7;        // x ist jetzt 7\nint* p = &x;    // Zeiger auf x\nstd::cout << *p; // 7',
          },
          exercises: [
            { type: 'choice', prompt: 'Was gibt std::cout << x am Ende des Beispiels aus?', options: ['5', '7', 'eine Adresse', 'Fehler'], answer: 1, explain: 'ref ist nur ein anderer Name für x.' },
            { type: 'input', prompt: 'Ergänze den Operator, der die Adresse von a liefert.', code: 'int* p = ___a;', answer: ['&'], explain: '&a ist die Adresse von a.' },
            { type: 'choice', prompt: 'Was liefert *p, wenn p ein Zeiger auf x ist?', options: ['die Adresse von x', 'den Wert von x', 'die Größe von x', 'nullptr'], answer: 1, explain: '* dereferenziert den Zeiger.' },
            { type: 'choice', prompt: 'Warum übergibt man große Objekte oft als const std::string&?', options: ['damit sie kopiert werden', 'um Kopien zu sparen und Änderungen zu verhindern', 'weil es Pflicht ist', 'damit sie gelöscht werden'], answer: 1, explain: 'Eine const-Referenz vermeidet Kopien und schützt vor Änderungen.' },
          ],
        },
        {
          title: 'Klassen & Objekte',
          intro: {
            text: 'Eine Klasse ist ein Bauplan. Unter public: stehen Mitglieder, die von außen nutzbar sind. Der Konstruktor heißt wie die Klasse. Nach der Klasse steht ein Semikolon.',
            code: 'class Hund {\npublic:\n  std::string name;\n  Hund(std::string n) : name(n) {}\n  void bellen() { std::cout << name << ": Wuff!"; }\n};\n\nHund h("Bello");\nh.bellen();',
          },
          exercises: [
            { type: 'choice', prompt: 'Was gibt h.bellen() im Beispiel aus?', options: ['Wuff!', 'Bello: Wuff!', 'name: Wuff!', 'Fehler'], answer: 1, explain: 'name wurde im Konstruktor auf "Bello" gesetzt.' },
            { type: 'input', prompt: 'Ergänze das Schlüsselwort, damit die Mitglieder von außen erreichbar sind.', code: 'class Auto {\n___:\n  int ps;\n};', answer: ['public'], explain: 'public: macht Mitglieder von außen zugänglich.' },
            { type: 'choice', prompt: 'Was fehlt oft am Ende einer Klassendefinition?', options: ['ein Punkt', 'ein Semikolon nach }', 'das Wort end', 'nichts'], answer: 1, explain: 'In C++ endet eine Klassendefinition mit };' },
            { type: 'choice', prompt: 'Wie heißt der Konstruktor einer Klasse Katze?', options: ['init()', 'Katze()', 'constructor()', 'new()'], answer: 1, explain: 'Der Konstruktor heißt wie die Klasse.' },
          ],
        },
      ],
    },
  ],
};
