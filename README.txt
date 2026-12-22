MIDNIGHT HAVEN – Secrets & Society · Version 0.15.0

UPDATE VON 0.14.0
1. Vor dem Update in Optionen > Datensicherung alle Spielstände exportieren.
2. ZIP auf dem iPhone entpacken. Alle enthaltenen Dateien (nicht die ZIP)
   direkt in das bisherige Hauptverzeichnis deines GitHub-Repositories laden;
   vorhandene Dateien ersetzen. README.txt ist optional. Unveränderte
   Dateien und Ordner nicht löschen! Dieses Paket ist ein Delta-Update
   und benötigt die vollständige Version 0.14.0.
3. Auf den Abschluss der GitHub-Pages-Veröffentlichung warten.
4. Bestehende Homescreen-App öffnen: Optionen > Update > Update suchen,
   dann Update 0.15.0 installieren. Eine neue Verknüpfung ist nicht nötig.
5. Version im Update-Bereich prüfen; Spielstand wie gewohnt öffnen.
   Bei unvollständiger Veröffentlichung wartet der Service Worker auf
   alle passenden Dateien. Erneut suchen, sobald Pages aktualisiert ist.

NEU
- Stadt > Stadtviertel: Volkov Manor, Velvet Lounge, Ravenwood Market und
  Wohnviertel. Die alte Karte bleibt unter Ravenwood verfügbar.
- Private Besuche: bekannte Bewohner mit ausreichend Vertrauen oder
  ausgezogene erwachsene Kinder können dich auf Anfrage einladen.
- Einkauf von Zutaten (9–19 Uhr), vier Rezepte und Vorratshaltung.
  Die einfache Mahlzeit bleibt freiwillig als bisherige 5-Euro-Option.
- Stadt > Stadtleben & Veranstaltungen: Bewohner-Beziehungen, Nachrichten,
  wechselnde Treffen, Freundschaften und Meinungsverschiedenheiten.
  Nicole lernt Elias kennen; ihr eigenes Liebesleben entwickelt sich über
  Spieltage. Bewohner können geplante Verabredungen gelegentlich verschieben.
- Saisonale Feste: Herbstfest, Maskenball, Wintermarkt, Blütenfest, Sommerfest;
  Einladungen im Stadtleben und Handy > Verabredungen. Zeit und Ort beachten.
- Gesprächsmöglichkeiten zu Alltag, Erinnerungen, Zukunft und Familie.
  Persönliche Themen setzen Vertrauen voraus; Wiederholungen sind begrenzt.
- Baby im Cottage/Kinderzimmer auf den Arm nehmen, mit ihm laufen und
  wieder ablegen. Gemeinsames Essen und Übernachten bei anwesendem Partner.
- Wetter- und Beleuchtungseffekte, sanfte Musik optional unter Optionen >
  Spiel. Musik muss nach Neustart wieder aktiv eingeschaltet werden.
- Journal > Geschichte: Kapitel IV Behind Closed Doors, V A Dangerous Truth,
  VI Blood & Loyalty nach Abschluss des vorherigen Kapitels. Insgesamt
  15 Ermittlungen, Ortswechsel, 2 Spieltage zwischen Spuren, 1 Spieltag
  vor jeder Kapitelentscheidung (mindestens 27 Spieltage insgesamt).
  Die Entscheidungen verändern Ansehen, Loyalität und Wahrheitsaufklärung,
  späteren Gesprächsstoff und Kapitel-Einstiege. Freies Spiel danach.

GRENZEN UND TESTS
- Eigenständige Bewohneraktivitäten sind regelbasiert, nicht frei simuliert.
  Elias ist vorerst eine erzählte Figur, kein begehbarer NPC.
- Private Wohnungen teilen eine Illustration. Keine individuellen Grundrisse.
- Festillustrationen und Wetter-/Farbüberlagerungen ergänzen die bestehenden
  Karten; keine vollständig neu gezeichnete Landschaft je Jahreszeit.
  Keine separaten exklusiven Fest-Outfits.
- Essen/Schlafen: animierte Paarillustrationen pro Romanzenfigur; kein
  vollwertiges Skelett-Animationssystem. Baby als sichtbare Figur im Arm.
- Musik ist eine optionale, leise synthetische Tonfolge; keine aufgenommenen
  Umgebungsgeräusche. Dialoge sind handgeschrieben, nicht KI-generiert.
- Automatisierte JavaScript- und Canvas-Tests für alte Pfade sowie neue
  Rezepte, Besuch, Dialog, Fest, Terminanpassung, Tragen, Ehealltag,
  Spielstandmigration und alle 15 Ermittlungen erfolgreich. Reale
  iPhone-Safari-Touch-, Audio- und Offline-Installation noch zu testen.

Weitere frühere Versionshinweise folgen.

MIDNIGHT HAVEN – Living Generations · Version 0.14.0
Die aktuellen Update-Hinweise stehen am Ende.

MIDNIGHT HAVEN – As Time Goes By · Version 0.13.0
Aktuelle Installations- und Update-Hinweise am Ende dieser Datei.

MIDNIGHT HAVEN – A New Beginning · Version 0.12.0
Aktuelle Installations- und Update-Hinweise am Ende dieser Datei.

MIDNIGHT HAVEN – Natural Movement · Version 0.7.2
Aktuelle Installations- und Update-Hinweise am Ende dieser Datei.

MIDNIGHT HAVEN – Dark Elegance Details · Version 0.7.1
Aktuelle Installations- und Update-Hinweise am Ende dieser Datei.

MIDNIGHT HAVEN – Ravenwood in Dark Elegance · Version 0.7.0
Aktuelle Installations- und Update-Hinweise am Ende dieser Datei.

MIDNIGHT HAVEN – Visual Identity · Version 0.6.0
Aktuelle Installations- und Update-Hinweise am Ende dieser Datei.

MIDNIGHT HAVEN – Between the Lines · Version 0.4.1
Aktuelle Installations- und Update-Hinweise am Ende dieser Datei.

MIDNIGHT HAVEN – Living Ravenwood · Version 0.4.0
Aktuelle Installations- und Update-Hinweise am Ende dieser Datei.

MIDNIGHT HAVEN 0.1 – Welcome to Ravenwood
Erster eigener spielbarer Prototyp · Deutsch · Version 0.2.0

INSTALLATION AUF DEM IPHONE (PWA)
1. ZIP entpacken. Alle Dateien im Ordner Midnight-Haven-0.1 zusammenlassen.
2. Auf einem HTTPS-Host veröffentlichen (z. B. GitHub Pages, wie OurTime).
   In einem neuen Repository die Dateien index.html, style.css, world.js,
   game.js, manifest.webmanifest, sw.js und beide Icons direkt ins
   Hauptverzeichnis hochladen. README.txt ist optional.
3. Im Repository Settings > Pages, Deploy from a branch, main / (root)
   wählen und speichern. Sobald veröffentlicht, die Pages-URL öffnen.
   Nicht die ZIP oder die GitHub-Codeansicht öffnen.
