'use strict';

module.exports = {
  id: 'javascript',
  title: 'JavaScript',
  icon: '⚡',
  color: '#eab308',
  description: 'Die Sprache des Webs: interaktive Seiten, Apps und Server.',
  units: [
    {
      title: 'Grundlagen',
      description: 'Ausgabe, Variablen und Typen',
      lessons: [
        {
          title: 'Erste Ausgabe',
          intro: {
            text: 'console.log() schreibt Werte in die Konsole. Anweisungen enden meist mit einem Semikolon.',
            code: 'console.log("Hallo, Web!");',
          },
          exercises: [
            { type: 'choice', prompt: 'Womit gibst du in JavaScript etwas in der Konsole aus?', options: ['print()', 'console.log()', 'System.out.println()', 'echo'], answer: 1, explain: 'console.log() ist die Standardausgabe in JS.' },
            { type: 'input', prompt: 'Ergänze die Ausgabe.', code: 'console.___("Hi");', answer: ['log'], explain: 'console.log("Hi");' },
            { type: 'choice', prompt: 'Was gibt console.log(2 + 2) aus?', options: ['22', '4', '"2 + 2"', 'undefined'], answer: 1, explain: 'Zahlen werden addiert.' },
            { type: 'order', prompt: 'Baue die Zeile, die JS ausgibt.', tokens: ['console.log', '(', '"JS"', ')', ';'], distractors: ['print'], explain: 'console.log("JS");' },
          ],
        },
        {
          title: 'let und const',
          intro: {
            text: 'let erzeugt eine Variable, die du ändern kannst. const erzeugt eine Konstante, die nicht neu zugewiesen werden darf.',
            code: 'let punkte = 0;\npunkte = 10;\nconst name = "Mia";',
          },
          exercises: [
            { type: 'choice', prompt: 'Welche Variable darf nicht neu zugewiesen werden?', options: ['let', 'var', 'const', 'alle'], answer: 2, explain: 'const verhindert eine Neuzuweisung.' },
            { type: 'input', prompt: 'Erzeuge eine veränderbare Variable.', code: '___ zaehler = 0;', answer: ['let'], explain: 'let zaehler = 0;' },
            { type: 'choice', prompt: 'Was passiert hier?', code: 'const x = 1;\nx = 2;', options: ['x ist 2', 'x ist 1', 'TypeError', 'x ist 3'], answer: 2, explain: 'Eine const-Variable neu zuzuweisen wirft einen TypeError.' },
            { type: 'choice', prompt: 'Was gibt dieser Code aus?', code: 'let a = 3;\na += 4;\nconsole.log(a);', options: ['34', '7', '3', '4'], answer: 1, explain: 'a += 4 bedeutet a = a + 4.' },
          ],
        },
        {
          title: 'Typen & Template-Strings',
          intro: {
            text: 'Wichtige Typen: number, string, boolean, undefined, null, object. Mit Backticks baust du Template-Strings mit ${...}.',
            code: 'const name = "Tom";\nconsole.log(`Hallo ${name}!`);\nconsole.log(typeof 42); // "number"',
          },
          exercises: [
            { type: 'choice', prompt: 'Was ergibt typeof "5"?', options: ['"number"', '"string"', '"text"', '"char"'], answer: 1, explain: 'Alles in Anführungszeichen ist ein string.' },
            { type: 'choice', prompt: 'Was ergibt "5" + 3 in JavaScript?', options: ['8', '"53"', 'Fehler', 'NaN'], answer: 1, explain: 'Bei + mit einem String wird verkettet.' },
            { type: 'input', prompt: 'Setze die Variable in den Template-String ein.', code: 'const msg = `Alter: ___{alter}`;', answer: ['$'], explain: '${alter} fügt den Wert ein.' },
            { type: 'choice', prompt: 'Welche Zeichen umschließen einen Template-String?', options: ['" "', "' '", '` `', '« »'], answer: 2, explain: 'Template-Strings nutzen Backticks.' },
          ],
        },
      ],
    },
    {
      title: 'Logik & Schleifen',
      description: 'Vergleiche, Bedingungen, Wiederholungen',
      lessons: [
        {
          title: 'Vergleiche',
          intro: {
            text: '=== vergleicht Wert und Typ (empfohlen). == wandelt Typen vorher um. Logik: && (und), || (oder), ! (nicht).',
            code: 'console.log(5 === "5"); // false\nconsole.log(5 == "5");  // true',
          },
          exercises: [
            { type: 'choice', prompt: 'Was ergibt 3 === "3"?', options: ['true', 'false', 'undefined', 'Fehler'], answer: 1, explain: '=== prüft auch den Typ: number ist nicht string.' },
            { type: 'input', prompt: 'Ergänze den strikten Ungleich-Operator.', code: 'if (a ___ b) { }', answer: ['!=='], explain: '!== ist das strikte Gegenstück zu ===.' },
            { type: 'choice', prompt: 'Was ergibt true || false?', options: ['true', 'false'], answer: 0, explain: '|| ist true, wenn mindestens eine Seite true ist.' },
            { type: 'choice', prompt: 'Was ergibt !true && true?', options: ['true', 'false'], answer: 1, explain: '!true ist false, false && true ist false.' },
          ],
        },
        {
          title: 'if und else',
          intro: {
            text: 'Bedingungen stehen in runden Klammern, der Code-Block in geschweiften. Kurzform: der Ternary-Operator a ? b : c.',
            code: 'const alter = 16;\nif (alter >= 18) {\n  console.log("volljährig");\n} else {\n  console.log("minderjährig");\n}\nconst text = alter >= 18 ? "ja" : "nein";',
          },
          exercises: [
            { type: 'choice', prompt: 'Was gibt das Beispiel mit alter = 16 aus?', options: ['volljährig', 'minderjährig', 'nichts', 'Fehler'], answer: 1, explain: '16 >= 18 ist false, also läuft der else-Zweig.' },
            { type: 'input', prompt: 'Ergänze das Schlüsselwort.', code: 'if (x > 0) {\n  console.log("positiv");\n} ___ {\n  console.log("nicht positiv");\n}', answer: ['else'], explain: 'else fängt alle anderen Fälle ab.' },
            { type: 'choice', prompt: 'Was ergibt 10 > 5 ? "groß" : "klein"?', options: ['"groß"', '"klein"', 'true', '10'], answer: 0, explain: 'Die Bedingung ist wahr, also der erste Wert.' },
            { type: 'order', prompt: 'Baue den Kopf: wenn punkte größer als 100', tokens: ['if', '(', 'punkte', '>', '100', ')', '{'], distractors: [':'], explain: 'if (punkte > 100) {' },
          ],
        },
        {
          title: 'Schleifen',
          intro: {
            text: 'Die klassische for-Schleife hat Start, Bedingung und Schritt. for...of läuft über die Elemente eines Arrays.',
            code: 'for (let i = 0; i < 3; i++) {\n  console.log(i); // 0, 1, 2\n}\nfor (const f of ["a", "b"]) console.log(f);',
          },
          exercises: [
            { type: 'choice', prompt: 'Wie oft läuft for (let i = 0; i < 5; i++)?', options: ['4', '5', '6', 'unendlich'], answer: 1, explain: 'i nimmt die Werte 0 bis 4 an.' },
            { type: 'input', prompt: 'Erhöhe i um 1.', code: 'for (let i = 0; i < 10; i___) { }', answer: ['++'], explain: 'i++ erhöht i um eins.' },
            { type: 'input', prompt: 'Laufe über alle Elemente des Arrays.', code: 'for (const name ___ namen) {\n  console.log(name);\n}', answer: ['of'], explain: 'for...of iteriert über Werte.' },
            { type: 'choice', prompt: 'Was gibt dieser Code aus?', code: 'let s = 0;\nfor (let i = 1; i <= 3; i++) s += i;\nconsole.log(s);', options: ['3', '6', '123', '5'], answer: 1, explain: '1 + 2 + 3 = 6' },
          ],
        },
      ],
    },
    {
      title: 'Arrays, Objekte & Funktionen',
      description: 'Daten strukturieren und Code wiederverwenden',
      lessons: [
        {
          title: 'Arrays',
          intro: {
            text: 'Arrays speichern Listen. push() fügt hinzu, length gibt die Länge. map() wandelt jedes Element um, filter() wählt aus.',
            code: 'const z = [1, 2, 3];\nz.push(4);\nconst doppelt = z.map(x => x * 2); // [2,4,6,8]\nconst gerade = z.filter(x => x % 2 === 0); // [2,4]',
          },
          exercises: [
            { type: 'input', prompt: 'Füge "Kiwi" am Ende hinzu.', code: 'obst.___("Kiwi");', answer: ['push'], explain: 'push() hängt an.' },
            { type: 'choice', prompt: 'Was ergibt [1, 2, 3].length?', options: ['2', '3', '4', 'undefined'], answer: 1, explain: 'Das Array hat drei Elemente.' },
            { type: 'choice', prompt: 'Was ergibt [1, 2, 3].map(x => x + 1)?', options: ['[1, 2, 3]', '[2, 3, 4]', '6', '[0, 1, 2]'], answer: 1, explain: 'map wendet x + 1 auf jedes Element an.' },
            { type: 'input', prompt: 'Behalte nur Zahlen größer als 10.', code: 'const gross = zahlen.___(n => n > 10);', answer: ['filter'], explain: 'filter() behält Elemente, für die die Funktion true liefert.' },
          ],
        },
        {
          title: 'Objekte',
          intro: {
            text: 'Objekte bündeln Eigenschaften als Schlüssel-Wert-Paare. Zugriff mit Punkt oder eckigen Klammern.',
            code: 'const user = { name: "Kai", level: 3 };\nconsole.log(user.name);     // Kai\nuser.level = 4;\nconsole.log(user["level"]); // 4',
          },
          exercises: [
            { type: 'choice', prompt: 'Was gibt auto.marke aus?', code: 'const auto = { marke: "VW", ps: 90 };', options: ['"marke"', 'VW', '90', 'undefined'], answer: 1, explain: 'Die Eigenschaft marke hat den Wert "VW".' },
            { type: 'input', prompt: 'Greife auf die Eigenschaft alter zu.', code: 'console.log(person___alter);', answer: ['.'], explain: 'person.alter' },
            { type: 'choice', prompt: 'Was ergibt ein Zugriff auf eine nicht existierende Eigenschaft?', options: ['null', 'undefined', '0', 'Fehler'], answer: 1, explain: 'Fehlende Eigenschaften sind undefined.' },
            { type: 'order', prompt: 'Erzeuge ein Objekt mit x gleich 1.', tokens: ['const', 'p', '=', '{', 'x', ':', '1', '}'], distractors: ['['], explain: 'const p = { x: 1 }' },
          ],
        },
        {
          title: 'Funktionen',
          intro: {
            text: 'Funktionen kapseln Code. Es gibt die klassische Schreibweise und Arrow-Functions.',
            code: 'function plus(a, b) {\n  return a + b;\n}\nconst mal = (a, b) => a * b;\nconsole.log(plus(2, 3), mal(2, 3)); // 5 6',
          },
          exercises: [
            { type: 'input', prompt: 'Ergänze das Schlüsselwort.', code: '___ gruss(name) {\n  return "Hallo " + name;\n}', answer: ['function'], explain: 'function definiert eine Funktion.' },
            { type: 'choice', prompt: 'Was gibt mal(4, 5) zurück, wenn const mal = (a, b) => a * b?', options: ['9', '20', '45', 'undefined'], answer: 1, explain: '4 * 5 = 20' },
            { type: 'input', prompt: 'Ergänze den Pfeil der Arrow-Function.', code: 'const halb = x ___ x / 2;', answer: ['=>'], explain: 'Arrow-Functions nutzen =>.' },
            { type: 'choice', prompt: 'Was gibt eine Funktion ohne return zurück?', options: ['null', '0', 'undefined', 'false'], answer: 2, explain: 'Ohne return ist das Ergebnis undefined.' },
          ],
        },
      ],
    },
  ],
};
