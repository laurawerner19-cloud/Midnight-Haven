MIDNIGHT HAVEN – Hearts & Consequences · Version 0.16.0

UPDATE VON 0.15.0
1. In Optionen > Datensicherung alle Spielstände exportieren.
2. ZIP in der Dateien-App entpacken. Alle enthaltenen Dateien (nicht die ZIP)
   direkt in das bisherige Hauptverzeichnis des GitHub-Repositories laden;
   vorhandene Dateien ersetzen. README.txt ist optional. Unveränderte
   Dateien und Ordner nicht löschen! Dies ist ein Delta-Update und
   benötigt die vollständige Version 0.15.0.
3. Auf den Abschluss der Veröffentlichung durch GitHub Pages warten.
4. Existierende Homescreen-App: Optionen > Update > Update suchen,
   dann das Update auf 0.16.0 installieren. Eine neue Verknüpfung ist
   nicht notwendig.
5. Version im Update-Bereich prüfen. Wenn noch nicht alle Dateien
   veröffentlicht sind, wartet der Service Worker auf die korrekten Dateien.
   Später erneut suchen. Spielstände sollten wie bisher geladen werden.
   Die Datenbankstruktur bleibt kompatibel; das Backup ist zusätzliche Sicherheit.

NEU
- Freizeit am jeweiligen Ort, alle Aktivitäten über Stadt/Freizeit.
  13 Hobbys, je einmal pro Spieltag, Garten mit dreitägigem Wachstum,
  Tagesideen, kleine Belohnung, Zeit vorspulen (15/30/60/120 Spielminuten).
  Lesen, Malen, Fotografieren (Journaltext), Yoga, Spazieren, Backen,
  Bücher sortieren, Lesekreis, Blumen arrangieren, Kaffee, Picknick,
  Tagebuch und Nachbarschaftshilfe. Zusätzliche Fähigkeiten.
- Beziehungsgespräche: unterschiedliche Stimmen, Beziehungsphase,
  Distanz, Konflikte, Versöhnung, zweite Chance nach Trennung.
  Zeit für sich selbst ist keine negative Entscheidung.
- Persönliche Überraschungstreffen, Nachrichten während der Arbeit,
  Hochzeitstag (alle 60 Spieltage = 1 Spieljahr), Ausflüge in Ravenwood.
- Neue Karte im Stadtviertel, Beauty Studio Luna (09–19 Uhr),
  vier individuelle Besuchsinterieurs, neuer Bewohner Elias.
- Frisur, Haarfarbe, Augenfarbe, Make-up; Festkleid und Umstandsmode
  in Velvet & Thread (bestehende Kleiderschrank-Kategorien).
- Besondere gemeinsame Momente, Familienmomente, Vater kümmert sich
  eigenständig, Kinderwagen am See/Marktplatz, Kinderinteressen,
  Geschwisterbindung und Zeit mit Haustieren.
- Kleine spontane Alltagssituationen erscheinen bei passenden Bedingungen.

GRENZEN DER VERSION
- Keine vollständige 3D- oder Skelettanimation: gemeinsame Momente sind
  teils illustrierte Szenen, teils vorhandene animierte Sequenzen, teils
  begleitende Figuren und Kinderwagen im 2D-Spiel. Die neuen Frisuren
  sind überlagerte 2D-Grafik; Augen/Make-up sind klein und dezent.
- Fest- und Umstandskleid nutzen vorhandene Kleid-Silhouetten.
- Tagesausflüge bleiben in Ravenwood; kein Urlaub außerhalb der Stadt.
- NPCs und Ereignisse nutzen Regeln, keine frei generierten Dialoge.
- Fotospaziergänge werden im Journal beschrieben, keine Kamerafotos.
- JavaScript-Syntax, Zustandslogik, Spielstandmigration und ausgewählte
  Szenen-/Pfadlogik wurden lokal getestet. Ein echter iPhone/Safari-Test
  war hier nicht möglich; die Darstellung muss noch praktisch geprüft werden.
