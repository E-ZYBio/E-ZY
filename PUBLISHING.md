# E-ZY Bio-Seite veröffentlichen

## Schnell veröffentlichen

Du kannst den kompletten Inhalt dieses Ordners als Webseite veröffentlichen. Die Startdatei ist `index.html`.

Ein einfacher Weg ist GitHub Pages:

1. Neues GitHub-Repository erstellen.
2. Den Inhalt dieses Ordners in das Repository hochladen.
3. In GitHub unter `Settings > Pages` als Quelle `GitHub Actions` auswählen.
4. Der enthaltene Workflow veröffentlicht die Seite automatisch.
5. Den fertigen Webseitenlink in Instagram unter `Profil bearbeiten > Links > Externen Link hinzufügen` eintragen.

## Automatische Latest Releases

Die Datei `scripts/update-releases.mjs` holt die neuesten Songs von der Apple-Music-Künstlerseite und aktualisiert automatisch den Bereich `Latest Releases`.

Wenn du GitHub Pages mit dem enthaltenen Workflow nutzt, passiert das:

- bei jeder Änderung am Repository,
- einmal täglich automatisch,
- oder manuell über `Actions > Publish Bio Page > Run workflow`.

Die Apple-Music-Links werden automatisch gesetzt. Für exakte Spotify-Links gibt es die Datei `release-overrides.json`. Wenn ein neuer Song erscheint, kannst du dort später den passenden Spotify-Album- oder Song-Link ergänzen. Bis dahin führt der Spotify-Button zur Künstlerseite.

## Wichtig zu Instagram

Die Webseite kann automatisch neue Releases anzeigen. Automatische Instagram-Posts oder Story-Posts sind ein anderer Schritt und brauchen Zugriff auf einen Instagram-Business/Creator-Account über Meta oder ein Planungstool.
