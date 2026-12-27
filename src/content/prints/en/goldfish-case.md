---
title: "Goldfish case"
description: "A case with ENOGTYVE on the back for Goldfish, the small bitcoin signer you build yourself. Choose between six versions, A to F."
image: "/images/buidl/goldfish-kabinet.jpg"
imageAlt: "Six Goldfish cases with ENOGTYVE on the back. A has the name across an orange ₿, B has only the name, C has a small ₿ in the corner, D has a ₿ that fills the whole back, E has the Goldfish fish in orange, and F is the same as E in white."
models:
  - name: "A"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-a.glb"
    image: "/images/buidl/goldfish-kabinet-a.jpg"
    imageAlt: "A black Goldfish case with ENOGTYVE in white across an orange ₿. A thin black line runs around the letters, and the O sits around the camera hole."
  - name: "B"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-b.glb"
    image: "/images/buidl/goldfish-kabinet-b.jpg"
    imageAlt: "A black Goldfish case with ENOGTYVE in white. The O sits around the camera hole."
  - name: "C"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-c.glb"
    image: "/images/buidl/goldfish-kabinet-c.jpg"
    imageAlt: "A black Goldfish case with ENOGTYVE in white and a small orange ₿ in the corner. The O sits around the camera hole."
  - name: "D"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-d.glb"
    image: "/images/buidl/goldfish-kabinet-d.jpg"
    imageAlt: "A black Goldfish case with ENOGTYVE in white across a large orange ₿ that fills the whole back. The O sits around the camera hole."
  - name: "E"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-e.glb"
    image: "/images/buidl/goldfish-kabinet-e.jpg"
    imageAlt: "A black Goldfish case with ENOGTYVE in white at the top and the Goldfish logo, an orange fish made of squares, below. The fish's white eye sits around the camera hole."
  - name: "F"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-f.glb"
    image: "/images/buidl/goldfish-kabinet-f.jpg"
    imageAlt: "A white Goldfish case with ENOGTYVE in black at the top and the Goldfish logo, an orange fish made of squares, below. The fish's black eye sits around the camera hole."
views:
  - label: "Back"
    turn: 0
  - label: "Inside"
    turn: 180
  - label: "Left side"
    turn: -90
  - label: "Right side"
    turn: 90
  - label: "USB end"
    turn: 0
    tilt: -69
files:
  - label: "A"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-a.3mf"
  - label: "B"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-b.3mf"
  - label: "C"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-c.3mf"
  - label: "D"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-d.3mf"
  - label: "E"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-e.3mf"
  - label: "F"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-f.3mf"
specs:
  - label: "Filament 1"
    value: "Black PLA (A–E: the case. F: the name, the eye and the lens ring)"
  - label: "Filament 2"
    value: "White PLA (A–D: the name. E: the name, the eye and the lens ring. F: the case)"
  - label: "Filament 3"
    value: "Orange PLA (the ₿ or the fish, and the front rim. A–D: also the lens ring)"
  - label: "Nozzle and layer height"
    value: "0.4 mm and 0.2 mm"
  - label: "Support"
    value: "None"
  - label: "Size"
    value: "37.1 × 58.7 × 16.9 mm"
order: 1
pubDate: 2026-12-25T00:00:00.000Z
language: "en"
---

These are ordinary 3MF files that aren't tied to any printer brand. They split the model into colours and contain no printer settings, so you choose the printer and filament in your own slicer. The pictures and the 3D view are made from the models.

## What is Goldfish?

[Goldfish](https://goldfish.getalby.com/) is an open source project from Alby. You build a signer yourself from a ready-made circuit board and a 3D-printed case. It loads your seed from a QR code, lets you review and sign transactions, and forgets everything when you unplug it.

The project is new, and Alby says that it has not had a paid security audit. Try it with a small amount first.

## How to print it

1. Choose one of the six and open the file in your slicer. PrusaSlicer, OrcaSlicer and Bambu Studio keep the colours separate. If the program says that it only loads the geometry, press OK.
2. Select your printer, a 0.4 mm nozzle and a 0.2 mm layer height.
3. Check that filament 1 is black, 2 is white and 3 is orange. The printer has to be able to switch between the three on its own.
4. Leave the case with its back facing down, and don't turn on support.
5. Check in the preview whether the nozzle travels across the camera hole between colour changes, as that can leave strings in the hole. If it does, move the prime tower (also called the wipe tower), or turn on "Avoid crossing walls" ("Avoid crossing perimeters" in PrusaSlicer).

If you print in a single colour, the case fits just as well, but the name and logo won't be visible because they are flush with the back. Some programs, such as Cura, open the file as one solid model without colours.

## Put it together

The case fits the Waveshare RP2350-Touch-LCD-2 board. The board presses into the case without screws. It is based on Alby's case from 18 December 2026, which according to Alby fits both camera modules that the project describes: the DC-5M21-5640-803-V1 (the one in Waveshare's kit) and the FD5640 500W-V11.

See Alby's [parts list](https://goldfish.getalby.com/parts/) and [assembly guide](https://goldfish.getalby.com/assemble/).

## Thanks to Alby

The case was designed for Goldfish by Alby and is shared under the MIT licence, © 2026 Alby Inc. ENOGTYVE added the name, the ₿ and the colours. The fish on E and F is Alby's own Goldfish logo. All six are unofficial, and Alby is not behind them. Include the [licence text](/downloads/goldfish-kabinet/LICENSE-goldfish.txt) if you pass the file on.
