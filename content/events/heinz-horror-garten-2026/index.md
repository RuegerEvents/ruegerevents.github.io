---
title: "Heinz Horror Garten 2026"
date: 2026-10-30T00:00:00.000Z
draft: false
heroBackground: "titelbild.webp"
thumbnail: "titelbild.webp"
tags: ["Licht", "Ton", "System"]
images:
    - "titelbild.webp"
    - "foto-2.webp"
    - "foto-3.webp"
    - "foto-4.webp"
    - "foto-5.webp"
    - "foto-6.webp"
    - "foto-7.webp"
    - "foto-8.webp"
    - "foto-9.webp"
crew:
    - role: "Leitung"
      members:
          - { name: "Lukas Riffel", instagram: "luri_lazer" }
    - role: "Infrastruktur"
      members:
          - { name: "Lukas Runge", instagram: "lukasrunge_official" }
    - role: "Programming & OpenHaunt"
      members:
          - { name: "Hannes Rüger", instagram: "hannesrueger" }
---

Über Halloween, vom 30.10. bis 01.11.2026, fand in Berlin wieder das Grusel-Maze "Heinz Horror Garten" statt, dieses Jahr auf dem Gelände der der Warenschleuder. Wir waren für die technische Ausstattung und Infrastruktur zuständig: Licht, Ton und die Prop-Steuerung. Dieses Jahr zum ersten Mal mit unserem eigenen Show-Control-System [the pult](https://github.com/RuegerEvents/the-pult) und [OpenHaunt](https://github.com/OpenHaunt/node).

## OpenHaunt Node

Ein Maze besteht aus vielen kleinen Aufgaben. Hier flackert eine Lampe, dort löst ein Bewegungsmelder einen Schreckmoment aus, hinter einer Wand läuft ein LED-Streifen, und ein Relais schaltet ein Druckluft-Ventil für ein Prop. Bisher brauchte jede dieser Aufgaben eine eigene, individuell programmierte Steuerung mit eigenem Netzteil.

Dafür haben wir das [OpenHaunt Node](https://github.com/OpenHaunt/node) entwickelt. Er bekommt Strom und Daten über ein einziges Netzwerkkabel (PoE). Pro Node gibt es vier Relais mit bis zu 10 A, zwei Eingänge für Bewegungsmelder, zwei Ausgänge für adressierbare LED-Streifen und einen Audioausgang, über den das Node selbst Sounds abspielen kann. WLAN und Betrieb per Powerbank sind ebenfalls möglich. Es wurde ein Prototypenrun Nodes gefertigt, der sich mehr als bewährt hat. In der Zukunft sollen die Nodes noch modularer werden, sodass man sie je nach Aufgabe zusammenstellen kann.

Bestehende Props aufbauend auf OctoBanger Controllern konnten mit einem Import-Script in the Steuerungssoftware the pult übernommen und durch ein OpenHaunt Node ersetzt werden, oder wurden nur von einem Node getriggert.

## the pult

Gesteuert haben wir das Ganze mit [the pult](https://github.com/RuegerEvents/the-pult), einem eigens entwickelten Lichtpult und Show-Control-System. Von sACN und ArtNet Outputs für Licht, OpenHaunt Ansteuerung bis hin zu Audio über Dante wurde alles von the pult gesteuert.

Jeder Raum im Maze ist eine eigene kleine Logik, die über Flows konfiguriert werden konnte. Ein Bewegungsmelder am Eingang startet eine Timeline für einen zeitgesteuerten Ablauf. Dieser lies sich auch im Betrieb noch anpassen, was schnelle Iterationen und Verbesserungen ermäglichte. Eine konfigurierte Grundriss-Ansicht mit einem überblick über alle Begegungsmelder sowie laufende Timelines ermöglichte einen schnellen Überblick über den aktuellen Zustand des Mazes. So konnten wir auch im Besucheransturm den Überblick behalten und allen Gästen ein tolles Erlebnis bieten.
