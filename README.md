# Photosynthese II

Webauftritt des interaktiven Klang- und Krach-Games **Photosynthese II**.

Die Website ist eine statische Anwendung aus HTML, CSS und JavaScript. Sie benötigt kein Build-System und kann direkt auf einem beliebigen Webserver bereitgestellt werden.


## Projektstruktur

```text
index.html       Hauptseite
datenschutz.html Datenschutzerklärung
impressum.html   Impressum
style.css        Gestaltung und Responsive Layout
script.js        Interaktionen und Medienlogik
assets/          Bilder, Logos und Videos
fonts/           Schriftdateien
vendor/          Drittanbieter-Skripte
```

## Deployment

Die Inhalte können per FTP/SFTP oder Git-Deployment in das Web-Hauptverzeichnis des Hosters hochgeladen werden. Die Bilder in `assets/` dürfen nicht umbenannt oder verschoben werden, da sie von `index.html` und `script.js` referenziert werden.

Für statisches Hosting reicht es aus, die Datei [index.html](index.html) als Startseite bereitzustellen.

## Hinweise

- Die Website verwendet keine Cookies oder Analyse-Dienste.
- Die mediale Galerie enthält Bilder im WebP-Format zur Reduzierung der Ladezeiten.
- Die kurzen Portal- und Galerieclips werden beim Laden vorgepuffert, damit sie beim Erreichen der jeweiligen Stelle bereit sind.
- `assets/portal.mp4`, `assets/clip.mp4`, `assets/wide.mp4` und `assets/Trailers.mp4` sind in `.gitignore` und müssen beim Deployment separat nach `assets/` hochgeladen werden.
- Die Download-Datei wird in der Produktion über `/photosynthese_II.zip` bereitgestellt.
- Persönliche Angaben für Impressum und Datenschutzerklärung stehen in `legal-data.js`. Diese ignorierte Datei aus `legal-data.example.js` erstellen und vor dem Deploy mit den eigenen Angaben füllen.
- `legal-data.js` muss beim Deployment separat neben den HTML-Dateien bereitgestellt werden. Die Angaben sind auf der Website weiterhin öffentlich sichtbar; `.gitignore` verhindert nur, dass die Datei in Git aufgenommen wird.

## Kontakt

- Webseite: [photosynthese.net](https://photosynthese.net/)
- E-Mail: [i-reply@photosynthese.net](mailto:i-reply@photosynthese.net)
- GitHub: [punktkomma/Photosynthese](https://github.com/punktkomma/Photosynthese)

