/* App catalog of the overview page — edit here, index.html renders it.

   id        stable key, also used by extract_efforts.py (APP_SOURCES)
   audience  'student' and/or 'teacher'
   maturity  1–5, decimals allowed (4.5 = level 4, halfway to 5)
   compact   true for deliberately small tools: listed as „Kleine Werkzeuge“
   url       omit for apps that are not published yet
   install   direct install link (userscript); installNote says what else
             it needs (mebis-Sync's sync needs its Python part)
   installNote  what installing needs, shown under „Details“
   includedIn   { id, note, original }: the app is also part of another
             app (by id); the tile names it, note says under „Details“ what
             that means. original: true lists it under „Eigenständige
             Original-Fassungen“ (it came first, the other app took it over)
   summary   one short sentence shown on the tile; omit if the
             description is already that short
   description  the full text, shown under „Details“
   The tile's pictogram lives in pictograms.js under the same id.     */

window.MATURITY_LEVELS = [
  { level: 1, name: 'Prototyp', text: 'Erste Alpha: Die Idee ist umgesetzt, vieles ist noch unfertig und kann sich ändern.' },
  { level: 2, name: 'Demo', text: 'Funktionsfähige Demo: Die Kernfunktionen laufen, breit getestet ist sie noch nicht.' },
  { level: 3, name: 'Erprobt', text: 'Von mehreren Personen getestet, Rückmeldungen sind eingearbeitet.' },
  { level: 4, name: 'Im Einsatz', text: 'Wird regelmäßig im Unterricht oder im Schulalltag genutzt.' },
  { level: 5, name: 'Ausgereift', text: 'Stabil und vielfach bewährt, kaum offene Punkte.' }
];

