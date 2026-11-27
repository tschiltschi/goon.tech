'use strict';

module.exports = {
  id: 'htmlcss',
  title: 'HTML & CSS',
  icon: '🎨',
  color: '#f97316',
  description: 'Baue und gestalte deine eigenen Webseiten.',
  units: [
    {
      title: 'HTML-Grundlagen',
      description: 'Struktur, Text, Links und Bilder',
      lessons: [
        {
          title: 'Aufbau einer Seite',
          intro: {
            text: 'HTML besteht aus Tags in spitzen Klammern. Die meisten haben ein öffnendes und ein schließendes Tag.',
            code: '<!DOCTYPE html>\n<html>\n  <head><title>Meine Seite</title></head>\n  <body>\n    <h1>Hallo!</h1>\n  </body>\n</html>',
          },
          exercises: [
            { type: 'choice', prompt: 'Wofür steht HTML?', options: ['HyperText Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'HyperTransfer Main Logic'], answer: 0, explain: 'HTML ist eine Auszeichnungssprache für Hypertext.' },
            { type: 'choice', prompt: 'In welchem Bereich steht der sichtbare Inhalt?', options: ['<head>', '<body>', '<title>', '<meta>'], answer: 1, explain: 'Alles Sichtbare kommt in <body>.' },
            { type: 'input', prompt: 'Schließe das Tag richtig.', code: '<title>Start___', answer: ['</title>'], explain: 'Schließende Tags haben einen Schrägstrich.' },
            { type: 'order', prompt: 'Baue eine Hauptüberschrift.', tokens: ['<h1>', 'Willkommen', '</h1>'], distractors: ['<h1/>'], explain: '<h1>Willkommen</h1>' },
          ],
        },
        {
          title: 'Text & Links',
          intro: {
            text: 'Überschriften gehen von <h1> bis <h6>, Absätze sind <p>. Links erstellst du mit <a href="...">.',
            code: '<h2>Über mich</h2>\n<p>Ich lerne <strong>HTML</strong>.</p>\n<a href="https://example.com">Zur Seite</a>',
          },
          exercises: [
            { type: 'choice', prompt: 'Welches Tag erzeugt einen Absatz?', options: ['<a>', '<p>', '<para>', '<text>'], answer: 1, explain: '<p> steht für paragraph.' },
            { type: 'input', prompt: 'Welches Attribut legt das Ziel eines Links fest?', code: '<a ___="https://gooni.tech">gooni</a>', answer: ['href'], explain: 'href enthält die Ziel-URL.' },
            { type: 'choice', prompt: 'Welche Überschrift ist am wichtigsten?', options: ['<h6>', '<h3>', '<h1>', '<head>'], answer: 2, explain: '<h1> ist die oberste Ebene.' },
            { type: 'choice', prompt: 'Welches Tag hebt Text inhaltlich als wichtig hervor?', options: ['<strong>', '<big>', '<b2>', '<important>'], answer: 0, explain: '<strong> markiert wichtigen Text (meist fett).' },
          ],
        },
        {
          title: 'Bilder & Listen',
          intro: {
            text: '<img> bindet Bilder ein und braucht kein schließendes Tag. Listen: <ul> (Punkte) oder <ol> (Nummern) mit <li>-Einträgen.',
            code: '<img src="katze.jpg" alt="Eine Katze">\n<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>',
          },
          exercises: [
            { type: 'input', prompt: 'Welches Attribut gibt die Bildquelle an?', code: '<img ___="logo.png" alt="Logo">', answer: ['src'], explain: 'src ist die Quelle des Bildes.' },
            { type: 'choice', prompt: 'Wofür ist das alt-Attribut?', options: ['Bildgröße', 'Ersatztext für Screenreader', 'Bildfilter', 'Link-Ziel'], answer: 1, explain: 'alt beschreibt das Bild, wichtig für Barrierefreiheit.' },
            { type: 'choice', prompt: 'Welches Tag erzeugt eine nummerierte Liste?', options: ['<ul>', '<ol>', '<li>', '<nl>'], answer: 1, explain: '<ol> = ordered list.' },
            { type: 'order', prompt: 'Baue einen Listeneintrag.', tokens: ['<li>', 'Java', '</li>'], distractors: ['<ul>'], explain: '<li>Java</li>' },
          ],
        },
      ],
    },
    {
      title: 'CSS-Grundlagen',
      description: 'Selektoren, Farben und Layout',
      lessons: [
        {
          title: 'Selektoren',
          intro: {
            text: 'CSS-Regeln bestehen aus Selektor und Deklarationen. Tag-Selektor: p, Klasse: .name, ID: #name.',
            code: 'p { color: gray; }\n.hinweis { font-weight: bold; }\n#logo { width: 120px; }',
          },
          exercises: [
            { type: 'choice', prompt: 'Wie wählst du alle Elemente mit class="karte"?', options: ['#karte', '.karte', 'karte', '*karte'], answer: 1, explain: 'Klassen werden mit Punkt angesprochen.' },
            { type: 'input', prompt: 'Wähle das Element mit id="menu".', code: '___menu { display: flex; }', answer: ['#'], explain: 'IDs werden mit # angesprochen.' },
            { type: 'choice', prompt: 'Welches Zeichen trennt Eigenschaft und Wert?', options: ['=', ':', '->', ';'], answer: 1, explain: 'eigenschaft: wert;' },
            { type: 'order', prompt: 'Mache alle h1 rot.', tokens: ['h1', '{', 'color:', 'red;', '}'], distractors: ['('], explain: 'h1 { color: red; }' },
          ],
        },
        {
          title: 'Farben & Box-Modell',
          intro: {
            text: 'Jedes Element ist eine Box: Inhalt, padding (Innenabstand), border (Rahmen) und margin (Außenabstand).',
            code: '.box {\n  background-color: #ffeedd;\n  padding: 16px;\n  border: 2px solid black;\n  margin: 8px;\n}',
          },
          exercises: [
            { type: 'choice', prompt: 'Welche Eigenschaft setzt den Innenabstand?', options: ['margin', 'padding', 'border', 'spacing'], answer: 1, explain: 'padding liegt zwischen Inhalt und Rahmen.' },
            { type: 'input', prompt: 'Setze die Hintergrundfarbe.', code: '.karte { ___: white; }', answer: ['background-color', 'background'], explain: 'background-color setzt die Hintergrundfarbe.' },
            { type: 'choice', prompt: 'Was ist #ff0000?', options: ['Blau', 'Grün', 'Rot', 'Schwarz'], answer: 2, explain: 'Hex-Farben: RR GG BB, ff0000 ist reines Rot.' },
            { type: 'choice', prompt: 'Welche Eigenschaft setzt den Abstand nach außen?', options: ['margin', 'padding', 'outline', 'gap'], answer: 0, explain: 'margin ist der Außenabstand.' },
          ],
        },
        {
          title: 'Flexbox',
          intro: {
            text: 'Mit display: flex ordnest du Kinder in einer Reihe an. justify-content richtet auf der Hauptachse aus, align-items auf der Querachse.',
            code: '.leiste {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}',
          },
          exercises: [
            { type: 'input', prompt: 'Aktiviere Flexbox.', code: '.reihe { display: ___; }', answer: ['flex'], explain: 'display: flex;' },
            { type: 'choice', prompt: 'Welche Eigenschaft zentriert Elemente horizontal in einer Flex-Reihe?', options: ['align-items', 'justify-content', 'text-align', 'float'], answer: 1, explain: 'justify-content wirkt auf der Hauptachse.' },
            { type: 'choice', prompt: 'Wie ordnest du Flex-Kinder untereinander an?', options: ['flex-direction: column', 'flex-wrap: down', 'display: column', 'align: vertical'], answer: 0, explain: 'flex-direction: column dreht die Hauptachse.' },
            { type: 'input', prompt: 'Setze 10px Abstand zwischen Flex-Kindern.', code: '.reihe { ___: 10px; }', answer: ['gap'], explain: 'gap setzt Abstände zwischen Kindern.' },
          ],
        },
      ],
    },
    {
      title: 'Profi-Wissen',
      description: 'Formulare, Semantik und Responsive Design',
      lessons: [
        {
          title: 'Formulare',
          intro: {
            text: 'Formulare sammeln Eingaben. <input> hat verschiedene Typen, <label> beschreibt ein Feld, <button> sendet ab.',
            code: '<form>\n  <label for="mail">E-Mail</label>\n  <input id="mail" type="email" required>\n  <button type="submit">Senden</button>\n</form>',
          },
          exercises: [
            { type: 'choice', prompt: 'Welcher input-Typ versteckt die Eingabe?', options: ['text', 'hidden', 'password', 'secret'], answer: 2, explain: 'type="password" zeigt Punkte statt Zeichen.' },
            { type: 'input', prompt: 'Mache das Feld zur Pflicht.', code: '<input type="text" ___>', answer: ['required'], explain: 'required verhindert leeres Absenden.' },
            { type: 'choice', prompt: 'Womit verknüpfst du ein <label> mit einem Feld?', options: ['name', 'for und id', 'href', 'class'], answer: 1, explain: 'label for="x" passt zu input id="x".' },
            { type: 'order', prompt: 'Baue einen Absende-Button.', tokens: ['<button', 'type="submit">', 'Los', '</button>'], distractors: ['<submit>'], explain: '<button type="submit">Los</button>' },
          ],
        },
        {
          title: 'Semantisches HTML',
          intro: {
            text: 'Semantische Tags beschreiben die Bedeutung: <header>, <nav>, <main>, <article>, <footer>. Das hilft Suchmaschinen und Screenreadern.',
            code: '<header>\n  <nav>...</nav>\n</header>\n<main>\n  <article>...</article>\n</main>\n<footer>© 2026</footer>',
          },
          exercises: [
            { type: 'choice', prompt: 'Welches Tag ist für die Hauptnavigation gedacht?', options: ['<menu>', '<nav>', '<links>', '<div>'], answer: 1, explain: '<nav> umschließt Navigationslinks.' },
            { type: 'choice', prompt: 'Wie oft sollte <main> pro Seite vorkommen?', options: ['beliebig oft', 'genau einmal sichtbar', 'nie', 'in jedem Abschnitt'], answer: 1, explain: 'Es gibt einen sichtbaren Hauptinhalt pro Seite.' },
            { type: 'input', prompt: 'Ergänze das Tag für den Seitenfuß.', code: '<___>Impressum</footer>', answer: ['footer'], explain: '<footer> ist der Fußbereich.' },
            { type: 'choice', prompt: 'Warum ist semantisches HTML sinnvoll?', options: ['Es lädt schneller', 'Es verbessert Barrierefreiheit und SEO', 'Es ersetzt CSS', 'Es ist Pflicht für Bilder'], answer: 1, explain: 'Maschinen verstehen die Struktur besser.' },
          ],
        },
        {
          title: 'Responsive Design',
          intro: {
            text: 'Mit Media Queries passt du das Layout an die Bildschirmgröße an. Der viewport-Meta-Tag ist dafür Pflicht.',
            code: '<meta name="viewport" content="width=device-width, initial-scale=1">\n\n@media (max-width: 600px) {\n  .spalten { flex-direction: column; }\n}',
          },
          exercises: [
            { type: 'input', prompt: 'Ergänze die At-Regel für Media Queries.', code: '___ (max-width: 800px) {\n  nav { display: none; }\n}', answer: ['@media'], explain: '@media leitet eine Media Query ein.' },
            { type: 'choice', prompt: 'Wann greift @media (max-width: 600px)?', options: ['ab 600px Breite', 'bis 600px Breite', 'immer', 'nur beim Drucken'], answer: 1, explain: 'max-width gilt für Breiten bis einschließlich 600px.' },
            { type: 'choice', prompt: 'Welche Einheit ist relativ zur Viewport-Breite?', options: ['px', 'vw', 'pt', 'cm'], answer: 1, explain: '1vw = 1 % der Viewport-Breite.' },
            { type: 'choice', prompt: 'Was macht max-width: 100% bei Bildern?', options: ['Bilder werden nie größer als ihr Container', 'Bilder werden immer 100px breit', 'Bilder verschwinden', 'nichts'], answer: 0, explain: 'So passen Bilder auf kleine Bildschirme.' },
          ],
        },
      ],
    },
  ],
};
