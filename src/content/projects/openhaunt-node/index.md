---
title: "OpenHaunt Node"
group: "own"
weight: 5.5
summary: "PoE-I/O-Node für Grusel-Mazes, Attraktionen und Escape Rooms"
image: "../../events/heinz-horror-garten-2026/foto-6.webp"
repo: "OpenHaunt/node"
link: "https://github.com/OpenHaunt/node"
linkLabel: "Auf GitHub ansehen"
org: "openhaunt"
tags: ["Hardware", "Show-Control"]
events: ["heinz-horror-garten-2026"]
---

In immersiven Attraktionen gibt es viele kleine Aufgaben: eine Lampe flackern lassen, einen Bewegungsmelder auslesen, einen LED-Streifen hinter einer Wand ansteuern, eine Nebelmaschine schalten. Bisher braucht jede davon ein eigenes Gerät, ein eigenes Netzteil und ein eigenes Protokoll.

Ein OpenHaunt Node bekommt Strom und Daten über ein einziges Netzwerkkabel (PoE). Der Prototyp hat vier Relais, zwei Eingänge für Bewegungsmelder, zwei Ausgänge für adressierbare LEDs und einen Audioausgang. Die Produktversion wird modular: ein gleichbleibendes Mainboard, ein Power-Board je nach Leistung und ein IO-Board je nach Effekt.

Nodes melden sich per mDNS im Netzwerk und sprechen HTTP/JSON, MQTT sowie Art-Net und sACN. [the pult](/projekte/the-pult/) findet und steuert sie, das Protokoll ist aber offen dokumentiert und funktioniert genauso mit Node-RED, QLab oder einem eigenen Skript.

Die Prototypen V0.1 und V0.2 sind gefertigt und waren beim Heinz Horror Garten 2026 im Einsatz.
