---
title: "Goldfish-kabinet"
description: "Et kabinet med ENOGTYVE på bagsiden til Goldfish, den lille bitcoin-signer du selv bygger. Vælg mellem seks udgaver, A til F."
image: "/images/buidl/goldfish-kabinet.jpg"
imageAlt: "Seks Goldfish-kabinetter med ENOGTYVE på bagsiden. A har navnet hen over et orange ₿, B har kun navnet, C har et lille ₿ i hjørnet, D har et ₿, der fylder hele bagsiden, E har Goldfish-fisken i orange, og F er det samme som E i hvid."
models:
  - name: "A"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-a.glb"
    image: "/images/buidl/goldfish-kabinet-a.jpg"
    imageAlt: "Et sort Goldfish-kabinet med ENOGTYVE i hvid hen over et orange ₿. En tynd sort streg går rundt om bogstaverne, og O'et sidder rundt om kamerahullet."
  - name: "B"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-b.glb"
    image: "/images/buidl/goldfish-kabinet-b.jpg"
    imageAlt: "Et sort Goldfish-kabinet med ENOGTYVE i hvid. O'et sidder rundt om kamerahullet."
  - name: "C"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-c.glb"
    image: "/images/buidl/goldfish-kabinet-c.jpg"
    imageAlt: "Et sort Goldfish-kabinet med ENOGTYVE i hvid og et lille orange ₿ i hjørnet. O'et sidder rundt om kamerahullet."
  - name: "D"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-d.glb"
    image: "/images/buidl/goldfish-kabinet-d.jpg"
    imageAlt: "Et sort Goldfish-kabinet med ENOGTYVE i hvid hen over et stort orange ₿, der fylder hele bagsiden. O'et sidder rundt om kamerahullet."
  - name: "E"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-e.glb"
    image: "/images/buidl/goldfish-kabinet-e.jpg"
    imageAlt: "Et sort Goldfish-kabinet med ENOGTYVE i hvid øverst og Goldfish-logoet, en orange fisk af firkanter, under. Fiskens hvide øje sidder rundt om kamerahullet."
  - name: "F"
    path: "/downloads/goldfish-kabinet/goldfish-kabinet-f.glb"
    image: "/images/buidl/goldfish-kabinet-f.jpg"
    imageAlt: "Et hvidt Goldfish-kabinet med ENOGTYVE i sort øverst og Goldfish-logoet, en orange fisk af firkanter, under. Fiskens sorte øje sidder rundt om kamerahullet."
views:
  - label: "Bagside"
    turn: 0
  - label: "Indeni"
    turn: 180
  - label: "Venstre side"
    turn: -90
  - label: "Højre side"
    turn: 90
  - label: "USB-ende"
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
    value: "Sort PLA (A–E: kabinettet. F: navnet, øjet og linseringen)"
  - label: "Filament 2"
    value: "Hvid PLA (A–D: navnet. E: navnet, øjet og linseringen. F: kabinettet)"
  - label: "Filament 3"
    value: "Orange PLA (₿ eller fisk og forkanten. A–D: også linseringen)"
  - label: "Dyse og laghøjde"
    value: "0,4 mm og 0,2 mm"
  - label: "Støtte"
    value: "Ingen"
  - label: "Mål"
    value: "37,1 × 58,7 × 16,9 mm"
order: 1
pubDate: 2026-12-25T00:00:00.000Z
language: "da"
---

Filerne er almindelige 3MF-filer, der ikke er bundet til et bestemt printermærke. De deler modellen op i farver og indeholder ingen printerindstillinger, så du vælger selv printer og filament i dit sliceprogram. Billederne og 3D-visningen er lavet ud fra modellerne.

## Hvad er Goldfish?

[Goldfish](https://goldfish.getalby.com/) er et open source-projekt fra Alby. Du bygger selv en signer af et færdigt printkort og et 3D-printet kabinet. Den indlæser din seed fra en QR-kode, lader dig gennemse og signere transaktioner og glemmer det hele, når du trækker stikket ud.

Projektet er nyt, og Alby skriver selv, at der ikke er lavet en betalt sikkerhedsgennemgang. Prøv den af med et lille beløb først.

## Sådan printer du

1. Vælg en af de seks, og åbn filen i dit sliceprogram. PrusaSlicer, OrcaSlicer og Bambu Studio holder farverne adskilt. Siger programmet, at det kun henter geometrien, så tryk OK.
2. Vælg din printer, 0,4 mm dyse og 0,2 mm laghøjde.
3. Tjek, at filament 1 er sort, 2 er hvid og 3 er orange. Printeren skal selv kunne skifte mellem de tre.
4. Lad kabinettet ligge med bagsiden nedad, og slå ikke støtte til.
5. Se i forhåndsvisningen, om dysen kører hen over kamerahullet mellem farveskift, for det kan give tråde i hullet. Flyt i så fald rensetårnet (prime tower eller wipe tower), eller slå "Avoid crossing walls" til (i PrusaSlicer "Avoid crossing perimeters").

Printer du i én farve, passer kabinettet lige så godt, men navn og logo kan ikke ses, fordi de ligger i plan med bagsiden. Nogle programmer, for eksempel Cura, åbner filen som én samlet model uden farver.

## Saml den

Kabinettet passer til printkortet Waveshare RP2350-Touch-LCD-2. Kortet trykkes ned i kabinettet uden skruer. Det bygger på Albys kabinet fra 18. december 2026, som ifølge Alby passer til begge de kameramoduler, projektet beskriver: DC-5M21-5640-803-V1 (det i Waveshares kit) og FD5640 500W-V11.

Se Albys [liste over dele](https://goldfish.getalby.com/parts/) og [samlevejledning](https://goldfish.getalby.com/assemble/) (på engelsk).

## Tak til Alby

Kabinettet er designet til Goldfish af Alby og delt under MIT-licensen, © 2026 Alby Inc. ENOGTYVE har tilføjet navn, ₿ og farver. Fisken på E og F er Albys eget Goldfish-logo. Alle seks er uofficielle, og Alby står ikke bag dem. Send [licensteksten](/downloads/goldfish-kabinet/LICENSE-goldfish.txt) med, hvis du deler filen videre.
