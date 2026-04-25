# Painting Source List — I Live... Again

Six public-domain paintings drive the era procession. Drop the JPGs into the `paintings/` folder of this project with the filenames listed below — `eras.jsx` already references them locally.

Stage canvas is 1920×1080. Anything ≥1280px on the long edge will look fine; larger is better for the slow Ken Burns push. Landscape orientation strongly preferred. JPG is fine; the file just has to be named exactly as listed.

---

## 1. `paintings/christ.jpg` — Judea, c. 33

**Andrea Mantegna — *Crucifixion* (1457–59)**
Predella panel of the San Zeno Altarpiece, Louvre. Public domain (artist d. 1506).

- Wikimedia file: https://commons.wikimedia.org/wiki/File:Andrea_Mantegna_-_Crucifixion_-_WGA13973.jpg
- Or any of the other Mantegna Crucifixion files in https://commons.wikimedia.org/wiki/Category:Crucifixion_-_Andrea_Mantegna_-_Louvre_INV_368

## 2. `paintings/viking.jpg` — North Sea, c. 870

**Frank Dicksee — *The Funeral of a Viking* (1893)**
Manchester Art Gallery. Public domain (artist d. 1928, US-published 1893).

- Wikimedia file: https://commons.wikimedia.org/wiki/File:El_funeral_de_un_vikingo,_por_Frank_Dicksee.jpg

## 3. `paintings/crusader.jpg` — Levant, 1192

**Viktor Vasnetsov — *Knight at the Crossroads* (1882)**
Russian Museum, St. Petersburg. Public domain.

- Wikimedia file: https://commons.wikimedia.org/wiki/File:Victor_Vasnetsov_-_Knight_at_the_Crossroads_-_Google_Art_Project.jpg

> If you'd rather have an actual crusader, swap in any PD painting from the [Knights in art](https://commons.wikimedia.org/wiki/Category:Knights_in_art) or [Crusades in art](https://commons.wikimedia.org/wiki/Category:Crusades_in_art) categories — Gustave Doré's crusade illustrations work well too. Just save it as `crusader.jpg`.

## 4. `paintings/inquisition.jpg` — Castile, 1495

**Pedro Berruguete — *Saint Dominic Presiding over an Auto-da-fé* (c. 1495)**
Museo del Prado. Public domain.

- Wikimedia file: https://commons.wikimedia.org/wiki/File:Pedro_Berruguete_-_Saint_Dominic_Presiding_over_an_Auto-da-fe_(1475).jpg

## 5. `paintings/antietam.jpg` — Maryland, 1862

**Thure de Thulstrup — *Battle of Antietam* (1887 chromolithograph)**
L. Prang & Co. Public domain (US-published 1887).

- Wikimedia file: https://commons.wikimedia.org/wiki/File:Battle_of_Antietam.png

> Alt: any PD American Civil War battlefield painting works. Wikimedia category: [American Civil War paintings](https://commons.wikimedia.org/wiki/Category:Paintings_of_the_American_Civil_War).

## 6. `paintings/easternfront.jpg` — somewhere east, 1943

**Vasily Vereshchagin — *The Apotheosis of War* (1871)**
Tretyakov Gallery. The pyramid of skulls. Public domain.

- Wikimedia file: https://commons.wikimedia.org/wiki/File:Vasily_Vereshchagin_-_Apoféosis_de_la_guerra.jpg

> This is dated 1871 but the painting reads as timeless atrocity — it's the better closing image than a literal WWII photograph. If you want something more directly Eastern Front, any PD Vereshchagin or Verestchagin battle painting will substitute cleanly.

---

## How to grab them from Wikimedia

On any Wikimedia Commons file page, click the image once to get the full-resolution version, then right-click → Save As. Save with the exact filename listed above (e.g. `christ.jpg`) into the `paintings/` folder.

If a file is a `.png` (the Antietam chromolithograph is), either save it as `.png` and tell me to update the reference, or convert to `.jpg` first.

## What happens when you drop them in

The piece will pick them up automatically — no code changes needed. Each painting gets:
- A 12-second slow Ken Burns push (zoom + drift toward a focal point I've set per-painting in `eras.jsx`)
- A 2-second cross-dissolve into the next era
- A multiply-blended palette grade (bone/warm/cold/oxblood — toggleable in Tweaks)
- Vignette + film grain on top
