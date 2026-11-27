'use strict';

module.exports = {
  id: 'python',
  title: 'Python',
  icon: '🐍',
  color: '#3b82f6',
  description: 'Die einsteigerfreundliche Sprache für Automatisierung, Daten und KI.',
  units: [
    {
      title: 'Grundlagen',
      description: 'Ausgabe, Variablen und Datentypen',
      lessons: [
        {
          title: 'Hallo, Welt!',
          intro: {
            text: 'Mit print() gibst du Text auf dem Bildschirm aus. Text (ein "String") steht in Anführungszeichen.',
            code: 'print("Hallo, Welt!")',
          },
          exercises: [
            { type: 'choice', prompt: 'Welche Funktion gibt Text in Python aus?', options: ['echo()', 'print()', 'console.log()', 'write()'], answer: 1, explain: 'print() schreibt Werte in die Konsole.' },
            { type: 'input', prompt: 'Ergänze den Code, damit "Hi" ausgegeben wird.', code: '___("Hi")', answer: ['print'], explain: 'print("Hi") gibt Hi aus.' },
            { type: 'choice', prompt: 'Was gibt dieser Code aus?', code: 'print("2 + 3")', options: ['5', '2 + 3', 'Fehler', '"2 + 3"'], answer: 1, explain: 'In Anführungszeichen ist es Text, also wird nicht gerechnet.' },
            { type: 'order', prompt: 'Baue die Zeile, die Python! ausgibt.', tokens: ['print', '(', '"Python!"', ')'], distractors: ['echo'], explain: 'Funktionsname, Klammer auf, String, Klammer zu.' },
            { type: 'choice', prompt: 'Was gibt print(4 * 2) aus?', options: ['42', '8', '4 * 2', '6'], answer: 1, explain: 'Ohne Anführungszeichen rechnet Python: 4 * 2 = 8.' },
          ],
        },
        {
          title: 'Variablen',
          intro: {
            text: 'Eine Variable ist ein Name für einen Wert. Mit = weist du einen Wert zu.',
            code: 'name = "Lea"\nalter = 17\nprint(name, alter)',
          },
          exercises: [
            { type: 'choice', prompt: 'Welches Zeichen weist einer Variable einen Wert zu?', options: ['==', '=', ':', '->'], answer: 1, explain: '= ist die Zuweisung, == ist ein Vergleich.' },
            { type: 'input', prompt: 'Speichere die Zahl 10 in der Variable punkte.', code: 'punkte ___ 10', answer: ['='], explain: 'punkte = 10' },
            { type: 'choice', prompt: 'Was gibt dieser Code aus?', code: 'x = 5\nx = x + 2\nprint(x)', options: ['5', '2', '7', 'x + 2'], answer: 2, explain: 'x wird von 5 auf 5 + 2 = 7 gesetzt.' },
            { type: 'choice', prompt: 'Welcher Variablenname ist in Python gültig?', options: ['2zahl', 'meine-zahl', 'meine_zahl', 'class'], answer: 2, explain: 'Namen dürfen nicht mit Ziffern beginnen, keine Bindestriche enthalten und keine Schlüsselwörter sein.' },
            { type: 'order', prompt: 'Speichere "Berlin" in stadt.', tokens: ['stadt', '=', '"Berlin"'], distractors: ['=='], explain: 'Name = Wert' },
          ],
        },
        {
          title: 'Datentypen',
          intro: {
            text: 'Wichtige Typen: int (ganze Zahl), float (Kommazahl), str (Text) und bool (True/False). type() verrät den Typ.',
            code: 'print(type(3))      # <class \'int\'>\nprint(type(3.5))    # <class \'float\'>\nprint(type("3"))    # <class \'str\'>',
          },
          exercises: [
            { type: 'choice', prompt: 'Welchen Typ hat 3.14?', options: ['int', 'float', 'str', 'bool'], answer: 1, explain: 'Zahlen mit Dezimalpunkt sind float.' },
            { type: 'choice', prompt: 'Was ergibt "3" + "4"?', options: ['7', '"34"', 'Fehler', '12'], answer: 1, explain: 'Strings werden mit + aneinandergehängt.' },
            { type: 'input', prompt: 'Wandle den String in eine ganze Zahl um.', code: 'zahl = ___("42")', answer: ['int'], explain: 'int("42") ergibt 42.' },
            { type: 'choice', prompt: 'Welcher Wert ist ein bool?', options: ['"True"', 'True', 'true', '1.0'], answer: 1, explain: 'In Python schreibt man True und False groß und ohne Anführungszeichen.' },
            { type: 'input', prompt: 'Wandle die Zahl in Text um.', code: 'text = ___(99)', answer: ['str'], explain: 'str(99) ergibt "99".' },
          ],
        },
      ],
    },
    {
      title: 'Logik & Schleifen',
      description: 'Entscheidungen treffen und Dinge wiederholen',
      lessons: [
        {
          title: 'Vergleiche',
          intro: {
            text: 'Vergleiche liefern True oder False: == gleich, != ungleich, <, >, <=, >=. Mit and, or, not kombinierst du sie.',
            code: 'print(5 > 3)          # True\nprint(5 == 3)         # False\nprint(5 > 3 and 2 > 1) # True',
          },
          exercises: [
            { type: 'choice', prompt: 'Was ergibt 7 != 7?', options: ['True', 'False', '0', 'Fehler'], answer: 1, explain: '7 ist gleich 7, also ist "ungleich" falsch.' },
            { type: 'input', prompt: 'Prüfe, ob a gleich b ist.', code: 'a ___ b', answer: ['=='], explain: '== vergleicht auf Gleichheit.' },
            { type: 'choice', prompt: 'Was ergibt True and False?', options: ['True', 'False', 'None', 'Fehler'], answer: 1, explain: 'and ist nur True, wenn beide Seiten True sind.' },
            { type: 'choice', prompt: 'Was ergibt not (3 < 1)?', options: ['True', 'False'], answer: 0, explain: '3 < 1 ist False, not False ist True.' },
          ],
        },
        {
          title: 'if, elif, else',
          intro: {
            text: 'Mit if führst du Code nur aus, wenn eine Bedingung stimmt. Der Block wird eingerückt (4 Leerzeichen).',
            code: 'temp = 25\nif temp > 30:\n    print("heiß")\nelif temp > 15:\n    print("angenehm")\nelse:\n    print("kalt")',
          },
          exercises: [
            { type: 'choice', prompt: 'Was gibt der Beispielcode mit temp = 25 aus?', options: ['heiß', 'angenehm', 'kalt', 'nichts'], answer: 1, explain: '25 ist nicht > 30, aber > 15.' },
            { type: 'input', prompt: 'Welches Zeichen steht am Ende einer if-Zeile?', code: 'if x > 0___', answer: [':'], explain: 'Nach der Bedingung folgt ein Doppelpunkt.' },
            { type: 'input', prompt: 'Ergänze das Schlüsselwort für "sonst wenn".', code: 'if x > 0:\n    print("positiv")\n___ x == 0:\n    print("null")', answer: ['elif'], explain: 'elif steht für else if.' },
            { type: 'choice', prompt: 'Wie markiert Python, welcher Code zum if gehört?', options: ['Geschweifte Klammern', 'Einrückung', 'Das Wort end', 'Semikolons'], answer: 1, explain: 'Python nutzt Einrückung statt Klammern.' },
            { type: 'order', prompt: 'Baue die Zeile: wenn alter mindestens 18 ist', tokens: ['if', 'alter', '>=', '18', ':'], distractors: ['=>'], explain: 'if alter >= 18:' },
          ],
        },
        {
          title: 'Schleifen',
          intro: {
            text: 'for wiederholt Code für jedes Element. range(n) liefert die Zahlen 0 bis n-1. while läuft, solange eine Bedingung gilt.',
            code: 'for i in range(3):\n    print(i)   # 0, 1, 2\n\nn = 3\nwhile n > 0:\n    n = n - 1',
          },
          exercises: [
            { type: 'choice', prompt: 'Welche Zahlen liefert range(4)?', options: ['1, 2, 3, 4', '0, 1, 2, 3', '0, 1, 2, 3, 4', '4'], answer: 1, explain: 'range startet bei 0 und endet vor der angegebenen Zahl.' },
            { type: 'input', prompt: 'Ergänze das fehlende Schlüsselwort.', code: 'for farbe ___ ["rot", "blau"]:\n    print(farbe)', answer: ['in'], explain: 'for element in sammlung:' },
            { type: 'choice', prompt: 'Wie oft wird "Hi" ausgegeben?', code: 'for i in range(2, 5):\n    print("Hi")', options: ['2', '3', '5', '4'], answer: 1, explain: 'range(2, 5) ergibt 2, 3, 4, also 3 Durchläufe.' },
            { type: 'choice', prompt: 'Welches Schlüsselwort beendet eine Schleife sofort?', options: ['stop', 'exit', 'break', 'continue'], answer: 2, explain: 'break verlässt die Schleife, continue springt zum nächsten Durchlauf.' },
            { type: 'order', prompt: 'Baue eine Schleife über die Zahlen 0 bis 9.', tokens: ['for', 'i', 'in', 'range(10)', ':'], distractors: ['range(9)'], explain: 'range(10) liefert 0 bis 9.' },
          ],
        },
      ],
    },
    {
      title: 'Daten & Funktionen',
      description: 'Listen, Dictionaries und eigene Funktionen',
      lessons: [
        {
          title: 'Listen',
          intro: {
            text: 'Listen speichern mehrere Werte in Reihenfolge. Der erste Index ist 0. Mit append() fügst du hinzu, len() zählt.',
            code: 'obst = ["Apfel", "Birne"]\nobst.append("Kiwi")\nprint(obst[0])    # Apfel\nprint(len(obst))  # 3',
          },
          exercises: [
            { type: 'choice', prompt: 'Was gibt zahlen[1] aus, wenn zahlen = [10, 20, 30]?', options: ['10', '20', '30', 'Fehler'], answer: 1, explain: 'Index 1 ist das zweite Element.' },
            { type: 'input', prompt: 'Füge 4 am Ende der Liste hinzu.', code: 'zahlen.___(4)', answer: ['append'], explain: 'append() hängt ein Element an.' },
            { type: 'choice', prompt: 'Was gibt liste[-1] zurück?', options: ['Das erste Element', 'Das letzte Element', 'Einen Fehler', 'Die Länge'], answer: 1, explain: 'Negative Indizes zählen von hinten.' },
            { type: 'input', prompt: 'Wie viele Elemente hat die Liste? Ergänze die Funktion.', code: 'anzahl = ___(obst)', answer: ['len'], explain: 'len() liefert die Länge.' },
          ],
        },
        {
          title: 'Dictionaries',
          intro: {
            text: 'Ein Dictionary speichert Paare aus Schlüssel und Wert. Du greifst über den Schlüssel zu.',
            code: 'person = {"name": "Ali", "alter": 20}\nprint(person["name"])  # Ali\nperson["stadt"] = "Wien"',
          },
          exercises: [
            { type: 'choice', prompt: 'Welche Klammern erzeugen ein Dictionary?', options: ['[ ]', '( )', '{ }', '< >'], answer: 2, explain: 'Dictionaries nutzen geschweifte Klammern.' },
            { type: 'choice', prompt: 'Was gibt preise["brot"] aus?', code: 'preise = {"brot": 2, "milch": 1}', options: ['1', '2', '"brot"', 'Fehler'], answer: 1, explain: 'Der Schlüssel "brot" hat den Wert 2.' },
            { type: 'input', prompt: 'Ergänze das Zeichen zwischen Schlüssel und Wert.', code: 'farben = {"himmel"___ "blau"}', answer: [':'], explain: 'Schlüssel: Wert' },
            { type: 'choice', prompt: 'Wie prüfst du, ob der Schlüssel "x" existiert?', options: ['"x" in d', 'd.has("x")', 'd["x"] == True', 'exists(d, "x")'], answer: 0, explain: 'Der in-Operator prüft Schlüssel.' },
          ],
        },
        {
          title: 'Funktionen',
          intro: {
            text: 'Mit def definierst du eine Funktion. return gibt ein Ergebnis zurück.',
            code: 'def verdoppeln(x):\n    return x * 2\n\nprint(verdoppeln(5))  # 10',
          },
          exercises: [
            { type: 'input', prompt: 'Mit welchem Schlüsselwort definiert man eine Funktion?', code: '___ gruss(name):\n    print("Hallo", name)', answer: ['def'], explain: 'def steht für define.' },
            { type: 'choice', prompt: 'Was gibt dieser Code aus?', code: 'def plus(a, b):\n    return a + b\n\nprint(plus(2, 3))', options: ['23', '5', 'a + b', 'None'], answer: 1, explain: 'plus(2, 3) gibt 2 + 3 = 5 zurück.' },
            { type: 'input', prompt: 'Gib das Ergebnis aus der Funktion zurück.', code: 'def quadrat(x):\n    ___ x * x', answer: ['return'], explain: 'return liefert den Wert an den Aufrufer.' },
            { type: 'choice', prompt: 'Was gibt eine Funktion ohne return zurück?', options: ['0', 'False', 'None', 'einen Fehler'], answer: 2, explain: 'Ohne return liefert eine Funktion None.' },
            { type: 'order', prompt: 'Baue den Funktionskopf für hallo ohne Parameter.', tokens: ['def', 'hallo', '(', ')', ':'], distractors: ['function'], explain: 'def hallo():' },
          ],
        },
      ],
    },
  ],
};