window.APPS = [
  {
    id: 'pib3',
    title: 'piB3 Roboter Steuerung',
    kind: 'Python-Bibliothek',
    audience: ['student'],
    maturity: 4.5,
    url: 'https://mamrehn.github.io/pib3/',
    summary: 'Steuert den humanoiden Roboter pib mit Python – den echten und seinen digitalen Zwilling in der Webots-Simulation.',
    description: 'Python-Bibliothek für den humanoiden Roboter pib, einen Torso mit Armen und KI-Kamera im Kopf. Sie steuert die Gelenke, berechnet die inverse Kinematik und wechselt nahtlos zwischen dem echten Roboter und seinem digitalen Zwilling in der Webots-Physiksimulation. Dazu kommen RGB- und KI-Kamera, Mikrofon und Lautsprecher (Sprache und Text-to-Speech).'
  },
  {
    id: 'flashcards',
    title: 'Flashcards',
    kind: 'Web-App',
    audience: ['student', 'teacher'],
    maturity: 5,
    url: 'https://mamrehn.github.io/flashcards/',
    summary: 'Lernkarten allein üben – oder als Live-Quiz mit der ganzen Klasse gegeneinander.',
    description: 'Lernkarten-App mit zwei Modi: „Alleine lernen“ wiederholt die Karten in wachsenden Abständen, auf Wunsch nur die falsch beantworteten oder zum Durchlesen. Bei „Wissen testen“ eröffnet die Lehrkraft einen Raum, die Klasse tritt bei und spielt ein Live-Quiz gegeneinander. Kartenstapel kommen aus der eingebauten Bibliothek oder als eigene JSON- oder ZIP-Datei, mit Freitext-, Einfach- und Mehrfachauswahl-Karten samt Erklärungen. Läuft auch offline als installierbare App.'
  },
  {
    id: 'git',
    title: 'Git Lernumgebung',
    kind: 'Web-App',
    audience: ['student'],
    maturity: 1.8,
    url: 'https://mamrehn.github.io/b3_git_webapp/',
    summary: 'Git Schritt für Schritt lernen, angeleitet und risikofrei in einer Online-Konsole.',
    description: 'Interaktive Git Lernumgebung als Web-App. Risikofreies angeleitetes Lernerlebnis in der Online Konsole.'
  },
  {
    id: 'styleguide',
    title: 'B3 Style-Guide',
    kind: 'Designsystem',
    audience: ['teacher'],
    maturity: 2.8,
    url: 'https://mamrehn.github.io/b3_it_styleguide_for_webapps/',
    summary: 'Designsystem mit Komponenten, Farben und Regeln für einheitliche Web-Apps.',
    description: 'Gemeinsame Vorlage für Lehrkräfte der B3 Berufsschule für Web-App Layout-Elemente. Einheitliches Design-System mit Komponenten, Farben und Best Practices.'
  },
  {
    id: 'netzwerkdose',
    title: 'Interaktive 3D Netzwerkverkabelung',
    kind: '3D-Lernspiel',
    audience: ['student'],
    maturity: 4.0,
    url: 'https://mamrehn.github.io/b3D/ethernet_cabeling/',
    summary: '3D-Lernspiel: Eine Netzwerkdose nach T568A richtig auflegen, mit gestuften Hilfen.',
    description: 'Interaktives 3D-Lernspiel zur korrekten Belegung einer Netzwerkdose nach dem T568A-Standard. Gestufte Hilfen unterstützen beim Erlernen der LSA-Klemmen Verkabelung.'
  },
  {
    id: 'zeugnis',
    title: 'Zeugnisbemerkungen',
    kind: 'Web-App',
    audience: ['student', 'teacher'],
    maturity: 2.8,
    url: 'https://mamrehn.github.io/zeugnis/',
    summary: 'Hilft beim Erstellen und Verwalten von Zeugnisbemerkungen.',
    description: 'Unterstützt bei der Erstellung und Verwaltung von Zeugnisinformationen. Erleichtert den Prozess für Lehrkräfte und Lernende.'
  },
  {
    id: 'vm',
    title: 'B3 Virtuelle Maschine Download',
    kind: 'Virtuelle Maschine',
    audience: ['student'],
    maturity: 5,
    compact: true,
    url: 'https://mamrehn.github.io/b3_vm_download/',
    summary: 'Fertig eingerichtete Lubuntu-VM mit allen Programmen für den Unterricht.',
    description: 'Vorinstallierte Lubuntu Linux VM mit allen notwendigen Anwendungen (VS Code mit Extensions, git, docker, webserver, mariadb, ROS, webots, ...).'
  },
  {
    id: 'dashboard',
    title: 'Dashboard für Prüfungen',
    kind: 'Web-App',
    audience: ['teacher'],
    maturity: 5,
    url: 'https://mamrehn.github.io/dashboard/',
    includedIn: {
      id: 'webuntis-helfer',
      original: true,
      note: 'Auch im Userscript WeBuntis enthalten, als Prüfungs-Dashboard mit Restzeit und Nachteilsausgleich aus WebUntis. Die eigenständige Web-App läuft weiterhin ohne Installation im Browser.'
    },
    summary: 'Zentraler Überblick für Lehrkräfte während einer Prüfung.',
    description: 'Ein zentrales Dashboard für Lehrkräfte zum Überblick für die Schülerinnen und Schüler während einer Prüfung.'
  },
  {
    id: 'mebis-sync',
    title: 'mebis-Sync',
    kind: 'Python-Werkzeuge und Userscript',
    audience: ['teacher'],
    maturity: 4.0,
    url: 'https://github.com/B3-AWP/b3_enhance_mebis',
    install: 'https://github.com/B3-AWP/b3_enhance_mebis/raw/refs/heads/main/sync/mebis-git-sync.user.js',
    installNote: 'Mit Violentmonkey oder Tampermonkey, angemeldet bei GitHub (privates Repository). Notenspiegel und Ausdruck laufen allein im Browser; für den Abgleich mit dem Kursordner braucht es zusätzlich die Python-Werkzeuge (serve.py).',
    summary: 'Kursinhalte als Markdown in git pflegen und mit mebis in beide Richtungen abgleichen.',
    description: 'Kursinhalte liegen versioniert in git in einem lokalen Kursordner, unterrichtet wird auf der ByCS-Lernplattform (Moodle 5.x) – und dort manchmal auch schnell nachgebessert. Du schreibst Markdown, die Werkzeuge erzeugen daraus HTML-Fragmente, und ein Userscript im Browser hält beide Seiten synchron: Lokale Änderungen landen in den Aktivitäten, Änderungen in mebis fließen zurück ins Markdown, und wo sich beides geändert hat, fragt es nach – mit einem Diff vor jedem Schreiben. Außerdem zeigt es in der Auswertung eines Tests den Notenspiegel nach IHK-Schlüssel und druckt die Quizabgaben einer Klasse samt Note direkt aus mebis („Ausdruck“), als PDF für alle oder eines pro Person. Mit dem HedgeDoc-Helfer sichert es die Mitschriften einer Klasse als Seiten ihres mebis-Buchs.'
  },
  {
    id: 'mebis-quiz-pdf',
    title: 'mebis-Quiz → PDF',
    kind: 'Python-Werkzeug',
    audience: ['teacher'],
    maturity: 4.0,
    url: 'https://github.com/B3-AWP/print_mebis_quiz_results',
    includedIn: {
      id: 'mebis-sync',
      original: true,
      note: 'Inzwischen im Userscript von mebis-Sync enthalten: „Ausdruck“ auf der Notenspiegel-Karte druckt die Abgaben direkt aus mebis, ohne ZIP-Export und ohne Python. Das eigenständige Skript ist daher normalerweise nicht mehr nötig.'
    },
    summary: 'Macht aus mebis-Quizabgaben druckfertige PDFs mit Note nach IHK-Schlüssel.',
    description: 'Wandelt einen mebis-ZIP-Export mit Quiz-Abgaben (Abgabe*.html) in druckfertige PDFs um: zwei A4-Seiten pro Querformat-Blatt, Notenkasten nach IHK-Schlüssel und Punkteliste zum Einfügen in Excel.'
  },
  {
    id: 'webuntis-helfer',
    title: 'WeBuntis',
    kind: 'Userscript',
    audience: ['teacher'],
    maturity: 3.5,
    url: 'https://github.com/B3-AWP/b3_enhance_webuntis',
    install: 'https://github.com/B3-AWP/b3_enhance_webuntis/raw/refs/heads/main/webuntis-helper.user.js',
    installNote: 'Mit Violentmonkey oder Tampermonkey, angemeldet bei GitHub (privates Repository).',
    summary: 'Lehrstoff ausfüllen, Klassen im Blick behalten und Prüfungen planen – direkt in WebUntis.',
    description: 'Das Pflaster unten rechts in WebUntis öffnet WeBuntis; bunt wird es, sobald die Maus darauf zeigt. Lehrstoff: Jahresübersicht aller deiner Kurse, Vorschläge aus den anderen Klassen des Kurses, dem Kursplan (aus mebis importierbar) und dem Vorjahr, (halb-)automatisches Ausfüllen offener Stunden mit Rückgängig-Funktion. Klassen: eine Anwesenheitstabelle pro Klasse mit Fehltagen, Verspätungen, fehlenden Attesten und Hinweisen auf auffällige Fehlzeitenmuster, Export für Excel und die ASV, eine Frühwarnung vor dem Notenschluss, der Block-Check für Beginn und Ende jedes Schulblocks und Gesprächsbögen zum Ausdrucken. Erinnerungen gehen über den ByCS-Messenger (jeder Chat ist vorausgefüllt, du drückst nur noch Enter), Mitteilungen an den Ausbildungsbetrieb über dein E-Mail-Programm. Prüfungen: ein Prüfungsplan, der Kurzarbeiten und Schulaufgaben jeder Klasse bis zum Notenschluss prüft und Termine vorschlägt, Nachschreiben mit Terminvorschlägen, eine Sitzordnung, die übliche Sitznachbarn trennt und an der Tafel erscheint, und das Prüfungs-Dashboard mit Restzeit und Nachteilsausgleich. Dazu das Stundenkonto mit den Plus- und Minusstunden des Schuljahres und die Termine der Schulleitung in deinem Stundenplan. Frühere Schuljahre bleiben erhalten, auch wenn WebUntis sie nicht mehr anbietet, und lassen sich als .ics-Datei sichern und wieder einlesen. Meldet, wenn auf GitHub eine neue Version bereitsteht.'
  },
  {
    id: 'webuntis-raeume',
    title: 'WebUntis Räume für Gruppenarbeit',
    kind: 'Userscript',
    audience: ['teacher'],
    maturity: 5,
    url: 'https://github.com/B3-AWP/b3_enhance_webuntis',
    install: 'https://github.com/B3-AWP/b3_enhance_webuntis/raw/refs/heads/main/webuntis-room-labels.user.js',
    installNote: 'Mit Violentmonkey oder Tampermonkey, angemeldet bei GitHub (privates Repository).',
    summary: 'Zeigt bei der Raumbuchung in WebUntis, welche freien Räume sich für eine Kleingruppe eignen.',
    description: 'Für Gruppenarbeit im eigenen Raum: Auf der Seite zur Raumbuchung in WebUntis siehst du sofort, wo eine Kleingruppe von Lernenden selbstständig arbeiten kann – still oder im Gespräch. Geeignete Räume, die zur gewählten Zeit frei sind, bekommen „★ geeignet“ und stehen oben in der Liste; belegte und ungeeignete Räume treten zurück.'
  },
  {
    id: 'hedgedoc-helfer',
    title: 'HedgeDoc-Helfer',
    kind: 'Userscript',
    audience: ['teacher'],
    maturity: 3.8,
    url: 'https://github.com/B3-AWP/b3_enhance_webuntis',
    install: 'https://github.com/B3-AWP/b3_enhance_webuntis/raw/refs/heads/main/hedgedoc-helper.user.js',
    installNote: 'Mit Violentmonkey oder Tampermonkey, angemeldet bei GitHub (privates Repository). Nur die Lehrkraft installiert es. Für das Sichern in mebis zusätzlich serve.py aus mebis-Sync.',
    summary: 'Zeigt in HedgeDoc, wer in einem gemeinsamen Klassenkonto was geschrieben hat – mit Rückgängig, Sperre und Schutz vor Vandalismus.',
    description: 'Schreibt eine Klasse mit einem gemeinsamen Konto in HedgeDoc (ip-generation.de), kann HedgeDoc die Lernenden nicht unterscheiden. Mit diesem Userscript sieht die Lehrkraft es trotzdem; die Lernenden installieren nichts. Jede Verbindung wird zu einer Person mit eigener Farbe, benannt per Klick oder über „!ich Vorname“ in einer eigenen Zeile. Jede Aktion lässt sich auch später zurücknehmen und wiederherstellen, ohne dass verloren geht, was andere seitdem geschrieben haben; haben andere im selben Text weitergeschrieben, zeigt eine Vorschau beide Möglichkeiten. Einzelne lassen sich für Sekunden oder länger sperren, die ganze Klasse lässt sich anhalten, bis du sie freigibst. Geschützt werden fremder Text, gesperrte Adressen wie giphy.com, große Einfügungen und Schimpfwörter. Bilder bleiben erlaubt und stehen mit Vorschau in einer eigenen Liste, auf Wunsch erst nach deiner Freigabe. Neue Knöpfe in der Werkzeugleiste des Editors fügen nummerierte Aufgaben, Abschnitte je Name oder Gruppe, Tabellen, Kästen, aufklappbare Lösungen und eigene Vorlagen ein. Auf Wunsch arbeitet es mit serve.py aus mebis-Sync zusammen: Die Mitschrift einer Stunde wird dann zu einer Seite im mebis-Buch der Klasse, auf Wunsch automatisch, sobald niemand mehr tippt. Ohne diese Anbindung bleibt alles im Browser der Lehrkraft.'
  },
  {
    id: 'oncoo-sortierer',
    title: 'Oncoo KI-Karten-Sortierer',
    kind: 'Userscript',
    audience: ['teacher'],
    maturity: 3.2,
    url: 'https://github.com/mamrehn/Oncoo-KI-Karten-Sortierer',
    install: 'https://github.com/mamrehn/Oncoo-KI-Karten-Sortierer/raw/refs/heads/main/oncoo_cards_sort.user.js',
    installNote: 'Mit Tampermonkey in Chrome oder Edge (WebGPU für die KI im Browser), angemeldet bei GitHub (privates Repository). Wahlweise rechnet ein lokales Ollama.',
    summary: 'Ordnet die Karten einer Oncoo-Kartenabfrage per KI zu Gruppen – wie an einer Pinnwand, schon während die Klasse noch schreibt.',
    description: 'Bei einer Kartenabfrage in Oncoo gruppiert eine KI die Karten der Klasse thematisch: je Gruppe eine Spalte unter einer echten Oncoo-Überschrift, gespeichert in Oncoo und damit auch im Beamer-Bild und im PNG-Export zu sehen. Die KI läuft im Browser (Gemma 4, einmal geladen und dann gespeichert) oder über ein lokales Ollama; nichts geht in eine Cloud. Schon während die Klasse schreibt, sortiert sie im Hintergrund vor, sodass der Klick auf „Karten sortieren“ nur noch Sekunden dauert. Die Fragestellung der Abfrage und eigene Kategorien lenken die Gruppen, fast gleiche Karten landen nebeneinander, und „Rückgängig“ nimmt die letzte Sortierung samt neuer Überschriften zurück.'
  },
  {
    id: 'vm-config',
    title: 'B3 VM Bauanleitung',
    kind: 'Bash-Skripte',
    audience: ['teacher'],
    maturity: 4.1,
    url: 'https://github.com/B3-AWP/vm_config',
    summary: 'Baut, aktualisiert und verpackt die Unterrichts-VM für die Lernenden – vom Host aus, vollautomatisch.',
    description: 'Alle Befehle, aus denen die B3 Virtuelle Maschine entsteht, mit Erklärungen: Lubuntu aufsetzen, verschlanken, für die Auslieferung vorbereiten und als stärker komprimierte .ova exportieren. Ein Update läuft vom Host aus ohne Eingriff in der VM: Snapshot, Systempakete, Kursmaterial und Container, auf Wunsch gleich bis zur neuen .ova. In der VM selbst aktualisieren sich Kursmaterial und System nach jeder Anmeldung im Hintergrund, ohne Passwortabfragen. Version und Hintergrundbild jeder Ausgabe kommen aus einer Datei, Messungen zu den Entscheidungen liegen bei.'
  },
  {
    id: 'subnetting',
    title: 'B3 IPv4 Subnet Rechner',
    kind: 'Web-App',
    audience: ['student'],
    maturity: 5,
    compact: true,
    url: 'https://mamrehn.github.io/b3_ipv4_subnetting/',
    summary: 'IPv4-Subnetting interaktiv üben und nachrechnen.',
    description: 'Interaktive Web-App zum Erlernen von IPv4 Subnetting-Konzepten. Wird im FU-IT Unterricht (Fachunterricht IT) eingesetzt zur Vermittlung von Netzwerktechnik.'
  },
  {
    id: 'berufsschulpflicht',
    title: 'Berufsschulpflicht Check für Religion / Ethik / +R',
    kind: 'Web-App',
    audience: ['student', 'teacher'],
    maturity: 5,
    compact: true,
    url: 'https://mamrehn.github.io/b3_rel_eth_pr/',
    summary: 'Prüft Berufsschulpflicht und Befreiung von Religion/Ethik in Bayern.',
    description: 'Prüfung der Berufsschulpflicht und Religion/Ethik-Befreiung für Bayern.'
  },
  {
    id: 'notenrechner',
    title: 'Notenrechner',
    kind: 'Web-App',
    audience: ['student', 'teacher'],
    maturity: 5,
    compact: true,
    url: 'https://mamrehn.github.io/notenrechner/',
    includedIn: {
      id: 'mebis-sync',
      original: true,
      note: 'Der Teil für Lehrkräfte steckt auch im Userscript von mebis-Sync: Die Karte „Notenspiegel“ in der Auswertung eines Tests rechnet mit dem IHK-Schlüssel, zeigt Notenspiegel und Statistik und holt die Punkte direkt aus mebis. Für Lernende und Rechnungen ohne mebis bleibt der eigenständige Notenrechner.'
    },
    summary: 'Der IHK-Notenschlüssel für jede Höchstpunktzahl: Notengrenzen, Note und Dezimalnote zu jeder Punktzahl – auch aus mebis.',
    description: 'Rechnet den 100-Punkte-Schlüssel der IHK (§ 24 der Musterprüfungsordnung) auf jede Höchstpunktzahl um. Die Tabelle zeigt für jede Note den Punkt- und Prozentbereich, wahlweise in halben oder ganzen Punkten oder auf 0,01 genau wie in mebis; Zusatzpunkte verlängern nur „sehr gut“ nach oben. Zu einer erreichten Punktzahl, auch mit Nachkommastellen, nennt die Seite Note, Prozent und Dezimalnote, ohne Ampelfarben. Das Ergebnis lässt sich als Text kopieren, als Link teilen oder mit dem Titel der Prüfung ausdrucken. Für Lehrkräfte: „Punkte zusammenzählen“ addiert die Punkte je Aufgabe für jede Person, meldet fehlende Aufgaben und unmögliche Werte und zeigt Summe und Note. „Klasse auswerten“ nimmt eine Liste von Punkten ohne Namen, etwa direkt aus Excel, zeigt Notenspiegel und Durchschnitt und gibt die Noten im selben Layout zurück. Alles läuft im Browser, nichts wird hochgeladen.'
  },
  {
    id: 'diffiefellows',
    title: 'DiffieFellows',
    kind: 'Web-App',
    audience: ['student'],
    maturity: 5,
    compact: true,
    url: 'https://mamrehn.github.io/diffiefellows/',
    summary: 'Simuliert einen Man-in-the-Middle-Angriff per „Evil Twin“ im WLAN: gleiche Adresse, doch die halbe Klasse bekommt ein anderes PDF.',
    description: 'Simulation eines Man-in-the-Middle-Angriffs über einen „Evil Twin“ im WLAN: Alle rufen dieselbe Adresse auf und laden die „Speisekarte“ als PDF herunter – doch die Hälfte der Klasse erhält eine andere Datei als der Rest. Welche ein Gerät bekommt, entscheidet ein Fingerabdruck des Browsers; beim erneuten Laden bleibt es dieselbe.'
  },
  {
    id: 'work-tracker',
    title: 'Git Work Time Tracker',
    kind: 'Python-Werkzeug',
    audience: ['teacher'],
    maturity: 4,
    compact: true,
    url: 'https://github.com/mamrehn/work_tracker',
    summary: 'Schätzt die Arbeitszeit pro Repository aus der Git-Historie und verkleinert auf Wunsch die .git-Ordner.',
    description: 'Python-Tool zur Analyse von Git-Commit-Historien und Schätzung der Arbeitszeit pro Repository. Erkennt automatisch Arbeitsstreaks und unterstützt Datums- und Benutzerfilterung. Kann außerdem die .git-Ordner aller Repositories eines Ordners verkleinern; ein Probelauf zeigt vorher, wie viel Platz frei wird.'
  },
  {
    id: 'timers',
    title: 'Multi-Prüfung Zeitwächter',
    kind: 'Web-App',
    audience: ['teacher'],
    maturity: 2.0,
    compact: true,
    url: 'https://b3-awp.github.io/timers/',
    summary: 'Mehrere Prüfungs-Timer gleichzeitig im Blick behalten.',
    description: 'React Web-App zur Verwaltung mehrerer Timer für gleichzeitige Prüfungen. Ähnlich dem Prüfungs-Dashboard, aber fokussiert auf mehrere unterschiedliche Zeitanzeigen – ohne Notizen für die zu Prüfenden.'
  },
  {
    id: 'background-removal-scaler',
    title: 'Background Removal Scaler',
    kind: 'Web-App und Python-Skript',
    audience: ['student', 'teacher'],
    maturity: 5,
    compact: true,
    url: 'https://mamrehn.github.io/background-removal-scaler/',
    summary: 'Überträgt den Freisteller eines Online-Dienstes auf dein Originalfoto in voller Auflösung.',
    description: 'Im Internet entfernen viele Dienste den Hintergrund eines Fotos mit einem Klick – liefern das Ergebnis aber oft nur in verkleinerter Auflösung. Diese App holt die volle Auflösung zurück: Du legst dein Originalfoto und den kleinen Freisteller ab, sie überträgt dessen Transparenz auf das Original und speichert ein verlustfreies PNG. Die Kanten schmiegen sich dabei an die Konturen des Fotos an, die Deckkraft des Hintergrunds ist einstellbar, und auf Wunsch entsteht ein JPEG, WebP oder AVIF vor einer Farbe deiner Wahl. Alles läuft im Browser, kein Bild wird hochgeladen. Ein Python-Skript liefert auf der Kommandozeile pixelgenau dasselbe Ergebnis.'
  },
  {
    id: 'zoomout',
    title: 'ZoomOut',
    kind: 'Web-App',
    audience: ['student', 'teacher'],
    maturity: 1.9,
    summary: 'Lies einen Text quer – durch seine Zusammenfassungen: zehn Stufen vom Original bis zu einem Wort, du wählst die passende.',
    description: 'Statt einen langen Text nur zu überfliegen, liest du ihn quer: durch seine Zusammenfassungen. Aus einem Artikel, einem Bericht oder eigenen Notizen schreibt eine KI neun immer kürzere Fassungen bis hinunter zu „Ein Wort“, jede eine Zusammenfassung des Originals selbst, nie einer anderen Zusammenfassung. So wählst du die Stufe, die zu diesem Text und zu dir passt, und wechselst jederzeit per Drehregler oder Wischgeste; je kürzer der Text, desto größer die Schrift. Die Stufen sind miteinander verknüpft: Jeder Absatz behält seine Farbe bis in die Stichpunkte, zeigst du auf einen Satz, siehst du, woher er stammt oder was aus ihm wurde, und die Leiter-Ansicht zeigt alle Stufen nebeneinander. Rechnen kann ein lokales Ollama, der Browser selbst oder die Groq-Cloud mit eigenem Schlüssel.'
  },
  {
    id: 'dual-llm',
    title: 'Interaktives Lernsystem mit lokalem Dual-LLM',
    kind: 'KI-Lernsystem',
    audience: ['student', 'teacher'],
    maturity: 2.2,
    summary: 'Lernen im Gespräch mit lokalen Sprachmodellen – ohne Cloud.',
    description: 'Simulierte Gespräche mit einem interaktiven Lernsystem mit lokalen Sprachmodellen für personalisiertes, datenschutzkonformes Lernen ohne Cloud-Anbindung.'
  },
  {
    id: 'coode-vibes',
    title: 'Coode Vibes',
    kind: 'Lernumgebung',
    audience: ['student'],
    maturity: 1,
    summary: 'Spielerischer Einstieg ins Programmieren mit Vibe Coding.',
    description: 'Vibe Coding Lernumgebung für einen spielerischen Einstieg in die Programmierung mittels modernem Vibe Coding.'
  }
];