4. Safari: Teilen > Zum Home-Bildschirm > Hinzufügen.
5. App einmal vollständig online öffnen. Danach sollte sie per Service
   Worker auch ohne Netz starten. Teste dies in Flugmodus. Lokale Dateien
   (file://) sind nicht als vollwertige PWA installierbar.

SPIELEN
- Drei unabhängige Spielplätze und Charaktererstellung.
- Karte: Cottage, Marktplatz, Buchladen, Café. Tippe auf die Karte oder
  die Ortsbuttons. Im Raum tippe auf Boden, Möbel oder goldene Punkte.
  Interaktionsbuttons führen ebenfalls zur Position; nach Ankunft Aktion wählen.
- Cottage: essen, duschen, lesen, ausruhen, schlafen.
- Buchladen: öffnen, 10 Bücher für 30 Euro zukaufen, Kunden manuell bedienen.
  Jede Bedienung verkauft 1–3 Bücher zu je 9 Euro. Keine laufenden Mietkosten.
- Marktplatz: Sophie und Nikolai sprechen; Café: Sophie und Verpflegung.
  Antworten beeinflussen Beziehungspunkte. Erste Begegnungen landen im Journal.
- Spielzeit läuft nur im Vordergrund; Standard 20 Spielminuten pro realer Minute;
  Tempo in Optionen, Pause oben. Dialog/Optionen pausieren, Aktionen verbrauchen
  bewusst Spielzeit. Schlaf springt nächsten Morgen.
- HUD: Bedürfnisse, Wetter, Kalenderzeit, Vermögen. Saisonlabel folgt Datum;
  Nacht abdunkelt Szenen. Wetter ist zunächst nur ein einfacher Kalenderzustand.
- Profil: Eigenschaften, EP, Beziehungen, Fundstücke. Journal: automatische
  Erinnerungen und eigene Einträge.
- Speicher: automatisch im selben Browserkontext und unter derselben URL.
  Optionen > Alle Spielstände exportieren (JSON). Sichere diese Datei regelmäßig.
  Import ersetzt nach Rückfrage alle drei Spielplätze. Safari-/iOS-Daten können
  gelöscht werden oder in anderem Browserkontext nicht verfügbar sein.

NOCH NICHT ENTHALTEN
Ausgearbeitete cineastische realistische Porträts (aktuell eigene stilisierte
Canvas-Porträts), hochwertige saisonale Grafiken und Animationen, Audio,
vollständige Dark-Romance-Geschichte, autonomes NPC-Verhalten, Rivalinnen,
Nachrichten/Handy, Geschenke, Familienleben, Alterung, Haustiere, Kleidung,
Einrichtung, Immobilien, vollständige Fähigkeiten und zufällige Ereignisse.
Charakter-Hintergrund und Persönlichkeit werden gespeichert; besondere
Dialogoptionen daraus sind noch nicht umgesetzt. Keine automatische Verkäufe
ohne Bedienung. Keine echten Käufe, keine Online-Synchronisierung.
Es handelt sich um eine spielbare Grundlage, nicht um das fertige Spiel.

ENTWICKLUNG
Keine Abhängigkeiten, kein Backend; Canvas, HTML, CSS, JS, Service Worker.
Spielstandschema 1, Speicher-Key midnight-haven:saves:v1.
Für lokale Tests: im Ordner python3 -m http.server 8000, dann
http://localhost:8000 im Browser aufrufen.

UPDATE 0.1.1
- Kompakter Start, Spielansicht und Stadtkarte; Interaktionsliste als Kurzmenü.
- Buchladenstatus und Öffnen/Schließen direkt am Ort; Details auf Abruf.
- Vorgeschichten werden bei Auswahl erklärt und im Profil angezeigt.
- Spielstandschema und Speicher-Key bleiben gleich; vor Update Sicherung
  exportieren und die Dateien im gleichen GitHub-Repository ersetzen.

UPDATE 0.2 – Bound by Shadows
- Die realistischen Porträts der vier Figuren sind im Paket enthalten.
  Alle Spielgrafiken funktionieren offline. Die begehbaren Schauplätze bleiben
  Canvas-Illustrationen mit zusätzlichen Details, Lichteffekten und Texturen.
- Dimitri am Marktplatz, Alexander im Café. Gespräche und Antworten ändern
  Zuneigung, Vertrauen und Respekt. Beide sind erwachsene Figuren.
- Handy: Kontaktliste; nach dem ersten Treffen werden Nachrichten im Abstand
  von 10 bis 140 Spielminuten freigeschaltet. Antworten sind freiwillig.
- Journal > Kapitel 1: Nikolais Brief öffnen, altes Regal im Buchladen
  untersuchen und entscheiden, wem man vertraut. Kapitel 2 folgt später.
- Zufallsereignisse beim Ortswechsel, höchstens eines pro Spieltag; eine
  ausstehende Begegnung kann über die Spielansicht geöffnet werden.
- Speicher-Key und Schema 1 bleiben kompatibel. Alte Spielstände bekommen
  die neuen Felder automatisch. Vor dem Update trotzdem exportieren.
- Alle Dateien in dasselbe GitHub-Repository und denselben Ordner hochladen,
  auch die neue content.js und portraits.png. Bei alter Ansicht App schließen,
  online neu öffnen und im Startmenü die Versionsnummer 0.2 kontrollieren.
- Die Romance-Story ist noch ein regelbasiertes erstes Kapitel; autonome NPC-
  Tagesabläufe, echte Verabredungsplanung, Familie, Kleiderschrank, Haustiere,
  vollständige dynamische Beziehungen und weitere Kapitel fehlen noch.
- Bestimmte Eigenschaften (Empathisch, Willensstark, Schlagfertig,
  Romantisch) schalten zusätzliche Dialogantworten bei einzelnen Bewohnern
  frei. Die vollständige Hintergrundgeschichte pro Charakter folgt später.

UPDATE 0.2.1
- Nikolai Volkov heißt jetzt Mikhail Volkov. Neues raues, tätowiertes Porträt.
- Sophie Bennett heißt jetzt Nicole Bennett und ist blond.
- Neue Namen in Dialogen, Karte, Beziehungen, Journal und Handy.
  Alte Spielstände übernehmen die Beziehungswerte und Nachrichten automatisch.
  Eigene Tagebuchnotizen bleiben unverändert.
- Filigrane einheitliche Roségold-Icons für Navigation, Bedürfnisse,
  Wetter und Pause. Spiellogik und Bewegung bleiben unverändert.
- Alle Dateien in dasselbe GitHub-Repository laden; neu: portraits-021.png.
  Die alte portraits.png bleibt für Dimitri und Alexander weiterhin nötig.

UPDATE 0.2.2
- Kompakte Begegnung: Porträt und Name nebeneinander, Antwortmöglichkeiten
  darunter. Auf das Porträt tippen, um es jederzeit größer zu sehen.
- Handy: Neueste Nachrichten erscheinen automatisch im sichtbaren Verlauf;
  Kopfzeile und Antwortmöglichkeiten bleiben fest, nur der Verlauf scrollt.
  Bei mehreren offenen Nachrichten über „Andere Nachricht“ wechseln.
- Nummerntausch ist freiwillig: nach einer freundlichen Begegnung wird gefragt,
  noch kein Kontakt und keine Nachricht vor Zustimmung. „Vielleicht später“
  ermöglicht eine spätere Anfrage, „Nein, danke“ unterdrückt weitere automatische
  Angebote; man kann selbst bei einer weiteren Begegnung danach fragen.
  Ablehnung verändert keine Beziehungswerte. Erste Nachricht erst nach Spielzeit.
- Vorhandene Kontakte/Nachrichten aus 0.2.1 bleiben erhalten; neue Bewohner
  müssen separat zustimmen. Alle anderen Spielfunktionen bleiben erhalten.

UPDATE 0.2.3 – App-Update
- Optionen > App-Update > Update suchen. Auch im Startmenü verfügbar.
- Wenn eine neuere Version auf GitHub Pages bereitsteht, auf „Update
  installieren“ tippen. Vorher wird gespeichert; die App lädt sich im
  bestehenden Home-Screen-Fenster neu und öffnet den gewählten Spielstand.
- Falls die Prüfung fehlschlägt, Internetverbindung prüfen und warten, bis
  GitHub Pages veröffentlicht hat. Die bisherige Version bleibt spielbar.
- Cache und Spielstände sind getrennt. Es werden nur veraltete Ressourcen
  dieser App entfernt, keine lokalen Spielstände.
- Einmalig muss 0.2.3 selbst noch geladen werden: Home-Screen-App vollständig
  schließen und online erneut öffnen. Wenn der bisherige Stand bestehen bleibt,
  bitte erst Sicherung exportieren. Danach gegebenenfalls wie bisher installieren.
- Wichtig für zukünftige Updates: immer alle Dateien inklusive update.js,
  sw.js, index.html und version.json ersetzen, Version erhöhen und version.json
  mit SHA-256-Prüfsummen für alle dort gelisteten Dateien neu erzeugen.
  Der Service Worker aktiviert nur einen vollständig geprüften Dateisatz.

UPDATE 0.3.0 – Schatten der Vergangenheit
- Alle vier Kontakte können nach freiwilligem Nummerntausch und etwas
  Bekanntschaft eine Einladung senden. Einladungen im Handy ansehen,
  annehmen, verschieben oder ablehnen. Über den Chat-Button "Treffen"
  kannst du selbst einen Termin auswählen. Nicole ist eine Freundschaft.
- Termine haben einen Ort und eine konkrete Spielzeit. Am Ort erscheint
  ein Treffen-Button. Bei früher Ankunft kannst du bis zum Termin warten;
  bis 45 Spielminuten nach Terminbeginn bleibt das Treffen möglich.
  Termine sind verschiebbar/absagbar. Kein Beziehungsverlust bei Absage.
- Gespräche bei Treffen ändern Freundschaft, Vertrauen und ggf. Anziehung;
  keine automatische feste Partnerschaft. Erinnerungen landen im Journal.
- Der Ravenwood-See ist auf der Karte erreichbar, mit Uferbank und Gedenktafel.
- Nach Kapitel 1 im Journal Kapitel 2 starten. Folge den Hinweisen. Die
  Entscheidung am Ende wird gespeichert; Kapitel 3 folgt später.
- Noch nicht enthalten: komplexe NPC-Tagesabläufe, Rivalinnen, Familienleben,
  Alterung, Haustiere, Kleidung, Geschenke/Fotos, weitere Immobilien,
  vollständige freie Romanzen, Hauptgeschichte und Endgame. Treffen haben
  zunächst pro Figur eine ausgearbeitete Gesprächsszene.
- Alte Spielstände bleiben kompatibel; Sicherung vor dem Update empfohlen.
- UPDATE: ZIP entpacken und ALLE enthaltenen Dateien (inkl. social.js,
  sw.js, version.json) in denselben GitHub-Pages-Ordner hochladen. Veröffentlichung
  abwarten. In der installierten 0.2.3 App: Optionen > App-Update >
  Update suchen > Update 0.3.0 installieren. Nicht vom Home-Bildschirm löschen.

UPDATE 0.4.0 – Living Ravenwood
- Die vier bekannten Bewohner haben eigene Tagesabläufe. Morgens sind
  Nicole, Mikhail und Dimitri meist auf dem Marktplatz und Alexander im
  Café. Abends sind Mikhail und Alexander am See; andere Zeiten und
  Rückzug sind möglich. Auf der Stadtkarte siehst du die aktuellen Orte
  bereits kennengelernter Bewohner. Ein vereinbartes Treffen hat Vorrang.
- Nach freiwilligem Nummerntausch können spontane Nachrichten bzw.
  simulierte Telefonanrufe im Handy erscheinen (max. ein neuer spontaner
  Kontakt pro Spieltag). Anrufe können verpasst oder abgelehnt werden.
- Im geöffneten Buchladen kann ein bekannter Bewohner spontan vorbeischauen.
  Begrüße ihn über die Figur oder den Besuch-Button; eine Absage ist okay.
- Elena Morozova, Viktoria Reed und Clara West zeigen in geschriebenen
  Begegnungen Interesse an Mikhail, Dimitri bzw. Alexander. Ihre
  Bekanntschaft entwickelt sich über mehrere Spieltage. Wenn zwei
  romantische Pfade verfolgt werden, können ehrliche Gespräche über
  Eifersucht entstehen. Keine automatische Bestrafung oder Exklusivität.
- Drei unterschiedliche Treffenszenen pro Kontakt (danach wiederholt sich
  die dritte). Ein erster Kuss ist frühestens nach zwei romantischen
  Treffen möglich, eine feste Beziehung frühestens nach drei, wenn die
  Vertrauens- und Anziehungswerte ausreichen. Beide erfordern Zustimmung.
  Nicole bleibt eine Freundschaft. Beziehungen lassen sich im Profil
  beenden; mehrere Beziehungen sind möglich, Exklusivität ist nicht simuliert.
- Journal > Gemeinsame Erinnerungen: nach Personen sortierte Begegnungen,
  Treffen, Nachrichten, Besuche, Küsse und Beziehungsentscheidungen.
- Alte Spielstände bleiben kompatibel. Kapitel 1 und 2 bleiben unverändert,
  Kapitel 3 folgt später. Rivalinnen sind bisher textbasierte Ereignisse,
  keine frei begehbaren Figuren. Keine echten Telefonate oder Audio.
  Tagesabläufe sind fest hinterlegte Zeitfenster; noch keine umfassende
  autonome NPC- oder Familien-Simulation, Haustiere, Kleidung, Alterung,
  Hochzeit, Schwangerschaft, Kinder, Fotos oder weitere Immobilien.
- Vor Update Sicherung exportieren. Alle Dateien in dasselbe
  GitHub-Pages-Verzeichnis hochladen, insbesondere living.js, sw.js und
  version.json. Veröffentlichung abwarten. In der bisherigen App unter
  Optionen > App-Update > Update suchen > Update 0.4.0 installieren.

UPDATE 0.4.1 – Between the Lines
- Stadtkarte: eigenständige feste Mindesthöhe; die Bewohnerliste kann
  aufgeklappt werden und lässt die Karte nicht mehr schrumpfen.
- Begegnungen bestehen aus mehreren Gesprächsrunden mit verzweigten
  Antworten. Nach dem Kennenlernen wählst du Themen: Smalltalk,
  Interessen, Ravenwood, Persönliches, Vorgeschichte, Erinnerungen,
  Flirten oder das Erbe. Neue Themen werden mit Zeit und Vertrauen
  freigeschaltet. Du kannst früher aufhören oder weiterreden.
- Gesprächserinnerungen speichern gewählte Themen, Antworten und ob
  du deine Vorgeschichte offenbart hast. Bereits abgeschlossene Themen
  erscheinen nicht unverändert bei jeder Begegnung. Smalltalk rotiert
  zwischen zwei Varianten; Erinnerungen und Storyhinweise sind erneut
  möglich. Persönlichkeitsmerkmale beeinflussen einige Antworten.
- Pro Figur und Kalendertag erhältst du höchstens eine normale
  Gesprächsbelohnung. Ein bewusst gewählter Flirt ist separat einmal
  pro Tag möglich. Keine automatische romantische Beziehung.
- Nummerntausch frühestens nach zwei verschiedenen Gesprächstagen,
  bei Mikhail nach drei. Treffen erst nach mindestens einem Tag seit
  Nummerntausch und genügend Kennenlernen; vorhandene Einladungen und
  Termine bleiben verfügbar. Maximal ein neu vereinbartes Treffen je
  Person und Spieltag; Treffen erhalten eine zusätzliche Gesprächsrunde.
- Erster Kuss frühestens nach drei Treffen an unterschiedlichen Tagen,
  mindestens vier Gesprächstagen und fünf Tagen Bekanntschaft
  (Mikhail sieben). Beziehung frühestens nach fünf Treffen, zehn Tagen
  Bekanntschaft (Mikhail vierzehn), fünf Gesprächstagen und zwei Tagen
  seit dem Kuss. Es müssen passende Vertrauens-/Anziehungswerte
  vorliegen. Bereits vorhandene Beziehungen und Küsse bleiben erhalten.
- Dialoge sind handgeschrieben, keine KI-Generierung. SMS, Anrufe und
  Ereignisse aus 0.4 bleiben weiterhin kurze geskriptete Ereignisse.
- Vor Update Sicherung exportieren. Alle Dateien in denselben
  GitHub-Pages-Ordner hochladen (einschließlich talk.js und version.json).
  Veröffentlichung abwarten; Optionen > App-Update > Update suchen.

UPDATE 0.5.0 – A Place Called Home
- Zwei neue begehbare Orte auf der Stadtkarte: Modeboutique Velvet &
  Thread und Blumengeschäft Wildflower & Co. Öffnungszeiten 09–19 Uhr.
  Stadtkarte anklicken oder Ortsbutton wählen. Die korrigierte Mindesthöhe
  und aufklappbare Bewohnerliste bleiben erhalten.
- Kleiderschrank im Cottage und in der Umkleide. Zehn Outfits für Alltag,
  Arbeit und Date (drei Grundoutfits kostenlos) und vier kaufbare
  Accessoires plus ohne Accessoire. Gekaufte Kleidung und Accessoires
  werden sofort angezogen; einmal gekauft können sie jederzeit im
  Schrank erneut ausgewählt werden. Kombinationen werden gespeichert;
  die Spielfigur zeigt Farbe, Kleidungsform und Accessoire.
- Ort > Zuhause > Einrichtung: Sofa, Bettwäsche, Teppich und
  Tischdekoration aus dem Katalog auswählen, kaufen und umstellen.
  Gekaufte Varianten bleiben im Besitz. Die festen Möbelpositionen
  bleiben vorerst gleich; es gibt noch keinen freien Grundrisseditor.
- Tierhilfe-Aushang am Marktplatz (oder Zuhause > Haustiere > Tierhilfe).
  Je eine Katze und ein Hund adoptierbar; Name und Fellfarbe auswählen.
  Im Cottage sind die Haustiere sichtbar und anklickbar. Futter,
  Zuneigung und Aktivität verändern sich mit der Spielzeit. Füttern
  kostet 3 Euro, Kuscheln, Spielen und Gassi gehen erhöhen Bedürfnisse.
  Gassigehen ist eine Zeitaktion, noch kein eigener Spaziergang mit
  Tieranimation; kein Tierverlust bei niedrigen Werten.
- Blumen, Tee, Bücher, Postkarten und kleine Geschenke kaufen.
  Nach Kennenlernen in Gesprächen freiwillig schenken; die Vorlieben
  werden über besprochene Interessen sichtbar (auch im Profil).
  Maximal ein Geschenk pro Figur und Spieltag. Bei vertrauten Besuchen
  kann man je Figur einmal eine persönliche Aufmerksamkeit erhalten.
  Im Profil stehen auch die fiktiven Geburtstage der bekannten
  Bewohner; am passenden Tag kann gratuliert werden. Eigener Geburtstag
  und Alterung sind noch nicht umgesetzt.
- Zuhause > Besuch einladen: Wenn eine vertraute Bekanntschaft / feste
  Partnerschaft und Telefonnummer bestehen, einen gemeinsamen Abend
  vereinbaren. Termine sind auch im Handy sichtbar. Kochen, reden,
  lesen und persönliche Antworten. Erinnerungen landen im Journal.
  Keine automatische feste Beziehung oder Zusammenziehen.
- Kapitel 1 und 2, vorherige Dialoge, Karte und lokale Speicher bleiben
  erhalten. Familienleben, Schwangerschaft, Kinder, zusätzliche
  Immobilien, freies Möbelplatzieren und komplexere Haustieranimation
  folgen später. Alle Spielfunktionen weiterhin lokal/offline.
- Vor Update Datensicherung erstellen. ZIP entpacken und ALLE Dateien
  (insbesondere home.js, world.js, sw.js und version.json) im gleichen
  GitHub-Pages-Verzeichnis ersetzen. Veröffentlichung abwarten, dann
  Optionen > App-Update > Update suchen > Version 0.5.0 installieren.


UPDATE 0.5.1 – Details of Ravenwood
----------------------------------
- Einrichtung: Produktillustrationen statt bloßer Farbfelder. Vier unterscheidbare
  Sofamodelle, Muster für Bettwäsche/Teppiche und sichtbare Tischdekoration.
- Ansehen öffnet vor der Zahlung eine Vorschau im eigenen Cottage.
  Erst Kaufen/Einrichten ändert Geld und Möbel. Bestehende Möbel bleiben erhalten.
- Modeboutique und Schrank: Produktansicht und Anprobe an der Spielfigur;
  Accessoires und Geschenke erhalten eigene 2D-Illustrationen. Fellvorschau
  bei der Adoption.
- Begrüßungen und Abschiede: berücksichtigen Figur, Beziehungsstand,
  Schauplatz, teilweise Tageszeit und Wetter. Smalltalk mit passenden Antworten.
  Neue spontane Nachrichten werden beim Eingang gespeichert.
- Bestehende Spielstände, Figuren, Preise und Offline-Funktion bleiben kompatibel.
- Keine vollständige grafische Neugestaltung; keine neuen Kapitel oder Familienmechaniken.
  Ältere Nachrichten bleiben historisch unverändert.

INSTALLATION / UPDATE
1. Im bisherigen Spiel unter Optionen alle Spielstände exportieren (empfohlen).
2. ZIP entpacken und ALLE enthaltenen Dateien in das bisherige GitHub-Pages-
   Verzeichnis hochladen bzw. ersetzen. Pfad/URL unverändert lassen.
3. Sobald Pages veröffentlicht ist, in der bestehenden App unter Optionen
   > App-Update > Update suchen > Version 0.5.1 installieren.
   Die Homescreen-Verknüpfung nicht löschen.
4. Zum Testen: Zuhause den Katalog öffnen, Sofa auswählen, Ansehen antippen,
   Vorschau verlassen, ohne zu kaufen. Im Café und am See Alexander ansprechen.
Automatisierte Logiktests bestanden; iPhone/Safari-Gerätetest steht aus.

UPDATE 0.6.0 – VISUAL IDENTITY | Dark Elegance (Variante B)
---------------------------------------------------------
Das Cottage besitzt erstmals ein hochdetailliertes, semi-realistisches
2,5D-Spielbild mit Herbstfenstern, Holz, Samt, Messing und warmen Lichtern.
16 separate Möbel-/Dekorationsgrafiken lassen sich wie bisher austauschen.
Katalog und Raumvorschau verwenden die gleichen Grafiken.
Die neuen erwachsenen Figuren besitzen jeweils individuelle Erscheinungsbilder;
die Spielfigur übernimmt die Haarfarbe und Outfitform sowie die ausgewählten
Farben und Accessoires. Die bisherigen Porträts bleiben erhalten.
Für den ersten visuellen Entwicklungsschritt bleiben die anderen Schauplätze,
Stadtkarte, Tierfiguren und die einzelnen Kleidungsprodukt-Icons noch in ihrem
bisherigen Stil. Keine neuen Story-Kapitel oder Familienfunktionen.
Bewegung erfolgt weiterhin per Tap-to-Move mit Kollisionsprüfung. Die
Cottage-Interaktionspunkte wurden an das neue Layout angepasst. Ein beim
Laden nicht mehr begehbarer alter Standort wird auf den Eingang gesetzt.
Alle Bilder sind lokale Paketbestandteile, keine Internetbilder.
Bei fehlenden Ressourcen greifen vereinfachte Canvas-Grafiken als Fallback.

INSTALLATION / UPDATE
1. Im bisherigen Spiel unter Optionen eine Datensicherung exportieren.
2. ZIP entpacken und ALLE enthaltenen Dateien (inkl. der vier neuen PNGs)
   in das bestehende GitHub-Pages-Verzeichnis hochladen/ersetzen.
3. Sobald die Website veröffentlicht ist, in der bestehenden Homescreen-App
   Optionen > App-Update > Update suchen > Version 0.6.0 installieren.
   Alte Verknüpfung nicht löschen, URL unverändert lassen.
4. Test: Cottage betreten, zu Bett/Küche/Sofa laufen, Katalog öffnen,
   eine kostenlose Vorschau ansehen; anschließend Kleiderschrank ausprobieren.

TECHNISCH GEPRÜFT
JS-Syntax, Logikregression inkl. Spielstandmigration, Routen, Kauf und Vorschau,
Rendern der neuen PNG-Assets mit echtem Canvas. Ein Safari-/iPhone-Gerätetest
steht noch aus. Die vier zusätzlichen PNGs werden durch den Service Worker
vollständig offline gespeichert und beim Update auf Integrität geprüft.

UPDATE 0.7.0 – RAVENWOOD IN DARK ELEGANCE
-----------------------------------------
- Sechs neue semi-realistische Kulissen: Midnight Chapters, Café am Brunnen,
  Velvet & Thread, Blumenladen, Marktplatz und Ravenwood-See.
- Neue Stadtkarte inklusive Beschriftungen; Interaktionspunkte und
  Laufwege an die neuen Kulissen angepasst. Alle bisherigen Aktionen bleiben.
- Spielfigur rund 22 % größer, Einwohner rund 18 % größer; einfache
  animierte Schritte während des Laufens. Katzen und Hunde in ihren
  bisherigen Fellvarianten erscheinen kleiner und naturalistischer.
- Kompakterer Spielbereich, dezente Interaktionspunkte mit unveränderter
  Trefferfläche. Sanfte Tages-/Nachtbeleuchtung und flackernde Lichtakzente.
- Cottage-Einrichtung bleibt veränderbar. Kulissen der anderen Orte haben
  fest eingezeichnete Einrichtung. Erste Laufanimation, keine vollständigen
  Richtungsanimationen oder individuell animierten Kerzenflammen.
- Keine neuen Story-Kapitel, Familienmechaniken oder Änderungen am
  Speicherformat. Ein alter nicht mehr begehbarer Standort wird auf den
  Eingang gesetzt. Alle Bilder sind offline im Paket enthalten.

INSTALLATION / UPDATE
1. Im bisherigen Spiel unter Optionen eine Datensicherung exportieren.
2. ZIP entpacken und ALLE enthaltenen Dateien in das bisherige
   GitHub-Pages-Verzeichnis hochladen/ersetzen. URL unverändert lassen.
3. Sobald Pages veröffentlicht ist, in der bestehenden Homescreen-App
   Optionen > App-Update > Update suchen > Version 0.7.0 installieren.
   Die bisherige Verknüpfung nicht löschen. Das größere Grafikpaket kann
   beim ersten Laden etwas mehr Zeit beanspruchen.
4. Test: Karte öffnen, alle Orte betreten, Aktionen und Laufwege prüfen,
   Haustier ansehen, Cottage-Möbel kostenlos in Vorschau ansehen; abends
   die Beleuchtung beobachten.

TECHNISCH GEPRÜFT
JS-Syntax, Canvas-Rendern und Laufwege aller sieben Orte zu verschiedenen
Tageszeiten, Kauf, Adoption, Speicherwiederherstellung, kostenlose
Möbelvorschau, Laufanimation und Beleuchtung. Safari-/iPhone-Gerätetest
steht noch aus. Der Service Worker prüft alle Dateien anhand von SHA-256.

UPDATE 0.7.1 – DARK ELEGANCE DETAILS
----------------------------------
- Spielfigur und Bewohner je etwa 25 % größer als in 0.7.0 (mit kleiner
  perspektivischer Abstufung); Katzen etwa 61 %, Hunde etwa 52 % höher.
- Haustier-Interaktionspunkte neben dem Tier; Charaktere und Tiere lassen
  sich auch direkt auf ihrem sichtbaren Körper antippen.
- Weichere, langsamere Bewegung: direkte diagonale Wege, sofern frei,
  Beschleunigung und Abbremsen, abwechselnde Beinbewegung mit Fußhub.
  Die vorhandenen frontalen Figuren werden animiert; echte Seiten- und
  Rückansichten sind noch nicht enthalten.
- 22 neue detailreiche Artikelbilder für zehn Outfits, vier Accessoires
  und acht Geschenke. Hochauflösende Produkt-Anzeige und Anprobe.
  Die Produktabbildungen zeigen individuelle Artikel; die Anprobe nutzt
  weiterhin vier gemeinsame Grundschnitte mit individuellen Farben.
- Schauplätze, Preise, Handlungsabläufe und Speicherformat unverändert.

INSTALLATION / UPDATE
1. Datensicherung in Optionen exportieren.
2. ZIP entpacken und ALLE Dateien im gleichen GitHub-Pages-Verzeichnis ersetzen.
3. Veröffentlichung abwarten, dann Optionen > App-Update > Update suchen
   > Version 0.7.1 installieren. Homescreen-Verknüpfung nicht löschen.
4. Zum Testen im Cottage und Café diagonal laufen, Haustier antippen,
   in Boutique und Blumenladen Produkte ansehen. Anprobe ohne Kauf verlassen.
   Technische Tests mit Canvas und simulierten Animationsframes bestanden;
   Test auf dem tatsächlichen iPhone steht aus.

UPDATE 0.7.2 – NATURAL MOVEMENT
-----------------------------
- Spielfigur und Bewohner jeweils etwa 27 % größer im Vergleich zu 0.7.1.
  Katzen und Hunde behalten exakt ihre Größe aus Version 0.7.1.
- 48 neue Original-Spritebilder: vier Bekleidungsgrundformen, drei
  Blickrichtungen (Vorder-, Seiten- und Rückenansicht), je vier Posen.
  Linke Laufrichtung spiegelt die echte rechte Seitenansicht.
- Beim Loslaufen und an Wendepunkten wählt die Spielfigur die tatsächliche
  Blickrichtung. Beim Ankommen bleibt die letzte Blickrichtung erhalten;
  bei Bewohnern wendet sie sich im Stand dem Gesprächspartner zu.
- Auf diagonalen Wegen gilt die nächstliegende der vier Blickrichtungen;
  zusätzliche schräg gezeichnete Ansichten und mehr Zwischenbilder sind
  noch nicht enthalten. Die Animation besteht aus diskreten Schrittposen.
- Alle vier Haarfarben und Outfitfarben werden auch auf die neuen Bilder
  angewandt. Die Variante kann sich in Details von der alten Vorderansicht
  unterscheiden. Die Anprobe und die verschiedenen NPC-Porträts bleiben.
- Keine Änderung an Haustieren, Produkten, Preisen, Speicherformat und
  interaktiven Schauplätzen. Alle Spritebilder werden offline gecacht.

INSTALLATION / UPDATE
1. Datensicherung in Optionen exportieren.
2. ZIP entpacken und alle Dateien im gleichen GitHub-Pages-Verzeichnis ersetzen.
3. Veröffentlichung abwarten, dann Optionen > App-Update > Update suchen
   > Version 0.7.2 installieren. Homescreen-Verknüpfung nicht löschen.
4. Zum Testen in der Boutique oder im Cottage auf Ziele oben, unten, links
   und rechts tippen. Prüfe Schrittfolge, Aussehen und Kleidung. Die
   technische Prüfung nutzt Canvas und simulierte Frame-Animation;
   der Test auf dem tatsächlichen iPhone steht aus.

UPDATE 0.7.3 – COMPACT LIFE
------------------------
- Handy: getrennte Bereiche Chats, Treffen, Anrufe & Kontakt. Jeder
  Bereich zählt nur seine eigenen ungelesenen Einträge. Das Handy-Symbol
  zählt alle drei Arten von Hinweisen zusammen; beim Öffnen springt das
  Handy zum Bereich mit neuen Hinweisen, sofern der aktuelle keine hat.
  Spontane Kontakte zeigen ungelesene Einträge zuerst, mit Seitenwechsel.
- Profil: Charakter, Beziehungen, Besitz. Bedürfnisse können auf den
  Nicht-Orts-Ansichten bei Bedarf aufgeklappt werden. Beziehungen
  lassen sich aufklappen, Fähigkeiten erscheinen im Raster.
- Journal: Geschichte, Tagebuch, Erinnerungen. Einträge kompakt und
  aufklappbar, seitenweise; Erinnerungen nach Bewohner filterbar.
- Optionen: Update, Spielzeit, Spielstände mit separaten Bereichen.
  Stadtkarte und Spielszene bleiben grafisch unverändert.
- Beim Lesen und Kaffeetrinken 16 neue Original-Posen (vier Grundoutfits,
  je zwei Lese- und zwei Trinkposen), mit sichtbarem Buch bzw. Tasse.
  Beim Kochen Dampf, beim Ausruhen sanfter Lichteffekt, beim Schlafen
  Abdunkeln. Kurze visuelle Sequenzen vor der normalen Spielaktion,
  die nach Ablauf genau einmal verarbeitet wird. Bei aktivierter
  reduzierter Bewegung werden die Sequenzen übersprungen.
  Noch keine vollständige Koch-, Sitz-, Dusch- oder Haustieranimation.
- Alle Inhalte, Preise und Spielstände bleiben kompatibel. 0.8 mit
  weiter vertieften Beziehungen folgt später.

INSTALLATION / UPDATE
1. Datensicherung in Optionen > Spielstände exportieren.
2. ZIP entpacken und alle Dateien im gleichen GitHub-Pages-Verzeichnis ersetzen.
3. Veröffentlichung abwarten, dann Optionen > Update > Update suchen
   > Version 0.7.3 installieren. Homescreen-Verknüpfung nicht löschen.
4. Zum Testen Handy öffnen und Zähler der drei Bereiche prüfen. Eine
   Einladung, einen Chat und einen spontanen Kontakt öffnen; auf die
   jeweiligen Zähler achten. Profil/Journal/Optionen wechseln. Am
   Lesetisch lesen oder im Café Kaffee trinken.
5. Tests: JS-Syntax, Canvas-Rendern, Routen, Spielstände, Zähler und
   getrennte Bereiche, Lesen mit genau einmaliger Zeit-/EP-Änderung,
   Abbruch ohne doppelte Aktion. Echter iPhone/Safari-Test steht aus.


UPDATE 0.8.0 – HEARTS & SECRETS
-----------------------------
- Erstes Treffen der drei romantischen Figuren bleibt unverbindlich.
  Die Verabredungen erhalten einen dritten Dialogschritt; spätere
  Treffen wechseln zwischen neuen, individuellen Gesprächen.
  Zuneigung, Vertrauen und Anziehung werden getrennt und langsamer
  aufgebaut. Bestehende Beziehungen und Spielstände bleiben erhalten.
- Wiederholte Einladungen der Bewohner nach 2–4 Spieltagen, wenn
  Voraussetzungen erfüllt sind und das letzte Treffen lange genug
  zurückliegt. Maximal eine neue Einladung pro Tag. Ein ausdrückliches
  Nein wird respektiert. Eigene Einladungen bleiben möglich.
- Vier neue persönliche Gespräche, abhängig von Zeit, Vertrauen,
  Gesprächstagen und gemeinsamem Treffen. Mikhail und Dimitri
  erzählen einen Teil ihrer Vergangenheit; kein vollständiges Kapitel.
- Gemeinsame Momente: bei Bewohnern oder direkt nach einem Treffen
  erscheint bei passenden Voraussetzungen ein Menü. Spaziergang
  am See/Marktplatz, freundschaftliche Umarmung, Händchenhalten,
  weiterer Kuss nach dem ersten Kuss. Nicole bleibt eine Freundin.
  Jede Art eines gemeinsamen Moments höchstens einmal am Spieltag
  pro Bewohner; es gibt keine zusätzlichen Beziehungspunkte dafür.
  Der erste Kuss bleibt eine eigene, ausdrücklich bestätigte Szene.
- Geschenke und gemeinsame Abende zeigen ebenfalls kurze Szenen.
  Neue Original-Paarillustrationen mit Annäherung, Überblendung und
  sanfter Bewegung. Der Spaziergang bewegt die Figuren im Ausschnitt.
  Das ist noch keine vollständige Skelett- oder Paar-Laufanimation
  auf der begehbaren Karte. Paarbilder verwenden feste Standard-
  Kleidung und brünette Haare. Spaziergang nutzt das aktuelle Outfit.
  Keine vollständigen Sitz-, Tanz- und Kochanimationen zu zweit.
  Reduzierte Bewegung zeigt direkt die Endpose.
- Journal/Profil: gemeinsame Momente, persönliche Erinnerungen und
  Zahl der Gesprächs- und Treffentage. Neue Daten werden mitgesichert.
- Noch nicht enthalten: Hochzeit, Schwangerschaft, Kinder, Alterung,
  umfassende NPC-Beziehungen, weitere Immobilien und volles Finale.

AKTUELLE INSTALLATION / UPDATE
1. Datensicherung in Optionen > Spielstände exportieren.
2. ZIP entpacken und alle enthaltenen Dateien im bisherigen
   GitHub-Pages-Verzeichnis ersetzen bzw. hinzufügen.
3. Veröffentlichung abwarten. Optionen > Update > Update suchen
   > Version 0.8.0 installieren. Homescreen-Verknüpfung behalten.
4. Zum Testen: Nicole oder einen der Männer treffen. Bei ausreichend
   Vertrauen „Gemeinsame Momente“ auswählen. Beim Schenken erscheint
   die animierte Szene unmittelbar. Die persönlichen Gespräche
   schalten sich erst mit Spieltagen, Vertrauen und Treffen frei.
5. Tests: JS-Syntax, Canvas-Szenen, Bewegung, Einkäufe, Altsaves,
   Nachrichtenzähler, mehrstufiges Treffen, Zustimmungsbedingungen,
   einmalige gemeinsame Momente, Geheimnisse, Wieder-Einladungen,
   Ablehnung und Speicherung. Echter iPhone/Safari-Test noch offen.


UPDATE 0.9.0 – BETWEEN LOVE & SHADOWS
-----------------------------------
- Individuelle Partnerschafts-Dialoge und Dates für Mikhail,
  Dimitri und Alexander; Guten-Morgen-/Gute-Nacht-Nachrichten
  (unter Handy > Kontakte), passende Kosenamen, überraschende
  Besuche und Aufmerksamkeiten. Bei mehreren Partnerschaften
  wechseln die Nachrichten zwischen den Partnern.
- Liebesgeständnis nach mindestens 3 gemeinsamen Tagen und
  Vertrauen 30; Zukunftsgespräch nach 6 Tagen und Vertrauen 35,
  sofern die Liebe erwidert wurde. Kein automatischer Beziehungs-
  oder Haushaltswechsel. Bestehende Partnerschaften werden erhalten;
  der Beginn wird aus der bisherigen Erinnerung abgeleitet, sofern
  verfügbar, sonst startet die neue Partnerschaftsdauer beim Update.
- Partner können abends am Cottage klingeln. Besuche lassen sich
  annehmen oder ablehnen. Nach mindestens zwei Partnerschaftstagen
  kann der Partner mit Zustimmung übernachten. Die Zeit springt
  zum nächsten Morgen; keine expliziten Szenen.
- 16 neue Original-Illustrationen für Tanz, Sofa, Kochen und Bank.
  Beim Besuch sind Kochen, Tanzen (Partner/Nicole) und Kuscheln
  (Partner) möglich. Die Bank am See ist für vertraute romantische
  Kontakte verfügbar. Nicole bleibt eine Freundin. Kurze animierte
  Übergänge, sanftes Schwingen und Dampf; noch keine durchgehend
  animierten 2D-Paarfiguren oder voll bewegliche Gliedmaßen.
  Paar-Illustrationen verwenden weiterhin feste Frisuren, Outfits
  und Möbel. Bei reduzierter Bewegung wird die Endpose gezeigt.
- Nicole: bei vertrauter Freundschaft „Persönliche Gespräche“ >
  „Zeit unter Freundinnen“: Rat zu den Männern, Geheimnisse teilen,
  gemeinsamer Einkaufsbummel mit optionalem Einkauf.
- Rivalinnen entwickeln sich über mehrere Spieltage unabhängig,
  sprechen Einladungen aus, die abgelehnt oder angenommen werden.
  Begegnungen werden als Ereigniskarten an öffentlichen Orten
  angezeigt (keine eigenen frei laufenden Rivalinnen-Sprites).
  Nicole kann wahre oder falsche Gerüchte melden; direkte
  Gespräche klären den Sachverhalt. Eifersucht, verpasste
  Verabredungen und fehlende gemeinsame Zeit können zu Gesprächen
  und Konflikten führen. Grenzen und Versöhnung bleiben freiwillig.
- Hauptgeschichte: Kapitel 3 „Das Vermächtnis der Rose“ wird nach
  Kapitel 2 im Journal verfügbar. Erkundung am See und im Buchladen,
  optionale Hinweise von Mikhail/Dimitri, drei Entscheidungen und
  Einträge im Journal. Romantik ist keine Voraussetzung.
  Die längerfristigen Konsequenzen werden in späteren Kapiteln
  fortgeführt; noch kein vollständiges Finale.
- Neue Daten werden lokal gesichert und exportiert. 0.8-Spielstände
  werden ohne Reset übernommen. Weitere Immobilien, Zusammenziehen,
  Hochzeit, Schwangerschaft, Kinder und Alterung folgen später.

AKTUELLE INSTALLATION / UPDATE
1. Datensicherung in Optionen > Spielstände exportieren.
2. ZIP entpacken und sämtliche enthaltenen Dateien im bisherigen
   GitHub-Pages-Verzeichnis ersetzen bzw. hinzufügen.
3. Veröffentlichung abwarten. Optionen > Update > Update suchen
   > Version 0.9.0 installieren. Homescreen-Verknüpfung behalten.
4. Zum Testen: einen vertrauten Bewohner treffen; bei einem Partner
   nach Hause einladen oder auf den Überraschungsbesuch warten.
   Gemeinsam kochen, tanzen oder kuscheln. Im Journal Kapitel 3
   beginnen (Kapitel 2 muss abgeschlossen sein). Handy > Kontakte
   zeigt die neuen Nachrichten. Die Freischaltung weiterer
   Gespräche hängt von den bisherigen Beziehungen ab.
5. Tests: JS-Syntax, Canvas-Rendern aller 16 neuen Paarposen und
   alter Szenen, Szenenwege, Altsaves, Nachrichtenzähler, Besuch,
   Liebesgeständnis, Zukunft, Kochkosten, Übernachtung, Gerücht,
   Konflikt, Nicole-Aktivitäten, Hauptgeschichte ohne Beziehung.
   Echter iPhone/Safari-Test noch offen.


UPDATE 0.10.0 – OUR SHARED HOME
===============================
Voraussetzung: Die komplette Version 0.9.0 ist bereits veröffentlicht.
Nur die Dateien aus dem Update-ZIP entpacken und im vorhandenen Repository
hochladen. Unveränderte Dateien (insbesondere Grafiken) nicht löschen.
Vorher im Spiel eine Datensicherung exportieren. Nach der Veröffentlichung:
Optionen > Update suchen > Version 0.10.0 installieren.

- Kapitel 1–3: je vier zusätzliche Ermittlungen mit unterschiedlichen Orten,
  zwei Antwortmöglichkeiten, Hinweisen im Inventar und im Journal.
  Pro Spieltag wird jeweils der nächste Schritt verfügbar; keine verpflichtende
  Romanze. Bereits abgeschlossene Kapitel bleiben abgeschlossen; die neuen
  Ermittlungen lassen sich im Journal optional nachholen.
- Zusammenziehen: feste Partnerschaft seit mindestens zehn Spieltagen,
  Vertrauen mindestens 42, erwidertes Liebesgeständnis und gemeinsame
  Zukunftsvorstellung. Erst dann im persönlichen Gespräch verfügbar.
  Zustimmung erforderlich; bei Ablehnung später neu ansprechen.
- Gemeinsamer Haushalt am Hauptwohnsitz: täglich 18 Euro und 2 Vorräte
  vom Partner; freiwillige Einzahlung, Vorratskauf, Frühstück, Abendessen,
  aufräumen und Tagesplanung. Abends/morgens ist der Partner zu Hause,
  sofern kein Treffen oder Besuch an einem anderen Ort stattfindet.
  Bei Auszug verbleibt die Haushaltskasse vollständig bei dir.
- Stadt > Immobilien: Rosewood House (1800 Euro), Willow Lake Retreat
  (1050 Euro), optional Midnight & Co. (900 Euro; 22 Euro pro neuem Spieltag).
  Beide Wohnungen sind begehbar, verwenden noch dieselbe grundlegende
  Raumaufteilung und sind fest eingerichtet. Cottage-Einrichtung bleibt
  individuell editierbar, Haustiere reisen mit. Hauptwohnsitz frei wählbar
  zwischen Cottage und Rosewood. Zweites Geschäft zunächst nur Beteiligung.
- Verlobung, Hochzeit, Schwangerschaft, Kinder und Alterung noch nicht enthalten.
- Automatisierte Tests: Kapitelgates und Altspielstände, gemeinsame Aufgaben,
  Immobilien, Einnahmen, Wege, Darstellung, Rückwärtskompatibilität.
  Echte iPhone-PWA und GitHub-Pages-Veröffentlichung noch nicht vor Ort getestet.


UPDATE 0.11.0 – FOREVER YOURS
==============================
Voraussetzung: Version 0.10.0 wurde vollständig veröffentlicht.
Nur das Update-ZIP entpacken und sämtliche enthaltenen Dateien im
vorhandenen GitHub-Pages-Ordner hochladen. Andere Dateien nicht löschen.
Zuvor eine Datensicherung exportieren. Über Optionen > Update suchen
Version 0.11.0 installieren.

- Individuelle Heiratsanträge von Mikhail, Dimitri und Alexander: eigene
  Einleitung, Dialoge, Gestaltung und gemeinsame Animation nach Zustimmung.
- Ehegespräch frühestens nach 16 Partnerschaftstagen, Vertrauen >=48,
  erwidertem Liebesgeständnis und besprochener Zukunft. Antrag frühestens
  nach 20 Partnerschaftstagen, Vertrauen >=55, positivem Ehegespräch vor
  mindestens drei Tagen und ohne offenen Konflikt. Ablehnung beendet die
  Beziehung nicht; erneute Gesprächsmöglichkeit nach fünf Tagen.
- Hochzeitsplanung über Profil > Beziehungen (oder Handy > Treffen).
  Verlobung und Ehe als eigene Statusanzeige. Ein aktiver Partner für
  Verlobung/Ehe, andere Beziehungen werden nicht automatisch verändert.
- Drei Orte, drei Kleider mit echter grafischer Vorschau, drei Ringarten,
  Gäste (nur zu zweit, Nicole, kleiner Kreis), Termin mindestens fünf Tage
  nach Verlobung und zwei Tage ab Buchung. Freie Wahl von Eheversprechen.
  Geld erst beim endgültigen Ja-Wort. Verpassten Termin neu planen.
- Feier am gewählten begehbaren Ort, Dialog mit individuellem Eheversprechen,
  Ringtausch und gemeinsamer Kuss. Die Hochzeitsgäste sind erzählerisch
  anwesend, nicht als eigene animierte Figuren. Kleider sind Kataloggrafiken,
  keine neuen tragbaren Sprites für die Lauf- oder Kussanimation.
- Hochzeitsalbum (Ort, gewählte Kleidung, Ringe, Gäste, Eheversprechen),
  bleibende Erinnerungen, individuelle Ehemomente einmal täglich. Keine
  individuell gerenderten Paarfotos. Verlobung kann ohne Trennung gelöst
  werden; Ehe und Beziehung können gemeinsam beendet werden.
- Zusammenziehen ist keine Voraussetzung. Familienplanung, Schwangerschaft,
  Kinder und Alterung folgen später. Alte Spielstände weiterhin kompatibel.
- Behoben: Name der aktuellen Immobilie im Schauplatz-Kopfbereich.
- Automatisierte Tests, kein echter iPhone-Test.


UPDATE 0.12.0 – A NEW BEGINNING
==============================
Voraussetzung: Version 0.11.0 wurde vollständig veröffentlicht.
Nur das Update-ZIP entpacken und sämtliche enthaltenen Dateien im
vorhandenen GitHub-Pages-Ordner hochladen. Andere Dateien nicht löschen.
Zuvor eine Datensicherung exportieren. Über Optionen > Update suchen
Version 0.12.0 installieren.

- Kinderwunsch freiwillig mit Mikhail, Dimitri oder Alexander besprechen.
  Frühestens nach 12 Partnerschaftstagen, Vertrauen >=45, Liebesgeständnis
  und Zukunftsgespräch. Hochzeit nicht erforderlich. Nach Zustimmung zwei
  Tage warten; dann bei einer gemeinsamen Begegnung Zuhause die Planung
  beginnen. Keine expliziten Szenen. Test nach vier Spieltagen verfügbar,
  bis zur positiven Bestätigung kann die Planung im Spiel pausiert werden.
- Schwangerschaft im bewusst verkürzten, fiktiven Spielkalender: 42 Spieltage
  ab Testbereitschaft, drei Abschnitte von je 14 Tagen. Keine medizinische
  Simulation. Individuelle Reaktionen der Partner, freiwilliges Erzählen,
  fiktive Vorsorgetermine im Menü, Geschlecht ab zweitem Abschnitt optional
  erfahren, Meilensteine, gemeinsame Vorbereitung und unterstützende Momente.
- Kinderzimmer mit neuer Dark-Elegance-Grafik, antippbaren Möbelbereichen,
  sechs wählbaren Ausstattungselementen inklusive Produktvorschauen.
  Grundausstattung kostenlos, weitere Käufe freiwillig. Auswahl wird
  gespeichert und im Kinderzimmer angezeigt. Raumhintergrund selbst bleibt
  fest illustriert (kein neues Tap-to-Move-Zimmer).
- Geburt ab Tag 42 über Familienmenü auslösen, erzählerische Szene,
  Vorname frei wählbar, Baby-Porträt, Journal und Erinnerungen.
  Baby füttern, wickeln, schlafen legen und kuscheln. Bedürfnisse nehmen
  sanft ab, keine Gefährdung des Babys. Vater kann zuhause einmal pro
  Spieltag helfen, sofern er vom Kind weiß und anwesend ist. Elternmomente
  individuell. Auch die Beziehung kann enden, ohne Kinder zu verlieren.
- Familie erreichbar über Profil > Beziehungen sowie Zuhause > Familie.
  Test und Geburt zeigen automatisch einen Hinweis auf dem Schauplatz.
  Weitere Kinder nach mindestens 21 Spieltagen seit letzter Geburt;
  maximal drei Kinder in Version 0.12. Babys bleiben bis zur nächsten
  Altersentwicklung Babys. Kinderzimmer gehört aktuell zum Haushalt und
  reist mit den Immobilien, elektronische Baby-Porträts nicht genetisch.
- Noch nicht enthalten: sichtbarer Schwangerschaftsbauch, eigene begehbare
  Arztpraxis, animierte Babys, Kinderwachstum, Geburtstage und Alterung,
  spätere Familienereignisse. Keine Echtzeit-Medizin oder Komplikationen.
- Automatisierte Tests aller drei Familienrouten sowie älterer Spielstände
  erfolgreich; kein echter iPhone-Test.

UPDATE 0.13.0 – AS TIME GOES BY
================================
1. In der bisherigen App unter Optionen zuerst Spielstände exportieren.
2. ZIP entpacken; alle enthaltenen Dateien in das bestehende Repository
   (gleicher Ordner wie index.html) hochladen und vorhandene ersetzen.
   Unveränderte Dateien bleiben im Repository. ZIP nicht selbst hochladen.
3. GitHub Pages fertig bereitstellen lassen. In der installierten App
   Optionen > Update suchen > 0.13.0 installieren. Keine Löschung der
   Homescreen-App nötig. Sollte die Prüfung scheitern, warte kurz auf
   die vollständige Bereitstellung; die alte Version bleibt verfügbar.
4. Bestehende Spielstände werden automatisch erweitert. Erwachsene
   behalten ihr bisheriges Alter beim Übergang. Kinder behalten Geburtstag,
   Namen, Bedürfnisse, Vater und Erinnerungen.

Neu:
- Lebenskalender in Profil > Charakter / Beziehungen. Ein Lebensjahr
  umfasst 60 Spieltage; die Jahreszeiten laufen im bisherigen Kalender.
  Alle vier Bewohner und Spielfigur altern automatisch, auch ohne Kontakt.
  Geburtstage können nachgefeiert werden. Noch unbekannte Bewohner werden
  erst nach dem Kennenlernen im Kalender sichtbar.
- Kinder wachsen ab Geburt: Baby, Kleinkind ab Jahr 1, Schulkind ab 6,
  Teenager ab 13, erwachsen ab 18. Eigene altersgerechte Portraits,
  Bedürfnisse, Aktivitäten, Meilensteine, Geburtstage und Entwicklungsalbum.
  Schule ist wochentags 8–14 Uhr ein Zeitplan, kein neuer begehbarer Ort.
- Familienausflüge und gemeinsames Essen/Spielen. Elternteil begleitet
  im Journal, wenn anwesend und informiert. Noch keine neuen laufenden
  Kindersprites oder physische Gruppenanimationen für Ausflüge.
- Optional 7/30 Tage zusammenfassen (zuhause, nicht während
  Schwangerschaft oder mit Terminen im Zeitraum). Bedürfnisse werden
  versorgt, Geschäft bleibt geschlossen, bestehende passive Einnahmen
  laufen weiter. Kein Zurückspulen.
- Schwangerschaftsbauch ab dem 7. Spieltag, wächst in drei Stufen,
  auch bei Richtungswechseln und verschiedenen Outfits; vorhandene
  gemeinsame Szenen verwenden weiterhin ihre bisherigen Animationen.
- Praxis am Lindenweg auf der Karte, geöffnet 9–17 Uhr. Begehbar,
  Empfang, Wartebereich, Arzttermin in drei Abschnitten, kostenlos.
  Geschlecht optional ab zweitem Abschnitt nach Vorsorgetermin erfahren.
  Vorsorge und Geburt bleiben rein fiktive, vereinfachte Spielereignisse.
- Begehbares Kinderzimmer: Familie > Kinderzimmer > Kinderzimmer betreten.
  Wiege, Wickelkommode und Sessel sind interaktiv; schlafende Babys atmen
  dezent animiert in der Wiege, Baby-Portrait bei Versorgung. Katalog bleibt
  erhalten. Raum-Hintergrund zeigt Grundausstattung; keine komplette
  Möbelneudarstellung bei Auswahl und keine Trage-/Wickelanimation.
- Erwachsene altern rechnerisch; aktuell keine sichtbaren Altersmerkmale
  bei Spielfigur/Bewohnern. Kein Tod, Auszug, Enkel oder weitere Generation.
- Automatisiert getestet: alle drei Beziehungswege, Altsaves, Schwangerschaft,
  Vorsorge, Geburt, Pflege, Altersstufen, Meilensteine, Geburtstag,
  Zeitsprung, Ausflug, Navigation und bisherige Hochzeit/Story/Animationen.
  Tatsächlicher iPhone-PWA-Test bleibt bei dir.

UPDATE 0.14.0 – LIVING GENERATIONS
=================================
Voraussetzung: Die vollständige Version 0.13.0 ist bereits auf GitHub Pages veröffentlicht.
1. In der installierten App unter Optionen zuerst Spielstände exportieren.
2. ZIP entpacken. Alle enthaltenen Dateien in denselben Ordner des bestehenden
   GitHub-Repositories hochladen und dort die bisherigen Versionen ersetzen.
   Die ZIP selbst NICHT hochladen. Unveränderte Dateien bleiben bestehen.
3. Sobald Pages fertig veröffentlicht ist, per Optionen > Update suchen
   Version 0.14.0 installieren. Keine neue Homescreen-Verknüpfung nötig.
   Falls die Prüfung zuerst fehlschlägt, warte auf die vollständige Veröffentlichung.
4. Altsaves werden additiv erweitert. Bisherige Kinder, Altersdaten und Beziehungen
   bleiben erhalten. Die drei Spielplätze und die lokale Sicherung sind unverändert.

NEU
- Neun besuchbare Orte auf der handgemalten Stadtkarte, mit echten Gebäuden
  für die Praxis und Schule, miteinander verbundenen Wegen und direkten Tap-Zielen.
  Die alternative Ortsliste ist einklappbar.
- Begehbare Schule: Montag bis Freitag 8–14 Uhr Unterricht, 14–14:30 Uhr Abholung.
  Lehrerpult (Elterngespräch), Schulbibliothek und Abholbereich. Kein
  Unterrichts-Minispiel oder vollständig simulierter Lehrkräfte-NPC.
- Kinderfiguren ab Kleinkindalter in den passenden Räumen. Kleinkinder
  spielen tagsüber im Haus und sind morgens/abends im Kinderzimmer.
  Schulkinder und Jugendliche wechseln automatisch zwischen Zuhause und Schule.
  Richtungsgrafiken (Vorder-, Seiten-, Rückansicht) und einfache Laufbewegungen
  mit kleinen Schritten in freien Laufbereichen. Tippe auf die Figur oder den Punkt.
  Erwachsene Kinder bleiben bei Familienaktivitäten und Besuchen sichtbar.
- Nach Familienaktivitäten bleiben verfügbare Kinder eine Spielstunde im
  gewählten Schauplatz sichtbar. Anwesende Elternteile folgen bisherigen NPC-Plänen.
- Babys: Tragen & Wiegen, Füttern, Wickeln, Schlafen und Kuscheln haben
  jeweils eigene kurze animierte Szenen im Interaktionsfenster. Kleinkinder
  erhalten ergänzende Vorlese-/Spiel- und Laufbegleitmomente.
  Dabei wird ein allgemeines gezeichnetes Familienmotiv verwendet, nicht
  dynamisch das exakte Outfit und die Haarfarbe deiner Spielfigur.
  Kein dauerhaft per Tap-to-Move tragbares Baby und keine vollständige
  gemeinsame Skelettanimation; vorhandene Erwachsenen-Paaranimationen bleiben.
- Sichtbare Kinderzimmer-Einrichtung: Walnuss- oder helle Wiege, bordeauxfarbener
  oder salbeigrüner Sessel, Wickelkommode und optional Wäschekorb. Die Vorschau
  aktualisiert sich ebenso wie der begehbare Raum. Grundausstattung ist gratis.
- Erwachsene Spielfigur und Bewohner zeigen im Canvas ab 40 Jahren zunehmend
  graues Haar. Porträts im Dialog bleiben die bisherigen Originale.
- Familie > Familienstammbaum: erwachsene Kinder können freiwillig ausziehen.
  Sie leben selbstständig, können zwischen 8 und 21 Uhr für zwei Spielstunden
  zu Besuch kommen, und ab 20 Jahren (mindestens 30 Tage nach Auszug) über
  Familienplanung sprechen. Nach diesem Gespräch gibt es nach 42 Spieltagen
  ein Enkelkind; maximal eins pro erwachsenem Kind. Enkel wachsen im normalen
  Lebensrhythmus, erhalten Meilensteine, Geburtstage und Besuche.
  Noch keine eigene begehbare Wohnung des erwachsenen Kindes, keine spielbare
  Partnerfigur für das Kind, kein Charakterwechsel, kein Tod und keine
  selbstständige weitere Generation über die Enkelgeneration hinaus.

TESTS
Automatisierte Altspielstand-Migration, Partner-/Hochzeits-/Familienpfade,
Schulweg und Abholung, Altersstufen, Auszug, Besuch, Enkelkind, Geburtstag,
Navigation zu Interaktionen, neue Karte und gerenderte Schul-/Haus-/Kinderzimmer-
Szenen geprüft. iPhone-Safari und reale Touch-Bedienung müssen von dir getestet werden.
