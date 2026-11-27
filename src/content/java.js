'use strict';

module.exports = {
  id: 'java',
  title: 'Java',
  icon: '☕',
  color: '#dc2626',
  description: 'Robuste, objektorientierte Sprache für Apps, Backends und Android.',
  units: [
    {
      title: 'Grundlagen',
      description: 'Programmaufbau, Variablen und Strings',
      lessons: [
        {
          title: 'Hallo, Java!',
          intro: {
            text: 'Jedes Java-Programm startet in der main-Methode einer Klasse. System.out.println() gibt eine Zeile aus.',
            code: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hallo, Java!");\n  }\n}',
          },
          exercises: [
            { type: 'choice', prompt: 'Wo startet ein Java-Programm?', options: ['in der ersten Zeile', 'in der main-Methode', 'in der Klasse Start', 'im Konstruktor'], answer: 1, explain: 'Die JVM ruft public static void main auf.' },
            { type: 'input', prompt: 'Ergänze die Ausgabe.', code: 'System.out.___("Hi");', answer: ['println'], explain: 'println gibt Text mit Zeilenumbruch aus.' },
            { type: 'choice', prompt: 'Womit endet eine Anweisung in Java?', options: ['Punkt', 'Doppelpunkt', 'Semikolon', 'Zeilenumbruch'], answer: 2, explain: 'Anweisungen enden mit ;' },
            { type: 'order', prompt: 'Baue die Ausgabe von "Code".', tokens: ['System.out.println', '(', '"Code"', ')', ';'], distractors: ['print'], explain: 'System.out.println("Code");' },
          ],
        },
        {
          title: 'Variablen & Typen',
          intro: {
            text: 'Java ist statisch typisiert: Der Typ steht vor dem Namen. Wichtige Typen: int, double, boolean, char, String.',
            code: 'int alter = 20;\ndouble preis = 9.99;\nboolean aktiv = true;\nString name = "Noah";',
          },
          exercises: [
            { type: 'choice', prompt: 'Welcher Typ speichert eine ganze Zahl?', options: ['double', 'int', 'String', 'boolean'], answer: 1, explain: 'int steht für integer.' },
            { type: 'input', prompt: 'Ergänze den passenden Typ.', code: '___ preis = 4.50;', answer: ['double', 'float'], explain: 'Kommazahlen sind double (oder float mit f-Suffix).' },
            { type: 'choice', prompt: 'Was gibt dieser Code aus?', code: 'int a = 7;\nint b = 2;\nSystem.out.println(a / b);', options: ['3.5', '3', '4', 'Fehler'], answer: 1, explain: 'Ganzzahl-Division schneidet die Nachkommastellen ab.' },
            { type: 'choice', prompt: 'Welche Zuweisung ist gültig?', options: ['int x = "5";', 'boolean b = 1;', 'String s = "5";', 'char c = "ab";'], answer: 2, explain: 'Ein String-Literal passt zu String.' },
          ],
        },
        {
          title: 'Strings',
          intro: {
            text: 'Strings sind Objekte mit nützlichen Methoden. Vergleiche Strings mit equals(), nicht mit ==.',
            code: 'String s = "Hallo";\nSystem.out.println(s.length());       // 5\nSystem.out.println(s.toUpperCase());  // HALLO\nSystem.out.println(s.equals("Hallo")); // true',
          },
          exercises: [
            { type: 'input', prompt: 'Ermittle die Länge des Strings.', code: 'int n = wort.___();', answer: ['length'], explain: 'length() liefert die Anzahl der Zeichen.' },
            { type: 'choice', prompt: 'Wie vergleichst du den Inhalt zweier Strings?', options: ['a == b', 'a.equals(b)', 'a.same(b)', 'a === b'], answer: 1, explain: '== vergleicht Referenzen, equals() den Inhalt.' },
            { type: 'choice', prompt: 'Was ergibt "Ja" + 1 + 2?', options: ['"Ja3"', '"Ja12"', 'Fehler', '3'], answer: 1, explain: 'Von links: "Ja" + 1 = "Ja1", dann + 2 = "Ja12".' },
            { type: 'input', prompt: 'Wandle in Großbuchstaben um.', code: 'String laut = text.___();', answer: ['toUpperCase'], explain: 'toUpperCase() gibt eine großgeschriebene Kopie zurück.' },
          ],
        },
      ],
    },
    {
      title: 'Kontrollfluss',
      description: 'Bedingungen, Schleifen und Arrays',
      lessons: [
        {
          title: 'if und switch',
          intro: {
            text: 'if prüft eine Bedingung in runden Klammern. switch wählt anhand eines Werts aus mehreren Fällen.',
            code: 'int note = 2;\nif (note <= 2) {\n  System.out.println("gut");\n} else {\n  System.out.println("geht so");\n}\nswitch (note) {\n  case 1 -> System.out.println("sehr gut");\n  default -> System.out.println("ok");\n}',
          },
          exercises: [
            { type: 'choice', prompt: 'Was gibt das if-Beispiel mit note = 2 aus?', options: ['gut', 'geht so', 'sehr gut', 'nichts'], answer: 0, explain: '2 <= 2 ist true.' },
            { type: 'input', prompt: 'Ergänze den Standardfall im switch.', code: 'switch (tag) {\n  case 6 -> System.out.println("Samstag");\n  ___ -> System.out.println("anderer Tag");\n}', answer: ['default'], explain: 'default greift, wenn kein case passt.' },
            { type: 'choice', prompt: 'Welcher Operator bedeutet "und" in Java?', options: ['and', '&&', '||', '&|'], answer: 1, explain: '&& ist das logische Und.' },
            { type: 'order', prompt: 'Baue den Kopf: wenn x größer als 0', tokens: ['if', '(', 'x', '>', '0', ')', '{'], distractors: ['then'], explain: 'if (x > 0) {' },
          ],
        },
        {
          title: 'Schleifen',
          intro: {
            text: 'for eignet sich für Zählschleifen, while für Wiederholungen mit Bedingung. Die for-each-Schleife läuft über Arrays.',
            code: 'for (int i = 0; i < 3; i++) {\n  System.out.println(i);\n}\nint n = 3;\nwhile (n > 0) {\n  n--;\n}',
          },
          exercises: [
            { type: 'choice', prompt: 'Wie oft läuft for (int i = 1; i <= 4; i++)?', options: ['3', '4', '5', 'unendlich'], answer: 1, explain: 'i ist 1, 2, 3, 4.' },
            { type: 'input', prompt: 'Ergänze das Schlüsselwort für die Bedingungsschleife.', code: '___ (leben > 0) {\n  spielen();\n}', answer: ['while'], explain: 'while wiederholt, solange die Bedingung gilt.' },
            { type: 'choice', prompt: 'Was gibt dieser Code aus?', code: 'int s = 0;\nfor (int i = 0; i < 4; i++) s += 2;\nSystem.out.println(s);', options: ['6', '8', '4', '10'], answer: 1, explain: '4 Durchläufe mal 2 = 8.' },
            { type: 'choice', prompt: 'Was macht continue?', options: ['beendet die Schleife', 'springt zum nächsten Durchlauf', 'pausiert', 'startet neu'], answer: 1, explain: 'continue überspringt den Rest des aktuellen Durchlaufs.' },
          ],
        },
        {
          title: 'Arrays',
          intro: {
            text: 'Arrays haben eine feste Länge und einen Typ. Der erste Index ist 0, die Länge steht in .length (ohne Klammern).',
            code: 'int[] zahlen = {4, 8, 15};\nSystem.out.println(zahlen[0]);      // 4\nSystem.out.println(zahlen.length);  // 3\nfor (int z : zahlen) System.out.println(z);',
          },
          exercises: [
            { type: 'choice', prompt: 'Was ist zahlen[2] bei int[] zahlen = {5, 6, 7}?', options: ['5', '6', '7', 'Fehler'], answer: 2, explain: 'Index 2 ist das dritte Element.' },
            { type: 'input', prompt: 'Ermittle die Länge des Arrays.', code: 'int n = werte.___;', answer: ['length'], explain: 'Bei Arrays ist length ein Feld, keine Methode.' },
            { type: 'choice', prompt: 'Was passiert bei zahlen[3], wenn das Array 3 Elemente hat?', options: ['gibt 0 zurück', 'ArrayIndexOutOfBoundsException', 'gibt null zurück', 'erweitert das Array'], answer: 1, explain: 'Gültige Indizes sind 0 bis 2.' },
            { type: 'order', prompt: 'Erzeuge ein String-Array mit Platz für 5 Elemente.', tokens: ['String[]', 'namen', '=', 'new', 'String[5]', ';'], distractors: ['String(5)'], explain: 'String[] namen = new String[5];' },
          ],
        },
      ],
    },
    {
      title: 'Objektorientierung',
      description: 'Methoden, Klassen und Listen',
      lessons: [
        {
          title: 'Methoden',
          intro: {
            text: 'Methoden haben einen Rückgabetyp, einen Namen und Parameter. void bedeutet: keine Rückgabe.',
            code: 'static int quadrat(int x) {\n  return x * x;\n}\nstatic void gruss(String name) {\n  System.out.println("Hi " + name);\n}',
          },
          exercises: [
            { type: 'choice', prompt: 'Was bedeutet void?', options: ['Die Methode ist leer', 'Die Methode gibt nichts zurück', 'Die Methode ist privat', 'Die Methode ist statisch'], answer: 1, explain: 'void-Methoden liefern keinen Wert.' },
            { type: 'input', prompt: 'Ergänze den Rückgabetyp.', code: 'static ___ summe(int a, int b) {\n  return a + b;\n}', answer: ['int'], explain: 'Zwei ints addiert ergeben einen int.' },
            { type: 'choice', prompt: 'Was gibt quadrat(3) aus dem Beispiel zurück?', options: ['6', '9', '33', '3'], answer: 1, explain: '3 * 3 = 9' },
            { type: 'input', prompt: 'Gib den Wert zurück.', code: 'static boolean istGerade(int n) {\n  ___ n % 2 == 0;\n}', answer: ['return'], explain: 'return liefert das Ergebnis.' },
          ],
        },
        {
          title: 'Klassen & Objekte',
          intro: {
            text: 'Eine Klasse ist ein Bauplan, ein Objekt eine Instanz davon. Mit new erzeugst du Objekte, der Konstruktor initialisiert sie.',
            code: 'class Hund {\n  String name;\n  Hund(String name) { this.name = name; }\n  void bellen() { System.out.println(name + ": Wuff!"); }\n}\nHund h = new Hund("Bello");\nh.bellen();',
          },
          exercises: [
            { type: 'input', prompt: 'Erzeuge ein neues Objekt.', code: 'Auto a = ___ Auto();', answer: ['new'], explain: 'new ruft den Konstruktor auf.' },
            { type: 'choice', prompt: 'Was gibt h.bellen() im Beispiel aus?', options: ['Wuff!', 'Bello: Wuff!', 'name: Wuff!', 'Fehler'], answer: 1, explain: 'name ist "Bello".' },
            { type: 'choice', prompt: 'Worauf verweist this?', options: ['auf die Klasse', 'auf das aktuelle Objekt', 'auf die main-Methode', 'auf das vorherige Objekt'], answer: 1, explain: 'this ist die aktuelle Instanz.' },
            { type: 'choice', prompt: 'Wie heißt der Konstruktor einer Klasse Katze?', options: ['init()', 'Katze()', 'constructor()', 'new()'], answer: 1, explain: 'Der Konstruktor heißt wie die Klasse.' },
          ],
        },
        {
          title: 'ArrayList',
          intro: {
            text: 'ArrayList ist eine Liste mit variabler Länge. add() fügt hinzu, get() liest, size() zählt.',
            code: 'import java.util.ArrayList;\n\nArrayList<String> liste = new ArrayList<>();\nliste.add("Java");\nliste.add("Python");\nSystem.out.println(liste.get(1)); // Python\nSystem.out.println(liste.size()); // 2',
          },
          exercises: [
            { type: 'input', prompt: 'Füge ein Element hinzu.', code: 'liste.___("Go");', answer: ['add'], explain: 'add() hängt an.' },
            { type: 'choice', prompt: 'Wie ermittelst du die Anzahl der Elemente einer ArrayList?', options: ['length', 'length()', 'size()', 'count()'], answer: 2, explain: 'Listen nutzen size().' },
            { type: 'input', prompt: 'Lies das erste Element.', code: 'String erstes = liste.___(0);', answer: ['get'], explain: 'get(index) liefert ein Element.' },
            { type: 'choice', prompt: 'Warum schreibt man ArrayList<Integer> statt ArrayList<int>?', options: ['Generics brauchen Objekttypen', 'int ist zu klein', 'Das ist egal', 'Integer ist schneller'], answer: 0, explain: 'Generics funktionieren nur mit Referenztypen wie Integer.' },
          ],
        },
      ],
    },
  ],
};
