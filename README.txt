MIDNIGHT HAVEN – A Living World · Version 0.17.0

UPDATE VON 0.16.0
1. In Optionen > Spielstände alle Spielstände exportieren (Sicherung).
2. ZIP auf dem iPhone entpacken. Alle enthaltenen Dateien (nicht die ZIP)
   direkt in das bisherige Hauptverzeichnis des bestehenden GitHub-Repositories
   laden und vorhandene Dateien ersetzen. README.txt ist optional.
   Unveränderte Dateien und Ordner NICHT löschen! Dieses Delta-Update
   benötigt die vollständige Version 0.16.0.
3. Auf den Abschluss der Veröffentlichung durch GitHub Pages warten.
4. Existierende Homescreen-App: Optionen > Update > Update suchen,
   dann das Update auf 0.17.0 installieren. Eine neue Verknüpfung ist
   nicht notwendig. Bei unvollständiger Veröffentlichung erneut suchen,
   sobald alle Dateien online sind.
5. Die bisherigen drei Spielstände bleiben kompatibel.

NEU
- Cottage und übrige Spielszenen: freie vertikale Seitengröße statt
  festgeklemmtem Flex-Layout. Bis über die Navigationsleiste scrollen.
  Tap-to-Move wird erst bei einem echten kurzen Tippen ausgelöst,
  nicht beim Wischen. Titel und Untertitel haben eigenen Zeilenabstand.
  Zuhause-Optionen sind über das Zuhause-Menü in Kategorien erreichbar.
- Vier freigestellte realistische Accessoire-Grafiken: Haarband am Kopf,
  Schal, Kette, Handtasche. Mehrere gleichzeitig tragbar; Kombinationen
  für Alltag, Arbeit und Date werden gespeichert. Ein aktives Accessoire
  lässt sich wieder ablegen. Ein Schal verdeckt die Kette wie bei Kleidung.
- Bewohner haben wechselnde Wochenendziele, spontane Ansprachen und
  beobachtbare Gespräche. Bisherige Termine und Besuche haben Vorrang.
- Saisonale Illustrationen auf der Karte, fallende Blätter zusätzlich
  zu Regen, Schnee, Beleuchtung und den bisherigen Stadtfesten.
- Persönliche Liebesbriefe, Dialoge über Vertrauen, Eifersucht und
  gemeinsame Erinnerungen. Aufgeschobene Versprechen können nach zwei
  Spieltagen Distanz und Vertrauen beeinflussen; rechtzeitig reden oder
  später versöhnen. Persönliche Grenzen sind keine negative Entscheidung.
- Journal > Erinnerungen > Erinnerungsalbum: gemeinsame Momente,
  Liebesbriefe, eigene Fotospaziergänge und Familienerinnerungen.
- Weitere gemeinsame Momente, z.B. Bank, Kaffee, Lesen, Blumen,
  gemeinsam unter dem Regenschirm laufen, Haustier, Einschlafen,
  Babybauch und Spaziergang mit Kind. Je nach Beziehung, Ort und Zeit.
- Handy > Kalender: die nächsten 30 Spieltage in Seiten, inklusive
  Verabredungen, Hochzeit, Hochzeitstag, Geburtstage, Arztvorsorge,
  Geburtszeitpunkt, Schule, Stadtfeste und eigene Termine.
- Startmenü > Testspielstand ausprobieren: Beziehung, Ehe,
  Schwangerschaft oder Familie als getrennter temporärer Teststand
  (Mikhail, bereits fortgeschritten, Spielzeit zunächst pausiert).
  Kein regulärer Speicherplatz wird benutzt. Beim Verlassen verworfen.

GRENZEN UND TESTSTAND
- Die Fixes für den iPhone-Scrollfehler wurden im CSS und der
  Berührungseingabe umgesetzt. Die tatsächliche Safari-Darstellung
  konnte hier nicht direkt geprüft werden.
- Accessoire-Anprobe wurde mit echten Canvas-Originalgrafiken
  gerendert und visuell geprüft. Seiten-/Rückenansicht und Frisuren
  bleiben angenäherte 2D-Überlagerungen, keine 3D-Kleidungssimulation.
- Jahreszeiten haben eigene Panoramen, Partikel und Feste, nicht
  komplett neu illustrierte begehbare Orte für alle vier Jahreszeiten.
- Bewohner bleiben regelbasiert. Positionswechsel, Schedules und
  beobachtbare Begegnungen sind vorhanden, keine vollständigen
  individuellen vierseitigen Laufanimationen aller Erwachsenen.
- Manche Momente nutzen vorhandene Animationen, andere neue
  illustrierte Szenen oder Begleitfiguren. Die Illustration stellt
  einen symbolischen Moment dar, keine exakte Abbildung jedes Partners.
- Fotospaziergänge speichern Erinnerungen mit Illustrationen, nicht
  Kameraaufnahmen oder echte Screenshots der Spielfigur.
- Die JavaScript-Syntax aller Dateien, mehrere Accessoires inkl.
  Migration, Vertrauen und spätere Folgen, Kalender und Erinnerung,
  die vier Teststandarten sowie die bisherige 0.16-Zustandslogik
  wurden lokal geprüft. Zwei Teststandarten wurden zusätzlich auf
  Unverändertheit der regulären Speicherplätze geprüft.
