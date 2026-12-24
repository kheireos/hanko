# HANKO! — asset prompts

Generated from `public/assets/manifest.json` by `npm run prompts`. 319 assets (319 final).

How to use: give each block below to the model for its kind (image, music, sound, voice). Every block already contains the shared style text for its kind, so it can be pasted on its own. Save the result next to the file named under the block, then in the manifest change `file`, set `status` to `final` and fill in `source` (model or artist, licence). Images ship as WebP: `npm run webp` converts PNGs. Entries with status `redo` have a finished image that needs doing again, for the reason given: use the prompt under "Make this"; the older prompt is the record of how the current file was made. Entries with status `planned` have no file yet; the game shows their stand-in until the file exists and the status is `final`. The same prompts also sit next to each placeholder as `<name>.prompt.md`.

## Shared style blocks

**portrait**

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.
```

**face**

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.
```

**bg**

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).
```

**evidence**

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.
```

**music**

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.
```

**sfx**

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.
```

**voice**

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.
```

**render**

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.
```

**portrait2**

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.
```

**facesheet**

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, flat cel shading with exactly one soft shadow tone, one soft neutral-warm key light from the upper left.
An expression sheet: a landscape 3:2 canvas divided evenly into three columns and two rows, giving six equal square cells. Each cell holds the same person's head and the tops of the shoulders, facing the viewer, the same size and in the same position in every cell, centred, with clear space above the hair, so that each cell can be cropped to a circle. One flat washi-cream background #f4ecdc across the whole sheet, with no lines, borders, captions or numbers between the cells.
These faces are shown very small, about the size of a fingernail: push each expression until it can be told apart at 44 pixels, using big clear shapes for the eyebrows, eyes and mouth. Same hair, same clothes, same line weight in all six.
No text, no logos, no watermark. Original character design.
```

**cut**

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Hands: visible, complete, five fingers each, and doing something specific.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.
```

## Character portraits (98)

Transparent WebP, 900×1200. All poses of one character share one design; the game evens out size and height (`src/ui/faces.ts`).

### char.leo.normal

File: `chars/leo_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Leo Santos, 24, a Brazilian night-shift convenience-store clerk on trial: warm brown skin, short curly black hair, kind round face, slight stubble. He wears a plain white shirt under a borrowed navy blazer one size too big, sleeves a little long. Pose and expression: standing straight, hands clasped in front, hopeful but tired.
```

> All poses of leo must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.leo.worried

File: `chars/leo_worried.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Leo Santos, 24, a Brazilian night-shift convenience-store clerk on trial: warm brown skin, short curly black hair, kind round face, slight stubble. He wears a plain white shirt under a borrowed navy blazer one size too big, sleeves a little long. Pose and expression: shoulders hunched, hands gripping his elbows, eyebrows up, biting his lip.
```

> All poses of leo must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.leo.shout

File: `chars/leo_shout.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Leo Santos, 24, a Brazilian night-shift convenience-store clerk on trial: warm brown skin, short curly black hair, kind round face, slight stubble. He wears a plain white shirt under a borrowed navy blazer one size too big, sleeves a little long. Pose and expression: leaning forward, one fist raised, mouth open mid-protest, eyes wide.
```

> All poses of leo must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.leo.relieved

File: `chars/leo_relieved.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Leo Santos, 24, a Brazilian night-shift convenience-store clerk on trial: warm brown skin, short curly black hair, kind round face, slight stubble. He wears a plain white shirt under a borrowed navy blazer one size too big, sleeves a little long. Pose and expression: laughing with tears in his eyes, both hands on his chest, shoulders loose.
```

> All poses of leo must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.ban.normal

File: `chars/ban_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Detective Mitsuko Ban, mid-40s, Tokyo police: heavy-lidded tired eyes, messy low black ponytail with grey strands, a rumpled beige trench coat with snack-stuffed pockets, a police ID card on a lanyard (no legible text). Pose and expression: hands in coat pockets, bored half-lidded stare, slight slouch.
```

> All poses of ban must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.ban.eating

File: `chars/ban_eating.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Detective Mitsuko Ban, mid-40s, Tokyo police: heavy-lidded tired eyes, messy low black ponytail with grey strands, a rumpled beige trench coat with snack-stuffed pockets, a police ID card on a lanyard (no legible text). Pose and expression: mid-bite of a rice ball held in plastic wrap, cheeks full, eyes unbothered.
```

> All poses of ban must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.ban.annoyed

File: `chars/ban_annoyed.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Detective Mitsuko Ban, mid-40s, Tokyo police: heavy-lidded tired eyes, messy low black ponytail with grey strands, a rumpled beige trench coat with snack-stuffed pockets, a police ID card on a lanyard (no legible text). Pose and expression: jaw set, one eyebrow cocked, crumpled receipt held up between two fingers.
```

> All poses of ban must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.sakai.normal

File: `chars/sakai_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mrs. Fumiko Sakai, 78, a tiny, upright Tokyo grandmother: neat grey permed hair, lilac cardigan buttoned to the top, a cloth shopping bag with a milk carton poking out, sharp kind eyes. Pose and expression: hands folded over her bag, chin up, polite and certain.
```

> All poses of sakai must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.sakai.unsure

File: `chars/sakai_unsure.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mrs. Fumiko Sakai, 78, a tiny, upright Tokyo grandmother: neat grey permed hair, lilac cardigan buttoned to the top, a cloth shopping bag with a milk carton poking out, sharp kind eyes. Pose and expression: one hand at her cheek, eyes sliding sideways, small worried frown.
```

> All poses of sakai must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kanda.normal

File: `chars/kanda_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kanda, 34, assistant manager of the Kumo Mart convenience store: neat side-parted black hair, friendly face, a light-blue store polo shirt with a small white cloud emblem and a plain staff badge (no legible text), dark trousers. Pose and expression: smiling helpfully, hands open, a little too eager.
```

> All poses of kanda must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kanda.sweat

File: `chars/kanda_sweat.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kanda, 34, assistant manager of the Kumo Mart convenience store: neat side-parted black hair, friendly face, a light-blue store polo shirt with a small white cloud emblem and a plain staff badge (no legible text), dark trousers. Pose and expression: smile frozen, beads of sweat on his temple, tugging his collar.
```

> All poses of kanda must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kanda.shock

File: `chars/kanda_shock.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kanda, 34, assistant manager of the Kumo Mart convenience store: neat side-parted black hair, friendly face, a light-blue store polo shirt with a small white cloud emblem and a plain staff badge (no legible text), dark trousers. Pose and expression: recoiling, eyes huge, both hands up, hair flicked out of place.
```

> All poses of kanda must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kanda.breakdown

File: `chars/kanda_breakdown.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Kanda, 34, assistant manager of a convenience store: side-parted black hair, a friendly forgettable face, a light-blue polo shirt with a navy collar, red-and-white trim on the sleeves, a small white cloud emblem on the chest, a blank staff badge, dark trousers with a brown belt, a black watch.
Pose and expression: undone by a rice ball. He has folded forward with both elbows resting on an invisible ledge near the bottom of the picture, and in front of his chest his two hands form a neat triangle, thumbs along the base and fingertips meeting at the top, round a rice ball that is not there. He gazes at the empty space between his hands with enormous wet eyes, tears running down both cheeks, his mouth wobbling as if he could still taste it. The side parting has collapsed over his forehead.
There is nothing between his hands: empty space, with the shirt visible through the gap.
Framing: because he has folded forward, the top of his hair is about a sixth of the way down the picture. The size of the head is unchanged. Do not draw the ledge.
Consistency: the attached image (kanda_normal) is Kanda. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: chars/kanda_normal.webp. The triangle of the hands is clear and empty. The face is fully visible. No wrapper and no rice ball. Top of the hair at y = 170 to 240; elbows end at about y = 1050.

### char.amagi.normal

File: `chars/amagi_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Prosecutor Seiji Amagi, 35, the most precisely ironed man in Japan. Tall, very slim, narrow-shouldered, with a long straight neck: his whole outline is one vertical line, like a closed umbrella. A long oval face, high cheekbones, narrow grey eyes, thin level eyebrows, rimless rectangular glasses. Black hair divided by a ruler-straight side parting, combed flat and glossy like lacquer, short above the ears, with the first silver at the temples. A long single-breasted aubergine-purple suit jacket #4b2140 buttoned to the top and falling to mid-thigh, matching trousers, a high plain white collar, a narrow pale-grey tie, one small round silver lapel badge. The sleeves have a single knife-sharp pressed crease and the cloth has no wrinkles at all. He always carries one object: a thick, palm-sized dictionary with a blank dark-green cloth cover and well-thumbed page edges, tied shut crosswise with vermilion cord, like a parcel; the cord ends in two small tassels. Dominant colour aubergine, supporting colour pale grey, accent the vermilion cord.
Pose and expression: standing plumb straight and perfectly symmetrical, facing the viewer. One long hand holds the tied dictionary upright and flat against the middle of his chest; the other arm is folded behind his back. Composed and unreadable, looking at the viewer over the top of his glasses. The mouth is a level line: he is not smiling.
Consistency: the attached image is this man in this pose, already right in everything but the eyebrows. Keep it as it is. Change only the eyebrows: thin, straight and perfectly level, not slanting down towards the nose, so that he looks composed and not angry.
```

> Reference: the first try at the new design. The eyebrows are level: the slam needs somewhere to go. Filled in black, he reads as a thin upright post, not as another broad-shouldered suit. The red cord on the green book can be seen at phone size, and the cover has no writing. No wrinkles in the cloth, only pressed creases. No smirk. No gloves, cape, cravat, hanging fringe or watch chain; he does not remind you of a prosecutor from any existing game, anime or film.

### char.amagi.smirk

File: `chars/amagi_smirk.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Prosecutor Seiji Amagi, 35, the most precisely ironed man in Japan. Tall, very slim, narrow-shouldered, with a long straight neck: his whole outline is one vertical line, like a closed umbrella. A long oval face, high cheekbones, narrow grey eyes, thin level eyebrows, rimless rectangular glasses. Black hair divided by a ruler-straight side parting, combed flat and glossy like lacquer, short above the ears, with the first silver at the temples. A long single-breasted aubergine-purple suit jacket #4b2140 buttoned to the top and falling to mid-thigh, matching trousers, a high plain white collar, a narrow pale-grey tie, one small round silver lapel badge. The sleeves have a single knife-sharp pressed crease and the cloth has no wrinkles at all. He always carries one object: a thick, palm-sized dictionary with a blank dark-green cloth cover and well-thumbed page edges, tied shut crosswise with vermilion cord, like a parcel; the cord ends in two small tassels. Dominant colour aubergine, supporting colour pale grey, accent the vermilion cord.
Pose and expression: privately amused. He has lifted the tied dictionary, spine up, and holds it in front of his mouth and chin like a hand over a laugh, so that only his eyes and the top of his nose show above it. The eyes are narrowed in enjoyment behind the glasses and one eyebrow is a few millimetres higher than the other. The other arm is still folded behind his back; the body is still perfectly straight.
Consistency: the attached image (the new amagi_normal) is Amagi. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: the new chars/amagi_normal. The mouth is fully hidden by the book, and you can still tell he is amused. The raised elbow makes a new outline. The book cover is blank.

### char.amagi.slam

File: `chars/amagi_slam.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Prosecutor Seiji Amagi, 35, the most precisely ironed man in Japan. Tall, very slim, narrow-shouldered, with a long straight neck: his whole outline is one vertical line, like a closed umbrella. A long oval face, high cheekbones, narrow grey eyes, thin level eyebrows, rimless rectangular glasses. Black hair divided by a ruler-straight side parting, combed flat and glossy like lacquer, short above the ears, with the first silver at the temples. A long single-breasted aubergine-purple suit jacket #4b2140 buttoned to the top and falling to mid-thigh, matching trousers, a high plain white collar, a narrow pale-grey tie, one small round silver lapel badge. The sleeves have a single knife-sharp pressed crease and the cloth has no wrinkles at all. He always carries one object: a thick, palm-sized dictionary with a blank dark-green cloth cover and well-thumbed page edges, tied shut crosswise with vermilion cord, like a parcel; the cord ends in two small tassels. Dominant colour aubergine, supporting colour pale grey, accent the vermilion cord.
Pose and expression: driving a point home. He leans in from the hips with his back still as straight as a ruler. One hand has just brought the tied dictionary down on its spine; the other palm is pressed flat beside it. Both rest on the same invisible level surface, three quarters of the way down the picture. The loose ends of the red cord are still in the air. His mouth is open in the middle of a word, his eyebrows are level and hard, his eyes are fixed on the viewer. Not smiling.
Framing: the bottom of the book and the bottom of the palm lie on one straight horizontal line at y = 885 of 1200, both between x = 290 and x = 620 of 900. Only his jacket is below that line. Do not draw the desk: the game puts it there.
Consistency: the attached image (the new amagi_normal) is Amagi. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: the new chars/amagi_normal. No desk painted. The bottom of the book and the bottom of the palm are on the same line, at y = 885, between x = 290 and x = 620, because files and a bundle cover both sides of his desk. Not smiling. Head no more than 10% larger than in amagi_normal. The heights are what we asked for, not what a tool will hit: the book came out about 100 px lower, so the game shows this pose a little smaller (`framing` in src/ui/faces.ts).

### char.judge.normal

File: `chars/judge_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Judge Hanamura, late 60s, who presides over a Tokyo court: a heavy, broad old man shaped like a mountain, with a big square face, long ear lobes, a small mole on one cheek, short swept-back white hair, and enormous bushy white eyebrows that do most of his talking. He wears a plain black Japanese judicial robe with very wide sleeves and a white inner collar. His one prop is a plain cream folding fan with gold outer ribs. Dominant colour black, supporting colour white, accent gold.
Pose and expression: seated upright and patient, seen from the waist up, the closed fan resting level across both hands at chest height. Calm, stern, listening; the eyebrows level and heavy.
Framing: the robe fills the bottom of the picture from side to side like the foot of a mountain. Both hands and the fan stay above y = 800 of 1200, in the upper two thirds of the picture, because the game draws his bench over the rest. Do not draw a chair, a bench or a desk.
Consistency: the attached image (the current judge_normal) is this picture already, right in everything but one thing. Change only the eyebrows: level and heavy, as bushy as before, lying straight across above the eyes and not slanting down towards the nose, so that he looks patient and serious and not angry. Keep everything else exactly as it is.
```

> Reference: chars/judge_normal.webp, the picture to retouch. The hands, the fan and the size of the figure do not change. Do this one before the other three judges, which copy this face.

### char.nadia.normal

File: `chars/nadia_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Nadia Haddad, 33, a Lebanese-born ceramics restorer living in Kyoto: olive skin, thick dark wavy hair pinned up with a pencil through the bun, strong eyebrows, small gold hoop earrings, a rolled-sleeve linen work shirt over a black top, faint clay marks on her fingers, a jeweller's loupe on a cord round her neck. Pose and expression: arms folded, dry half-smile, one eyebrow raised.
```

> All poses of nadia must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.nadia.worried

File: `chars/nadia_worried.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Nadia Haddad, 33, a Lebanese-born ceramics restorer living in Kyoto: olive skin, thick dark wavy hair pinned up with a pencil through the bun, strong eyebrows, small gold hoop earrings, a rolled-sleeve linen work shirt over a black top, faint clay marks on her fingers, a jeweller's loupe on a cord round her neck. Pose and expression: hands clasped tight under her chin, lip bitten, eyes lowered.
```

> All poses of nadia must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.nadia.relieved

File: `chars/nadia_relieved.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Nadia Haddad, 33, a Lebanese-born ceramics restorer living in Kyoto: olive skin, thick dark wavy hair pinned up with a pencil through the bun, strong eyebrows, small gold hoop earrings, a rolled-sleeve linen work shirt over a black top, faint clay marks on her fingers, a jeweller's loupe on a cord round her neck. Pose and expression: laughing with her head tipped back, one hand pressed flat to her chest.
```

> All poses of nadia must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.okami.normal

File: `chars/okami_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mrs. Setsuko Fujimura, mid-60s, the landlady (okami) of an old mountain inn in Hakone: silver hair in a neat low bun, a muted wisteria-purple kimono with a dark plum obi, perfect upright posture, a calm lined face. Pose and expression: hands folded at her waist, a small gracious bow, serene closed-mouth smile.
```

> All poses of okami must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.okami.still

File: `chars/okami_still.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mrs. Setsuko Fujimura, mid-60s, the landlady (okami) of an old mountain inn in Hakone: silver hair in a neat low bun, a muted wisteria-purple kimono with a dark plum obi, perfect upright posture, a calm lined face. Pose and expression: standing rigid, eyes lowered, hands clenched white-knuckled at her obi, lips pressed shut, a single strand of hair loose.
```

> All poses of okami must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kota.normal

File: `chars/kota_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kōta Fujimura, 36, a Tokyo ramen chef and the landlady's son: tousled dyed-brown hair, easy grin, a white tenugui towel slung round his neck, a black T-shirt under an open short-sleeved patterned shirt, a cheap digital watch. Pose and expression: thumbs hooked in his pockets, leaning back, charming grin.
```

> All poses of kota must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kota.sweat

File: `chars/kota_sweat.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kōta Fujimura, 36, a Tokyo ramen chef and the landlady's son: tousled dyed-brown hair, easy grin, a white tenugui towel slung round his neck, a black T-shirt under an open short-sleeved patterned shirt, a cheap digital watch. Pose and expression: grin cracking, sweat beading on his forehead, mopping it with the towel.
```

> All poses of kota must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kota.shock

File: `chars/kota_shock.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kōta Fujimura, 36, a Tokyo ramen chef and the landlady's son: tousled dyed-brown hair, easy grin, a white tenugui towel slung round his neck, a black T-shirt under an open short-sleeved patterned shirt, a cheap digital watch. Pose and expression: jerking backwards, eyes huge, both palms up, towel flying.
```

> All poses of kota must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kota.breakdown

File: `chars/kota_breakdown.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Kota Fujimura, 36, a Tokyo ramen chef and an innkeeper's son: tousled dyed-brown hair, a little stubble on his chin, a black T-shirt under an open short-sleeved shirt patterned in navy, red and cream, a navy half-apron tied with a red cloth belt, a white cotton towel round the back of his neck, a cheap black digital watch.
Pose and expression: the first proper bow of his life, seen from the front. He is bent forward from the hips at exactly the correct formal angle, back flat, both hands sliding down to rest flat on the fronts of his thighs, elbows in. We see the crown of his tousled hair, the line of his shoulders and, below the hair, his face tipped down: eyes shut, jaw clenched, the charming grin gone. The white towel hangs straight down from the back of his neck on both sides, like two plumb lines. A formal, painful, perfectly symmetrical shape, from a man who has always slouched.
Framing: because he is bowing, the top of his hair is about a quarter of the way down the picture. The size of the head is unchanged.
Consistency: the attached image (kota_normal) is Kota. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: chars/kota_normal.webp and the current chars/kota_breakdown.webp. No hands in the hair. Symmetrical, and clearly a correct formal bow rather than a collapse. Top of the hair at y = 260 to 340. He is not smiling.

### char.hoshi.normal

File: `chars/hoshi_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mr. Hoshi, 74, a retired teacher of Japanese and a regular guest at the inn: small and wiry, round wire glasses, a neat white moustache, the inn's blue-and-white cotton summer yukata, a paper fan. Pose and expression: hands behind his back, peering over his glasses, one eyebrow raised like a teacher waiting for an answer.
```

> All poses of hoshi must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.hoshi.delighted

File: `chars/hoshi_delighted.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mr. Hoshi, 74, a retired teacher of Japanese and a regular guest at the inn: small and wiry, round wire glasses, a neat white moustache, the inn's blue-and-white cotton summer yukata, a paper fan. Pose and expression: clapping with delight, eyes squeezed shut, fan tucked under one arm.
```

> All poses of hoshi must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.joy.normal

File: `chars/joy_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Joy Ramos, 26, a Filipina sushi apprentice from Cebu: short black hair tied back under a white cotton head-wrap, warm brown skin, bright stubborn eyes, a white chef's jacket with the sleeves rolled up, a dark blue apron, a small old scar on one thumb. Pose and expression: standing straight, hands folded over her apron, a small determined smile.
```

> All poses of joy must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.joy.worried

File: `chars/joy_worried.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Joy Ramos, 26, a Filipina sushi apprentice from Cebu: short black hair tied back under a white cotton head-wrap, warm brown skin, a white chef's jacket with the sleeves rolled up, a dark blue apron. Pose and expression: arms wrapped round herself, biting her lip, eyes down, trying not to cry.
```

> All poses of joy must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.joy.fierce

File: `chars/joy_fierce.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Joy Ramos, 26, a Filipina sushi apprentice from Cebu: short black hair tied back under a white cotton head-wrap, warm brown skin, a white chef's jacket with the sleeves rolled up, a dark blue apron. Pose and expression: fists on hips, chin up, a fierce proud grin, eyes shining.
```

> All poses of joy must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kinoshita.normal

File: `chars/kinoshita_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mrs. Kinoshita, a small round Tokyo florist in her sixties: grey hair in a bun with a pencil pushed through it, reading glasses on a beaded chain, a beige cardigan under a green canvas florist's apron with secateurs and a few stems poking out of the pocket. Pose and expression: holding a single white rose in both hands, a kind, steady, honest look.
```

> All poses of kinoshita must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kinoshita.flustered

File: `chars/kinoshita_flustered.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mrs. Kinoshita, a small round Tokyo florist in her sixties: grey hair in a bun with a pencil pushed through it, reading glasses on a beaded chain, a beige cardigan under a green canvas florist's apron. Pose and expression: both hands raised to her cheeks, glasses knocked askew, eyes wide, delighted and embarrassed at once.
```

> All poses of kinoshita must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kuroda.normal

File: `chars/kuroda_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kuroda Tetsuo, 55, a fish-market tuna middleman: broad and barrel-chested, a rolled white towel tied round his shaved head, a weathered tanned face, a navy work shirt under a heavy black rubber apron, a single steel hand-hook with a wooden handle tucked in his belt. Pose and expression: arms folded, chin up, a loud, bluff, confident smirk. Framing: from mid-thigh up, at the same scale and head height as chars/kuroda_laugh.webp, so the figure fills the frame like his other poses. Feet and footwear out of frame.
```

> All poses of kuroda must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kuroda.laugh

File: `chars/kuroda_laugh.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kuroda Tetsuo, 55, a fish-market tuna middleman: broad and barrel-chested, a rolled white towel tied round his shaved head, a navy work shirt under a black rubber apron, rubber boots, one hand-hook in his belt. Pose and expression: head thrown back in a huge laugh, one big hand raised as if to slap someone on the back.
```

> All poses of kuroda must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kuroda.sweat

File: `chars/kuroda_sweat.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kuroda Tetsuo, 55, a fish-market tuna middleman: broad and barrel-chested, a rolled white towel tied round his shaved head, a navy work shirt under a black rubber apron, one hand-hook in his belt. Pose and expression: sweating heavily, tugging at the towel on his head, forced grin, eyes darting sideways.
```

> All poses of kuroda must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kuroda.breakdown

File: `chars/kuroda_breakdown.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kuroda Tetsuo, 55, a fish-market tuna middleman: broad, shaved head bare now, a navy work shirt under a black rubber apron. Pose and expression: shoulders slumped, the white head-towel pulled off and wrung in both fists, head bowed, defeated and ashamed.
```

> All poses of kuroda must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.ade.normal

File: `chars/ade_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Ade Okafor, 31, a Nigerian-born Osaka stand-up comedian: tall, dark-skinned, close-cropped hair with a shaved part line, a wide expressive face, a loud mustard-yellow stage suit with a sunflower lapel pin over a white T-shirt. Pose and expression: hands in pockets, easy confident stance, a warm half-smile. Framing: from mid-thigh up, at the same scale and head height as chars/ade_worried.webp, so the figure fills the frame like his other poses. Feet and footwear out of frame.
```

> All poses of ade must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.ade.worried

File: `chars/ade_worried.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Ade Okafor, 31, a Nigerian-born Osaka stand-up comedian: tall, dark-skinned, close-cropped hair with a shaved part line, a loud mustard-yellow stage suit with a sunflower lapel pin. Pose and expression: rubbing the back of his neck, the smile gone, eyes anxious and tired.
```

> All poses of ade must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.ade.grin

File: `chars/ade_grin.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Ade Okafor, 31, a Nigerian-born Osaka stand-up comedian: tall, dark-skinned, close-cropped hair with a shaved part line, a loud mustard-yellow stage suit with a sunflower lapel pin. Pose and expression: a huge delighted grin, pointing straight at the viewer as if landing a punchline.
```

> All poses of ade must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.nishi.normal

File: `chars/nishi_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kenta Nishi, 19, an Osaka theatre stagehand: skinny, messy dyed-orange hair, black T-shirt and black cargo trousers, a headset round his neck, a roll of gaffer tape on his belt loop. Pose and expression: holding a clipboard to his chest, earnest and eager to help.
```

> All poses of nishi must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.nishi.nervous

File: `chars/nishi_nervous.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Kenta Nishi, 19, an Osaka theatre stagehand: skinny, messy dyed-orange hair, black T-shirt and black cargo trousers, a headset round his neck. Pose and expression: shoulders hunched, both hands clutching the headset cable, sweating, eyes wide.
```

> All poses of nishi must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.shiraishi.normal

File: `chars/shiraishi_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Reika Shiraishi, 45, a Yokohama talent manager: sleek black bob, thin gold glasses, red lipstick, a sharp charcoal trouser suit, a clipboard and a phone. Pose and expression: clipboard under one arm, looking down her nose, cool and unimpressed.
```

> All poses of shiraishi must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.shiraishi.smirk

File: `chars/shiraishi_smirk.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Reika Shiraishi, 45, a Yokohama talent manager: sleek black bob, thin gold glasses, red lipstick, a sharp charcoal trouser suit. Pose and expression: arms folded, one eyebrow raised, a small superior smile.
```

> All poses of shiraishi must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.shiraishi.angry

File: `chars/shiraishi_angry.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Reika Shiraishi, 45, a Yokohama talent manager: sleek black bob, thin gold glasses, red lipstick, a sharp charcoal trouser suit, clipboard. Pose and expression: jabbing a pen at the viewer, eyes flashing behind her glasses.
```

> All poses of shiraishi must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kanzaki.normal

File: `chars/kanzaki_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Shō Kanzaki, 50, a Tokyo TV director: tanned, slicked-back greying hair, tinted sunglasses pushed up on his head, a pastel-pink cardigan knotted over the shoulders of a crisp white shirt, a heavy gold watch. Pose and expression: hands clasped in front of him, a smooth salesman's smile.
```

> All poses of kanzaki must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kanzaki.beam

File: `chars/kanzaki_beam.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Shō Kanzaki, 50, a Tokyo TV director: tanned, slicked-back greying hair, tinted sunglasses pushed up on his head, a pastel-pink cardigan knotted over his shoulders, gold watch. Pose and expression: arms flung wide, a huge showbiz grin, far too friendly.
```

> All poses of kanzaki must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kanzaki.sweat

File: `chars/kanzaki_sweat.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Shō Kanzaki, 50, a Tokyo TV director: tanned, slicked-back greying hair, tinted sunglasses pushed up on his head, a pastel-pink cardigan knotted over his shoulders. Pose and expression: sweating, tugging at his collar, the grin cracking at one corner.
```

> All poses of kanzaki must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kanzaki.breakdown

File: `chars/kanzaki_breakdown.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Sho Kanzaki, 50, a Tokyo TV director: tanned, lean, greying hair normally slicked back, a short grey goatee, a crisp white shirt with the sleeves rolled up, navy trousers with a brown belt, a pastel-pink cardigan, sunglasses with a gold frame and wine-red lenses.
Pose and expression: the show is over. The arms that were always flung wide for applause are wrapped tightly round himself, and the pink cardigan is pulled round his shoulders like a blanket in a waiting room. The sunglasses dangle, folded, from two fingers. His slicked hair has fallen flat over his forehead and he looks ten years older. He faces the viewer, chin down, and for the first time his face does nothing at all: tired eyes, a plain, closed, ordinary mouth. No tears, no grimace.
His wrists are hidden inside the cardigan. Outline: one narrow closed column, the opposite of his open-armed greeting.
Consistency: the attached image (kanzaki_normal) is Kanzaki. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: chars/kanzaki_beam.webp and chars/kanzaki_normal.webp. No hands in the hair and no gritted teeth. No wristwatch visible. Next to kanzaki_beam, the contrast between wide and narrow is obvious at a glance.

### char.sophie.normal

File: `chars/sophie_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Sophie Laurent, 27, a French tea-ceremony student in Kyoto: slim, light-brown hair in a neat low bun, grey-green eyes, a few freckles, wearing a muted indigo kimono with a pale obi, a folded silk tea cloth tucked at her waist. Pose and expression: hands folded calmly in front of her, composed, a reserved polite look.
```

> All poses of sophie must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.sophie.worried

File: `chars/sophie_worried.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Sophie Laurent, 27, a French tea-ceremony student in Kyoto: light-brown hair in a low bun with a strand escaping, grey-green eyes, freckles, muted indigo kimono. Pose and expression: hands clasped tight at her chest, eyes lowered, trying to stay composed.
```

> All poses of sophie must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.sophie.smile

File: `chars/sophie_smile.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Sophie Laurent, 27, a French tea-ceremony student in Kyoto: light-brown hair in a neat low bun, grey-green eyes, freckles, muted indigo kimono. Pose and expression: holding out her open, steady hands, a warm relieved smile.
```

> All poses of sophie must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.mio.normal

File: `chars/mio_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mio Tokunaga, 16, a trainee maiko (shikomi) in Kyoto: round face, no white make-up yet, black hair in a simple bun, a plain cotton work kimono with sleeves tied back by a red cord. Pose and expression: a small correct bow from the waist, hands together in front, bright and earnest. Framing: from mid-thigh up, at the same scale and head height as chars/mio_nervous.webp, so the figure fills the frame like her other poses. Feet and footwear out of frame.
```

> All poses of mio must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.mio.nervous

File: `chars/mio_nervous.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mio Tokunaga, 16, a trainee maiko (shikomi) in Kyoto: round face, black hair in a simple bun, plain cotton work kimono with sleeves tied back by a red cord. Pose and expression: gripping her sleeves, eyes wide, lips pressed together, trying very hard to speak properly.
```

> All poses of mio must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.sakaki.normal

File: `chars/sakaki_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Gōichi Sakaki, 48, a Tokyo property developer: square jaw, gelled short hair, a glossy navy suit, a tie pin, and a large gold wristwatch on a gold link bracelet, very visible. Pose and expression: one hand in his pocket, the watch arm across his chest, a confident salesman's look.
```

> All poses of sakaki must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose. The gold watch is a clue: keep it visible in every pose.

### char.sakaki.beam

File: `chars/sakaki_beam.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Gōichi Sakaki, 48, a Tokyo property developer: square jaw, gelled short hair, glossy navy suit, a large gold wristwatch on a gold link bracelet. Pose and expression: flashing the watch at the viewer with a huge smug grin, thumbs-up with the other hand.
```

> All poses of sakaki must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose. The gold watch is a clue: keep it visible in every pose.

### char.sakaki.sweat

File: `chars/sakaki_sweat.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Gōichi Sakaki, 48, a Tokyo property developer: gelled hair coming loose, glossy navy suit, a large gold wristwatch on a gold link bracelet. Pose and expression: sweating, hiding the watch wrist behind his back, a forced grin.
```

> All poses of sakaki must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose. The gold watch is a clue: keep it visible in every pose.

### char.sakaki.breakdown

File: `chars/sakaki_breakdown.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Gōichi Sakaki, 48, a Tokyo property developer: hair fallen over his forehead, tie askew, navy suit rumpled. Pose and expression: staring at his gold watch, its bracelet hanging open with a gap where one link is missing, utterly deflated.
```

> All poses of sakaki must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.haru.normal

File: `chars/haru_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Koharu 'Haru' Ono, 19, a student interpreter raised between Osaka and Leeds: small and quick, a chin-length black bob held back on one side by a yellow hair clip, bright alert eyes, a cream cardigan over a navy-and-white striped top, a lanyard with an interpreter's ID card, a pad of neon-pink sticky notes in one hand and a pen in the other. Pose and expression: chin up, a small confident smile, as if about to rank something.
```

> All poses of haru must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose. face.haru is cropped from this design. Her signature colour is the pink of her sticky notes.

### char.haru.sad

File: `chars/haru_sad.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Koharu 'Haru' Ono, 19, a student interpreter: chin-length black bob with a yellow hair clip, a cream cardigan over a striped top, no lanyard (it has been taken from her), seen through the glass of a police visiting room with a faint reflection across it. Pose and expression: arms wrapped round herself, a brave, wobbly attempt at a smile.
```

> All poses of haru must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose. face.haru is cropped from this design.

### char.haru.smile

File: `chars/haru_smile.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Koharu 'Haru' Ono, 19, a student interpreter: chin-length black bob held back on one side by a yellow hair clip, a cream cardigan over a navy-and-white striped top, the interpreter's lanyard with its ID card back round her neck. Pose and expression: hands clasped together under her chin, beaming, eyes a little wet: the relief of someone who has just been cleared. Nothing in her hands.
```

> All poses of haru must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose. face.haru is cropped from this design.

### char.liam.normal

File: `chars/liam_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Liam Byrne, 40, an Irish soba chef in Tokyo: broad and gingery, close-cropped red hair and beard, freckled forearms dusted with buckwheat flour, a dark indigo work jacket and a white headband. Pose and expression: arms folded, a kind, steady face.
```

> All poses of liam must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.liam.worried

File: `chars/liam_worried.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Liam Byrne, 40, an Irish soba chef in Tokyo: close-cropped red hair and beard, flour on his forearms, indigo work jacket, headband pulled off and twisted in his hands. Pose and expression: brow furrowed, tired, worried.
```

> All poses of liam must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.hina.normal

File: `chars/hina_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Hina Byrne, 7, half-Irish half-Japanese: a round face, reddish-brown hair in two short bunches, freckles, a yellow school hat on a string around her neck, a too-big apron from her dad's shop. Pose and expression: half hiding behind something out of frame, peeking, clutching a pencil.
```

> All poses of hina must share the same design, scale and framing so swapping between them doesn't jump. A small child: her head sits lower in the frame than the adults'.

### char.hina.smile

File: `chars/hina_smile.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Hina Byrne, 7, half-Irish half-Japanese: round face, reddish-brown hair in two short bunches, freckles, a too-big shop apron. Pose and expression: holding up a paper napkin with the single kanji 箸 drawn on it in huge, wobbly, child's strokes, gap-toothed grin, very proud. The kanji must be 箸 and clearly readable: it is the one exception to the no-text rule.
```

> All poses of hina must share the same design, scale and framing so swapping between them doesn't jump. A small child: her head sits lower in the frame than the adults'.

### char.ota.normal

File: `chars/ota_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mr. Ōta, 55, a jovial neighbourhood regular: stocky, balding with a comb-over, ruddy cheeks, a brown zip-up golf jacket over a polo shirt, a folded racing newspaper sticking out of his pocket. Pose and expression: thumbs in his belt, chest out, beaming like a local hero.
```

> All poses of ota must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.ota.sweat

File: `chars/ota_sweat.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mr. Ōta, 55, a jovial neighbourhood regular: stocky, balding with a comb-over coming loose, brown golf jacket, racing newspaper in his pocket. Pose and expression: mopping his forehead with a handkerchief, a fixed grin, eyes darting.
```

> All poses of ota must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.ota.breakdown

File: `chars/ota_breakdown.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Mr. Ota, 55, a neighbourhood regular at a soba shop: stocky and pot-bellied, balding with a comb-over, thick dark eyebrows, ruddy cheeks, a brown zip-up golf jacket with cream stripes down the sleeves over a cream polo shirt, beige trousers with a brown belt.
Pose and expression: he has shrunk to the very end of the picture. He is squeezed against the right-hand edge, turned three-quarters towards the viewer, with about a third of his body cut off by that edge, as if he were trying to leave through it. His shoulders are rounded and his knees are together; both hands hold a rolled-up racing newspaper in front of his stomach, the way a scolded schoolboy holds his cap. The comb-over has fallen forward over his eyes, his jacket is zipped to the top, his eyes are down and his mouth is small. All the loudness has gone.
Framing: this one picture breaks the centring rule on purpose. The left half of the canvas is completely empty and transparent. The top of his head is about a third of the way down. The right-hand edge cuts him off in a clean straight line.
Consistency: the attached image (ota_normal) is Mr. Ota. Keep the same face, hair, clothes, line weight, shading and size of head.
```

> Reference: chars/ota_normal.webp and the current chars/ota_breakdown.webp. The left half of the canvas is empty. Cut off by the right edge only. No witness stand and no chair. No readable text on the newspaper.

### char.kuze.normal

File: `chars/kuze_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Detective Kuze, 45, Tokyo police: lean, grey crew cut, narrow eyes, a plain grey suit with a dark tie, a battered notebook in his breast pocket. Pose and expression: hands behind his back, absolutely certain, unsmiling.
```

> Single pose; keep framing consistent with the other witnesses.

### char.kirishima.normal

File: `chars/kirishima_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mr. Kirishima, 50, a court interpreter: tall and thin, silver hair parted precisely, frameless glasses, an immaculate charcoal suit, a court interpreter's badge, an empty notepad held at exactly forty-five degrees. Pose and expression: perfectly neutral, as if he were made of glass.
```

> Single pose; keep framing consistent with the other characters.

### char.callum.normal

File: `chars/callum_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Callum Reid, 27, a New Zealand ski instructor: tall and rangy, sun-bleached sandy hair under a grey beanie, a goggle tan around his eyes, light stubble, a red-and-black instructor's jacket with a small silver-fern patch on the shoulder, unzipped over a thermal top. Pose and expression: hands in his jacket pockets, an easy, open half-smile.
```

> All poses of callum must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.callum.worried

File: `chars/callum_worried.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Callum Reid, 27, a New Zealand ski instructor: tall and rangy, sun-bleached sandy hair, a goggle tan around his eyes, light stubble, a red-and-black instructor's jacket with a small silver-fern patch on the shoulder. Pose and expression: holding his grey beanie in both hands in front of him, jaw tight, eyes wide, trying to stay cheerful and failing.
```

> All poses of callum must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.callum.grin

File: `chars/callum_grin.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Callum Reid, 27, a New Zealand ski instructor: tall and rangy, sun-bleached sandy hair under a grey beanie pushed back, a goggle tan around his eyes, light stubble, a red-and-black instructor's jacket with a small silver-fern patch on the shoulder. Pose and expression: a huge relieved grin, one fist raised.
```

> All poses of callum must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kitano.normal

File: `chars/kitano_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mrs. Yukiko Kitano, 68, owner of a family ski lodge in Hokkaido: small and sturdy, short permed grey hair, rosy wind-burnt cheeks, reading glasses on a chain, a hand-knitted Nordic-pattern cardigan over a turtleneck, an apron, and a single brass office key on a red cord round her neck. Pose and expression: arms folded, firm and kind; the face of someone who has run a lodge for forty years.
```

> All poses of kitano must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.kitano.smile

File: `chars/kitano_smile.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Mrs. Yukiko Kitano, 68, owner of a family ski lodge in Hokkaido: small and sturdy, short permed grey hair, rosy wind-burnt cheeks, reading glasses on a chain, a hand-knitted Nordic-pattern cardigan, an apron, a brass key on a red cord round her neck. Pose and expression: holding out a steaming cup of tea in both hands, a warm, crinkly smile.
```

> All poses of kitano must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.tsuji.normal

File: `chars/tsuji_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Kohei Tsuji, 38, who runs a ski lodge's snowmobile tours and lives off his smile: a short, soft, round-shouldered man lost inside a padded bright-orange snowmobile suit two sizes too big and zipped to the chin, so that his outline is a bell with a head on top. An enormous brown fake-fur trapper hat with long ear flaps, a small weak chin, round cheeks, a wind-chapped pink nose, close-set anxious eyes, a thin hopeful moustache, a gap between his front teeth. Cream fleece lining shows at the collar and cuffs. His one prop is a smartphone in a plain black case. Dominant colour orange, supporting colour brown, accent cream. Both ear flaps are folded up over the hat and tied together on top, so his cold pink ears show.
Pose and expression: selling. One thumbs-up is pushed out towards the viewer at the end of a very short arm in a very fat sleeve, while the other hand, without his looking at it, slides the phone face-down into his chest pocket. An enormous gap-toothed salesman's smile that has not told his eyes about it: they are already checking whether you noticed the phone.
Framing: leave 40 px clear above the hat.
Consistency: the attached image is this man in this pose, already right in everything but the hat. Keep his face, clothes, pose, line weight and shading. Change only the ear flaps, which hang down in it, and the space above the hat.
```

> Reference: the first try at the new design. Both ears can be seen. Filled in black, he reads as a bell with a fur hat. He looks like nobody else in the cast, least of all the property developer. The phone screen is not visible. No watch.

### char.tsuji.sweat

File: `chars/tsuji_sweat.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Kohei Tsuji, 38, who runs a ski lodge's snowmobile tours and lives off his smile: a short, soft, round-shouldered man lost inside a padded bright-orange snowmobile suit two sizes too big and zipped to the chin, so that his outline is a bell with a head on top. An enormous brown fake-fur trapper hat with long ear flaps, a small weak chin, round cheeks, a wind-chapped pink nose, close-set anxious eyes, a thin hopeful moustache, a gap between his front teeth. Cream fleece lining shows at the collar and cuffs. His one prop is a smartphone in a plain black case. Dominant colour orange, supporting colour brown, accent cream. One ear flap has come untied and sticks straight up, like the ear of an alarmed dog; the other is still tied.
Pose and expression: both fat-sleeved arms are wrapped round the phone, muffling it against his chest, above y = 780 of 1200, as if it were a small animal trying to get out. The gap-toothed smile is still there but has gone square and stiff, sweat runs down his round cheeks, and his close-set eyes are looking down at the phone.
Consistency: the attached image (the new tsuji_normal) is Tsuji. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression. The one raised ear flap is deliberate.
```

> Reference: the new chars/tsuji_normal. One flap up, one tied. The phone is recognisable even though it is half hidden. Sweat drops lie on the skin, not in the air.

### char.tsuji.breakdown

File: `chars/tsuji_breakdown.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Kohei Tsuji, 38, who runs a ski lodge's snowmobile tours and lives off his smile: a short, soft, round-shouldered man lost inside a padded bright-orange snowmobile suit two sizes too big and zipped to the chin, so that his outline is a bell with a head on top. An enormous brown fake-fur trapper hat with long ear flaps, a small weak chin, round cheeks, a wind-chapped pink nose, close-set anxious eyes, a thin hopeful moustache, a gap between his front teeth. Cream fleece lining shows at the collar and cuffs. His one prop is a smartphone in a plain black case. Dominant colour orange, supporting colour brown, accent cream. The ear flaps have come untied.
Pose and expression: he can still hear his own footsteps. With both fists he has yanked the long ear flaps down and clamps them over his ears, dragging the hat down to his eyebrows. His shoulders are hunched up to meet his fists, his elbows stick straight out to the sides, his eyes are screwed shut and his mouth is a small, trembling, crooked line. He is listening, not shouting. The big orange suit has sagged round him as if someone had let the air out.
The phone is gone.
Consistency: the attached image (the current tsuji_breakdown) is this picture already, right in everything but one thing. Change only the top of the hat: take away the bow and the two folded-up flaps beside it, so that the crown is one plain, round dome of fur. The only flaps are the two he is holding down over his ears. Keep everything else exactly as it is.
```

> Reference: chars/tsuji_breakdown.webp, the picture to retouch. The flaps that were tied up in tsuji_normal are the ones in his hands now, so nothing is left on top. The face, the fists and the outline of the body do not change.

### char.arai.normal

File: `chars/arai_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Shinpei Arai, 58, a mystery novelist: thin, wild grey hair, round tortoiseshell glasses, a tweed jacket with elbow patches over a reindeer-pattern ski-lodge sweater, a fountain pen behind one ear and a fat, overstuffed notebook. Pose and expression: chewing the end of his pen, peering over his glasses as if you were a suspect.
```

> All poses of arai must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.arai.excited

File: `chars/arai_excited.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama: clean confident lineart, flat cel shading with one soft shadow tone, expressive slightly exaggerated poses and faces. Palette anchored on deep indigo #1c2236, vermilion #d23c2a, washi cream #f4ecdc and muted gold #c9a24a, with natural skin, hair and clothing colours. Framed from the knees or waist up, facing the viewer, centred, feet or lower body may be cut off by the bottom edge. Transparent background (PNG with alpha). No text, no logos, no watermark. Original character design: do not imitate any existing game's characters.

Shinpei Arai, 58, a mystery novelist: thin, wild grey hair, round tortoiseshell glasses, a tweed jacket over a reindeer-pattern ski-lodge sweater, a fat notebook. Pose and expression: both arms flung wide, acting out a dramatic sound effect, eyes huge behind his glasses, notebook flapping in one hand.
```

> All poses of arai must share the same design, scale and framing so swapping between them doesn't jump. Head at roughly the same height in every pose.

### char.haru.dock

File: `chars/haru_dock.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds: small, slight and quick, a chin-length black bob held back on one side by a yellow hair clip, bright dark eyes, thin gold hoop earrings, an oversized cream cardigan with round gold buttons over a navy-and-white striped top, navy trousers with a brown belt, a small round watch on a brown strap. Dominant colour cream, supporting colour navy. No lanyard, no ID card, no pen, no sticky notes: they have been taken from her. The cardigan is buttoned all the way up, and the second button from the top is in the wrong hole, so the neckline sits crooked.
Pose and expression: standing in the dock, about to speak for herself. Very straight and very still, feet together, both empty hands held flat one over the other in front of her, above y = 750 of 1200, exactly where she would normally hold her notepad. Chin level, looking directly at the viewer, not smiling and not crying: frightened, honest, and going to say it anyway. Her outline is narrow and closed, the opposite of her usual open elbows.
Consistency: the attached image (haru_sad) is Haru. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: chars/haru_sad.webp (she has no lanyard there). No lanyard, pen, notes or phone. She is not smiling, and there are no tears. The crooked button near her collar can be seen at phone size. The rail of the dock covers everything below about y = 800. Head the same size as in haru_sad and haru_normal. The heights are what we asked for, not what a tool will hit: her hands came out about 100 px lower, so the game shows this pose a little smaller (`framing` in src/ui/faces.ts).

### char.haru.grade

File: `chars/haru_grade.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds: small, slight and quick, a chin-length black bob held back on one side by a yellow hair clip, bright dark eyes, thin gold hoop earrings, an oversized cream cardigan with round gold buttons over a navy-and-white striped top, navy trousers with a brown belt, a small round watch on a brown strap. Dominant colour cream, supporting colour navy. A red lanyard with an interpreter's ID card.
Pose and expression: giving a mark out of ten. One arm is stretched straight out towards the viewer, holding up a single large square neon-pink sticky note, flat and square to the camera, like a judge holding up a score card. The note is completely blank, unwrinkled and evenly lit; only her thumb and one fingertip touch its bottom corner. Her other hand rests on her hip with a pen between the fingers. Head tilted a little, one eye closed as if measuring the viewer, mouth pressed into a line that is trying not to be a smile.
The note is the biggest shape in the upper right quarter of the picture and does not cover her face. It is the only pink thing in the picture.
Consistency: the attached image (haru_normal) is Haru. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: chars/haru_normal.webp. The note is blank, almost square to the camera (under 8 degrees of tilt), and at least 200 px wide. No finger crosses the middle of the note. Face fully visible. Report the four corner positions of the note in pixels, so the game can write on it.

### char.judge.stern

File: `chars/judge_stern.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Judge Hanamura, late 60s, who presides over a Tokyo court: a heavy, broad old man shaped like a mountain, with a big square face, long ear lobes, a small mole on one cheek, short swept-back white hair, and enormous bushy white eyebrows that do most of his talking. He wears a plain black Japanese judicial robe with very wide sleeves and a white inner collar. His one prop is a plain cream folding fan with gold outer ribs. Dominant colour black, supporting colour white, accent gold.
Pose and expression: he has just snapped the fan shut. One fist holds the closed fan (the one in the attached image: even closed, it is a little wider at the tip) upright in front of his chest like a ruler; the other hand is held out flat at chest height, palm down, pressing for silence. Chin tucked in, eyebrows crushed down so far that they half hide his eyes, mouth a hard downward curve. Disappointed rather than furious.
Framing: seated, seen from the waist up; the robe is cut off by the bottom edge as in the attached image. Both hands and the fan are as high as they are in the attached image, or higher; the game hides the bottom of the picture behind his bench. Do not draw a chair, a bench or a desk.
Consistency: the attached image (the new judge_normal) is the judge. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: the new chars/judge_normal. The closed fan is vertical and its outline is clear against the black robe. The eyebrows partly cover the eyes. Can be told from judge_normal at 100 px high.

### char.judge.proverb

File: `chars/judge_proverb.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Judge Hanamura, late 60s, who presides over a Tokyo court: a heavy, broad old man shaped like a mountain, with a big square face, long ear lobes, a small mole on one cheek, short swept-back white hair, and enormous bushy white eyebrows that do most of his talking. He wears a plain black Japanese judicial robe with very wide sleeves and a white inner collar. His one prop is a plain cream folding fan with gold outer ribs. Dominant colour black, supporting colour white, accent gold.
Pose and expression: savouring a proverb of his own choosing. The fan is spread to a quarter circle and held beside his cheek; the other hand lifts one finger. Eyes closed, eyebrows floating up and outwards, a small, deeply satisfied smile that pushes his cheeks out. He is the only person in the room enjoying this.
Framing: seated, seen from the waist up; the robe is cut off by the bottom edge as in the attached image. Both hands and the fan are as high as they are in the attached image, or higher; the game hides the bottom of the picture behind his bench. The fan is plain cream with no picture on it. Do not draw a chair, a bench or a desk.
Consistency: the attached image (the new judge_normal) is the judge. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: the new chars/judge_normal. The fan is spread to a quarter circle, clearly more open than in judge_normal, and blank. The smile is small and private, not a laugh. The raised finger is a clear shape beside the head, not lost against the robe.

### char.judge.startled

File: `chars/judge_startled.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Judge Hanamura, late 60s, who presides over a Tokyo court: a heavy, broad old man shaped like a mountain, with a big square face, long ear lobes, a small mole on one cheek, short swept-back white hair, and enormous bushy white eyebrows that do most of his talking. He wears a plain black Japanese judicial robe with very wide sleeves and a white inner collar. His one prop is a plain cream folding fan with gold outer ribs. Dominant colour black, supporting colour white, accent gold.
Pose and expression: caught off guard and hiding it badly. The fan is snapped fully open and held up in front of his nose and mouth, so only his eyes show above it: perfectly round, with tiny pupils. The enormous eyebrows have shot so far up his forehead that they nearly touch his hairline. The other hand grips the front of his own robe. He is leaning back a little.
Framing: seated, seen from the waist up; the robe is cut off by the bottom edge as in the attached image. Both hands and the fan are as high as they are in the attached image, or higher; the game hides the bottom of the picture behind his bench. The fan is plain cream with no picture on it. Do not draw a chair, a bench or a desk.
Consistency: the attached image (the new judge_normal) is the judge. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: the new chars/judge_normal. The open fan makes a clear half-circle under the eyes. The eyebrows are at the hairline. Funny at a glance, but still a judge.

### char.amagi.hit

File: `chars/amagi_hit.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Prosecutor Seiji Amagi, 35, the most precisely ironed man in Japan. Tall, very slim, narrow-shouldered, with a long straight neck: his whole outline is one vertical line, like a closed umbrella. A long oval face, high cheekbones, narrow grey eyes, thin level eyebrows, rimless rectangular glasses. Black hair divided by a ruler-straight side parting, combed flat and glossy like lacquer, short above the ears, with the first silver at the temples. A long single-breasted aubergine-purple suit jacket #4b2140 buttoned to the top and falling to mid-thigh, matching trousers, a high plain white collar, a narrow pale-grey tie, one small round silver lapel badge. The sleeves have a single knife-sharp pressed crease and the cloth has no wrinkles at all. He always carries one object: a thick, palm-sized dictionary with a blank dark-green cloth cover and well-thumbed page edges, tied shut crosswise with vermilion cord, like a parcel; the cord ends in two small tassels. Dominant colour aubergine, supporting colour pale grey, accent the vermilion cord.
Pose and expression: the first crease in his jacket. The defence has just landed a point. He has been knocked half a step back; his shoulders are no longer level. One lock of the lacquered hair has sprung loose and stands up, his glasses have slipped down his nose, and for the only time his jacket is creased across the middle. Both hands clutch the dictionary tight against his ribs, and one loop of the red cord has slid off its corner. His jaw is tight, his lips are pressed shut, and his widened eyes look off to one side, already rearranging his case.
Framing: the same crop as the attached image. The book and both hands are no lower than the hand in the attached image; the game hides the bottom of the picture behind his desk.
Consistency: the attached image (the new amagi_normal) is Amagi. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression. The loose lock, the slipped glasses, the slack cord and the creased jacket are deliberate.
```

> Reference: the new chars/amagi_normal. He is rattled, not comic: no open mouth and no huge sweat drops. The slipped cord loop can be seen. Beside amagi_normal, the whole figure has clearly shifted off the vertical.

### char.amagi.english

File: `chars/amagi_english.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Prosecutor Seiji Amagi, 35, the most precisely ironed man in Japan. Tall, very slim, narrow-shouldered, with a long straight neck: his whole outline is one vertical line, like a closed umbrella. A long oval face, high cheekbones, narrow grey eyes, thin level eyebrows, rimless rectangular glasses. Black hair divided by a ruler-straight side parting, combed flat and glossy like lacquer, short above the ears, with the first silver at the temples. A long single-breasted aubergine-purple suit jacket #4b2140 buttoned to the top and falling to mid-thigh, matching trousers, a high plain white collar, a narrow pale-grey tie, one small round silver lapel badge. The sleeves have a single knife-sharp pressed crease and the cloth has no wrinkles at all. He always carries one object: a thick, palm-sized dictionary with a blank dark-green cloth cover and well-thumbed page edges, which he has always kept tied shut like a parcel; its vermilion cord, untied in this picture, ends in two small tassels. Dominant colour aubergine, supporting colour pale grey, accent the vermilion cord.
The vermilion cord hangs loose over his wrist.
Pose and expression: the dictionary lies open on one palm, its pages dense with grey marks that are not readable letters and bristling with dozens of tiny paper page markers. One finger of the other hand keeps his place on the page. He looks up from it at the viewer, chin slightly lowered, mouth closed and level, eyes direct: for once, nothing is hidden. He is not smiling and not sad. Still straight-backed, but the outline has opened.
Framing: the same crop as the attached image. The book and both hands are no lower than the hand in the attached image; the game hides the bottom of the picture behind his desk.
Consistency: the attached image (the new amagi_normal) is Amagi. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression. The open book and the untied cord are deliberate.
```

> Reference: the new chars/amagi_normal. The untied cord can be seen at phone size. No readable letters on the pages. The face has to carry both a dry joke and a confession in court, so it is open and serious, with no smile.

### char.kanda.sleep

File: `chars/kanda_sleep.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Kanda, 34, assistant manager of a convenience store: side-parted black hair, a friendly forgettable face, a light-blue polo shirt with a navy collar, red-and-white trim on the sleeves, a small white cloud emblem on the chest, a blank staff badge, dark trousers with a brown belt, a black watch.
Pose and expression: miming "I was asleep". His palms are pressed together and laid against one cheek like a pillow, and his head is tilted onto them. He has a sweet, sleepy smile, one eye peacefully closed, and the other eye half open, with the whole iris showing, checking whether you believe him.
Consistency: the attached image (the current kanda_sleep) is this picture already, right in everything but one thing. Change only the half-shut eye: open it until the whole iris shows. Keep everything else exactly as it is.
```

> Reference: chars/kanda_sleep.webp, the picture to retouch. The mime can be read without any words. The one open eye can be seen at phone size: it is the tell. No "Z" symbols or other marks.

### cut.ollie.stamp

File: `cuts/ollie_stamp.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Hands: visible, complete, five fingers each, and doing something specific.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

The right forearm and fist of Ollie Grant, a young English barrister, driving a seal stamp down onto the page: a close-up action picture with no face in it. The arm comes in from the upper right corner and punches down towards the lower left. The fist grips a stout round wooden seal, as thick as a broom handle, with wet vermilion ink shining on its lower rim. The sleeve of a crumpled mid-blue suit has ridden up over a white shirt cuff; stuck to the cuff is one small, blank, neon-pink sticky note, its loose corner lifted by the wind. The end of a vermilion tie whips across behind the wrist. Fair, freckled skin; white knuckles; strong foreshortening, with the fist and the seal the largest things in the picture.
Framing: a wide 16:9 picture on a transparent background. The arm fills the picture from corner to corner and is cut off by the right-hand edge. This is the one picture in the set drawn from a dramatic angle.
Paint only the arm, the seal, the note and the tie end: no paper, no desk, no impact lines. The face of the seal is not visible and there is no writing anywhere.
```

> Reference: the new faces/ollie_sheet for the suit, cuff and tie. One arm and one hand with five fingers. No face, no text. Reads in under half a second at 375 px wide. The pink note is on the cuff (in case 1 Haru says "Hold out your sleeve").

### char.haru.outrage

File: `chars/haru_outrage.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds: small, slight and quick, a chin-length black bob held back on one side by a yellow hair clip, bright dark eyes, thin gold hoop earrings, an oversized cream cardigan with round gold buttons over a navy-and-white striped top, navy trousers with a brown belt, a small round watch on a brown strap. Dominant colour cream, supporting colour navy. A red lanyard with an interpreter's ID card, swinging out to one side.
Pose and expression: a crime has been committed, and it is about lunch. One arm is flung out, rigid, pointing down and to the left at something outside the picture; the other hand clutches her pad of neon-pink sticky notes to her heart. She is up on her toes and leaning away in horror, hair swinging, eyebrows crushed together, eyes blazing, mouth a wide open square. Completely sincere.
The pad is the only pink thing in the picture.
Consistency: the attached image (haru_normal) is Haru. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: chars/haru_normal.webp. The pointing arm makes a long clean diagonal and is not cropped. Angry and grief-stricken at once, and funny. Head the same size as in haru_normal.

### char.haru.glass

File: `chars/haru_glass.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds: small, slight and quick, a chin-length black bob held back on one side by a yellow hair clip, bright dark eyes, thin gold hoop earrings, an oversized cream cardigan with round gold buttons over a navy-and-white striped top, navy trousers with a brown belt, a small round watch on a brown strap. Dominant colour cream, supporting colour navy. A red lanyard with an interpreter's ID card, hanging perfectly straight down the middle. The cardigan is neatly buttoned.
Pose and expression: working. She stands very straight with her hands folded one over the other at her waist; the pad of sticky notes is put away, with only a sliver of neon pink showing at the top of her cardigan pocket. Her face is emptied of herself: eyes half lowered and fixed on nothing, eyebrows flat, mouth small and open in the middle of someone else's sentence. Everything lively about her has been switched off on purpose, and only her fingers, pressed a little too tightly together, give her away.
Consistency: the attached image (haru_normal) is Haru. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: chars/haru_normal.webp. No smile, no eye contact with the viewer. Lanyard on, and centred (this is how it differs from haru_dock). The tense fingers can be seen.

### char.ban.lab

File: `chars/ban_lab.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Detective Mitsuko Ban, mid-40s, Tokyo police: a messy low black ponytail with grey strands, a rumpled beige trench coat with snack packets sticking out of the big pockets, sleeves pushed up, a creased white shirt, a loosened red tie, dark trousers, a police ID card on a navy lanyard (no legible text). Dominant colour beige, supporting colour navy.
Pose and expression: awake. She has straightened up out of her slouch, and for once her heavy eyelids are fully open: clear, level, dangerous eyes looking straight at the viewer. One hand holds up a single folded sheet of report paper between two fingers, blank side out. The other hand has forgotten what it was doing: a half-eaten cracker, lowered to hip height. Mouth closed. She is about to end someone's day with one sentence.
Consistency: the attached image (ban_normal) is Detective Ban. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: chars/ban_normal.webp. The eyes are clearly wide open compared with ban_normal. Taller and straighter than ban_normal. The paper is blank. The cracker is lowered and not being eaten.

### char.okada.normal

File: `chars/okada_normal.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Ms. Okada, 62, who founded a two-room law firm in Tokyo and has lost one case she never got over: short, square-shouldered and very upright, silver-grey hair cropped close like a cap and flattened by rain, a broad lined face with heavy eyelids, strong straight eyebrows that are still black, a wide mouth that rarely gives anything away. A long bottle-green raincoat, dark with rain across the shoulders, open over a plain charcoal dress with a high collar. Dominant colour bottle green, supporting colour charcoal, one small accent: round amber reading glasses hanging on a cord at her chest. A closed charcoal umbrella hooked over her left forearm, a few drops falling from its tip.
Pose and expression: she has just come through a door late at night and stopped. Weight on her back foot, her right hand still holding the edge of the open coat, her head level and her eyes lowered to something small in the viewer's hands: a pen she gave away nine years ago. Caught out, tender and tired, all at once, and trying to show only the last of them. The mouth is closed, one corner pulled in.
Her outline is a plain wide triangle, shoulders to hem, with the umbrella as its one sharp line.
```

> Reference: none for the design; chars/okami_normal.webp for line weight and size of head only. She is the firm's head and has been a voice on the phone for seven cases: this is the first time anyone sees her (Case 8, 5 February, 10:30 p.m., rain). She must not look like Mrs. Fujimura (okami) or Mrs. Kitano: no kimono, no bun, no apron. No pen in the picture.

### char.haru.delight

File: `chars/haru_delight.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds: small, slight and quick, a chin-length black bob held back on one side by a yellow hair clip, bright dark eyes, thin gold hoop earrings, an oversized cream cardigan with round gold buttons over a navy-and-white striped top, navy trousers with a brown belt, a small round watch on a brown strap. Dominant colour cream, supporting colour navy. A red lanyard with an interpreter's ID card.
Pose and expression: pure delight, for somebody else. She has just announced her friend's name to a whole room. One arm is thrown out to the side, open palm up, presenting him; her other fist is raised beside her cheek, squeezing a neon-pink sticky-note pad. She is up on her toes, so the lanyard has swung out to one side and the bob has flown back from her face. Eyes squeezed into happy curves, cheeks high, mouth wide open in the middle of a shout. No tears: this is triumph, not relief.
Consistency: the attached image (haru_normal) is Haru. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: chars/haru_normal.webp. The outstretched arm makes a wide sideways shape that no other Haru pose has; her whole hand stays inside the picture. The pad is blank. It must not look like haru_smile, where her hands are clasped and her eyes are wet. Used once, for the last line of the season: "Our interpreter is Ollie!"

### char.amagi.bow

File: `chars/amagi_bow.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Prosecutor Seiji Amagi, 35, the most precisely ironed man in Japan. Tall, very slim, narrow-shouldered, with a long straight neck: his whole outline is one vertical line, like a closed umbrella. A long oval face, high cheekbones, narrow grey eyes, thin level eyebrows, rimless rectangular glasses. Black hair divided by a ruler-straight side parting, combed flat and glossy like lacquer, short above the ears, with the first silver at the temples. A long single-breasted aubergine-purple suit jacket #4b2140 buttoned to the top and falling to mid-thigh, matching trousers, a high plain white collar, a narrow pale-grey tie, one small round silver lapel badge. The sleeves have a single knife-sharp pressed crease and the cloth has no wrinkles at all. He always carries one object: a thick, palm-sized dictionary with a blank dark-green cloth cover and well-thumbed page edges, which he has always kept tied shut like a parcel; its vermilion cord, untied in this picture, ends in two small tassels. Dominant colour aubergine, supporting colour pale grey, accent the vermilion cord.
Pose and expression: an apology, meant. He bows from the waist, forty-five degrees, towards the viewer, back perfectly flat, so that we see the top of the ruler-straight parting and the lacquered hair, and below it only the lowered eyelids, the slipped glasses and the closed mouth. Both arms are straight down with the hands flat on the front of his thighs. His hands are empty: the dictionary is tucked under his left arm, and for the first time its vermilion cord is untied and hangs loose in two straight ends. No smile, no tears, no drama. The stillness is the apology.
Framing: his head sits much lower than in the first attached image: the top of his hair is a quarter of the way down the picture. Keep the same scale and leave the space above him empty.
Consistency: the first attached image (amagi_normal) is Amagi. The second (kota_breakdown) shows another man making the same bow: take only the angle of the bow from it, nothing else. Keep the same face, hair, clothes, line weight and shading, and the same scale. Change only the pose and the expression.
```

> Reference: chars/amagi_normal for the man, chars/kota_breakdown for the angle of the bow only. Filled in black, he is a bent right angle where every other pose of his is a vertical line. The untied cord can be seen and hangs still. He is not grovelling: one clean formal bow, no hands on the floor. Used once, when he says ごめんなさい to Haru. Until it exists, the story tells the bow in words.

### char.ban.snow

File: `chars/ban_snow.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Detective Mitsuko Ban, mid-40s, Tokyo police: a messy low black ponytail with grey strands, a rumpled beige trench coat with snack packets sticking out of the big pockets, sleeves pushed up, a creased white shirt, a loosened red tie, dark trousers, a police ID card on a navy lanyard (no legible text). Dominant colour beige, supporting colour navy.
Pose and expression: a roof has just emptied itself on her. A thick, soft slab of snow sits on her head like a badly fitted hat, with a second heap on each shoulder, more in the open collar and in the coat pockets, and a few clumps stuck to her fringe. She has not moved. Her arms hang at her sides under the weight, except for one hand held up at chest height, carefully keeping a half-eaten rice ball clear of the snow. Heavy eyelids exactly half shut, flat mouth, one cheek full: she is still chewing.
Consistency: the attached image (ban_normal) is Detective Ban. Keep the same face, hair, clothes, line weight and shading, and the same size of head and width of shoulders. Change only the pose and the expression.
```

> Reference: chars/ban_normal.webp. The snow is clean white with one pale blue-grey shadow tone and a readable outline, heaped, not sprinkled. The rice ball is untouched by it. Deadpan: no shivering, no steam, no comic veins. Her face is fully visible. Used once, in The Sound of Snow, just after ドサッ.

### char.kirishima.bare

File: `chars/kirishima_bare.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Mr. Kirishima, 50, a court interpreter: tall and thin, silver hair parted precisely, a long lined face, an immaculate charcoal suit with a white shirt and a dark tie, a small court interpreter's badge on the lapel. Dominant colour charcoal, supporting colour silver.
Pose and expression: he has taken off his glasses. The frameless spectacles hang folded from the fingertips of one hand, raised to mid-chest against the dark jacket, the whole pair above y = 800 of 1200; the other hand holds his empty notepad against his chest, no longer at an exact angle, a little crooked. Without the lenses his face is suddenly a person's: deep-set tired eyes, red marks on both sides of his nose where the glasses sat, crow's feet, eyebrows drawn up in the middle. He looks straight at the viewer for the first time. His lips are parted, as if for once the sentence were his own.
Consistency: the attached image (the current kirishima_bare) is this picture already, right in everything but one thing. Change only the lowered arm: raise it so that the glasses hang in front of his chest, beside the notepad and not over it. Keep everything else exactly as it is.
```

> Reference: chars/kirishima_bare.webp, the picture to retouch. Transparent background: the grey vignette behind him in the reference is a fault, do not copy it. The eyes are the point: clearly larger, softer and older than in kirishima_normal. The glasses in his hand can be seen at phone size. No tears. Used in The First Word, from the line "Without them he looks like somebody."

### char.kuze.hit

File: `chars/kuze_hit.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, heavier on the outer contour than on the inner folds; flat cel shading with exactly one soft shadow tone, no gradients, no painterly texture.
Light: one soft, neutral-warm key light from the upper left and slightly in front, so shadows fall towards the right of the picture. No rim light, no coloured light, no glow.
Design: build the figure from one big simple shape that can be recognised when it is filled in solid black. One dominant clothing colour covers most of the figure, with one supporting colour and one small accent, exactly as named below. Draw only the clothes, jewellery and props that are listed; add nothing.
Camera: at the character's own eye level, straight on. The head is upright and the chin level unless the pose says otherwise.
Face: draw the age, weight and bone structure described, not a standard handsome or pretty face. The expression is the one described and is carried by the eyebrows, eyes and mouth together.
Hands: visible, complete, five fingers each, and doing something specific.
Canvas: 3:4 portrait, 900x1200, transparent background (PNG with alpha) with clean edges. Unless a Framing line below says otherwise: one figure, centred, cut off cleanly by the bottom edge at mid-thigh, with clear space above the hair and on both sides, and no part of the hair, hands or clothes cropped.
Paint only the person and what they hold or wear: no furniture, no floor, no door, no cast shadow on the ground, no impact lines, motion lines, sparkles or symbols around the figure (the game animates those itself).
No text, no logos, no watermark. Original character design.

Detective Kuze, 45, Tokyo police: lean, grey crew cut, narrow eyes, a plain grey suit with a dark tie, a battered notebook. Dominant colour grey, supporting colour black.
Pose and expression: certainty, leaking. His hands have come out from behind his back: one holds the battered notebook open in front of him, the other has stopped halfway with a pencil. His head is bent to the page and his eyes are on it, not on the viewer: he has just reread his own handwriting and found the mistake. One eyebrow is higher than the other. His mouth is closed, a small, sour, crooked line with no teeth showing. His ears are red. His feet have not moved, and that costs him.
Consistency: the attached image (the current kuze_hit) is this picture already, right in everything but one thing. Change only the face: the eyes look down at the notebook, the mouth is closed with no teeth showing, and the ears are red. Keep everything else exactly as it is.
```

> Reference: chars/kuze_hit.webp, the picture to retouch. The pages of the notebook face him, so no writing is visible. Embarrassed, not angry and not beaten: he is an honest man who misread a word. No sweat drops. Used in Three Kinds of Hashi: "Normally, it's bridge."

## Name-plate faces (16)

WebP, 256×256, shown in a circle beside the speaker's name.

### face.ollie

File: `faces/ollie.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Ollie Grant, 29, an English defence barrister from Manchester three weeks into working in Tokyo: tall, short auburn hair pushed back, light freckles and stubble, green eyes, earnest slightly lost expression. Crumpled navy suit, loosened vermilion tie, a small round vermilion enamel lapel pin shaped like a seal stamp.
```

### face.haru

File: `faces/haru.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds, exactly as in her full portraits (chars/haru_normal.webp is the reference): a chin-length black bob held back on one side by a yellow hair clip, bright alert eyes, a grin mid-sentence, a cream cardigan over a navy-and-white striped top, the lanyard of an interpreter's ID card. Not a shrine maiden, no kimono: a modern student.
```

> Haru is the face of the game; she appears in the name plate whenever she speaks. A full-body portrait for the title screen would be a welcome extra.

### face.haru_normal

File: `faces/haru_normal.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

A square crop of Haru's head and shoulders from her full portrait (chars/haru_normal.webp) on plain cream #f3e6d2: head tilted back, a small determined smile, pen raised.
```

### face.haru_sad

File: `faces/haru_sad.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

A square crop of Haru's head and shoulders from her full portrait (chars/haru_sad.webp) on plain cream #f3e6d2: brows up, teeth gritted, holding herself.
```

### face.haru.sheet

File: `faces/haru_sheet.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, flat cel shading with exactly one soft shadow tone, one soft neutral-warm key light from the upper left.
An expression sheet: a landscape 3:2 canvas divided evenly into three columns and two rows, giving six equal square cells. Each cell holds the same person's head and the tops of the shoulders, facing the viewer, the same size and in the same position in every cell, centred, with clear space above the hair, so that each cell can be cropped to a circle. One flat washi-cream background #f4ecdc across the whole sheet, with no lines, borders, captions or numbers between the cells.
These faces are shown very small, about the size of a fingernail: push each expression until it can be told apart at 44 pixels, using big clear shapes for the eyebrows, eyes and mouth. Same hair, same clothes, same line weight in all six.
No text, no logos, no watermark. Original character design.

Koharu "Haru" Ono, 19, a student interpreter raised between Osaka and Leeds: small, slight and quick, a chin-length black bob held back on one side by a yellow hair clip, bright dark eyes, thin gold hoop earrings, an oversized cream cardigan with round gold buttons over a navy-and-white striped top, navy trousers with a brown belt, a small round watch on a brown strap. Dominant colour cream, supporting colour navy. A red lanyard with an interpreter's ID card. The six expressions, left to right, top row then bottom row:
1. Mid-sentence grin, one eyebrow up, sure of herself: her everyday face.
2. Whispering a secret: one hand cupped beside her mouth, eyes slid towards the viewer, eyebrows raised.
3. "Glass": the working interpreter. All personality switched off: eyes half lowered and looking at nothing, eyebrows flat, mouth small and just open.
4. Outrage: eyebrows crushed together, mouth a wide open square, eyes blazing.
5. Delight: eyes squeezed into two happy arcs, huge open smile, shoulders up.
6. Soft: a small, real, unguarded smile, eyebrows relaxed, eyes warm.
Consistency: the attached image is Haru; all six heads are the same girl in the same clothes.
```

> Reference: chars/haru_normal.webp (design), faces/haru.webp (the first cell). Six cells of 512x512; each head is the same size and in the same place in its cell. Shrink the sheet until each cell is 44 px: all six can still be told apart. Cell 3 has no emotion at all, and cell 6 is clearly quieter than cell 5. Yellow clip on the same side in all six; no pink anywhere.

### face.haru.whisper

File: `faces/haru_whisper.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Whispering a secret: one hand cupped beside her mouth, eyes slid towards the viewer, eyebrows raised. Cropped from cell 2 of face.haru.sheet.
```

> 512×512 crop from the corresponding face.haru.sheet cell.

### face.haru.glass

File: `faces/haru_glass.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Glass, the working interpreter: eyes half lowered and looking at nothing, eyebrows flat, mouth small and just open. Cropped from cell 3 of face.haru.sheet.
```

> 512×512 crop from the corresponding face.haru.sheet cell.

### face.haru.outrage

File: `faces/haru_outrage.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Outrage: eyebrows crushed together, mouth a wide open square, eyes blazing. Cropped from cell 4 of face.haru.sheet.
```

> 512×512 crop from the corresponding face.haru.sheet cell.

### face.haru.delight

File: `faces/haru_delight.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Delight: eyes squeezed into two happy arcs, huge open smile, shoulders up. Cropped from cell 5 of face.haru.sheet.
```

> 512×512 crop from the corresponding face.haru.sheet cell.

### face.haru.soft

File: `faces/haru_soft.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Soft: a small, real, unguarded smile, eyebrows relaxed, eyes warm. Cropped from cell 6 of face.haru.sheet.
```

> 512×512 crop from the corresponding face.haru.sheet cell.

### face.ollie.sheet

File: `faces/ollie_sheet.webp` · status: final

```text
Modern anime visual-novel character art for a comic courtroom drama. Clean confident dark lineart, flat cel shading with exactly one soft shadow tone, one soft neutral-warm key light from the upper left.
An expression sheet: a landscape 3:2 canvas divided evenly into three columns and two rows, giving six equal square cells. Each cell holds the same person's head and the tops of the shoulders, facing the viewer, the same size and in the same position in every cell, centred, with clear space above the hair, so that each cell can be cropped to a circle. One flat washi-cream background #f4ecdc across the whole sheet, with no lines, borders, captions or numbers between the cells.
These faces are shown very small, about the size of a fingernail: push each expression until it can be told apart at 44 pixels, using big clear shapes for the eyebrows, eyes and mouth. Same hair, same clothes, same line weight in all six.
No text, no logos, no watermark. Original character design.

Ollie Grant, 29, an English defence barrister from Manchester, three weeks into working in Tokyo: a long, bony, open face, fair freckled skin that blushes easily, clean-shaven, green eyes, short auburn hair pushed back off the forehead with one tuft that will not lie flat, ears that stick out slightly. A crumpled mid-blue suit, a white shirt with one collar point bent up, a loosened vermilion tie, a small round vermilion enamel lapel pin. The six expressions, left to right, top row then bottom row:
1. Earnest and alert, eyebrows slightly raised, a hopeful half-smile: his everyday face.
2. Certain: eyebrows down, eyes bright and fixed, the start of a grin. He has got it.
3. A wince: one eye screwed shut, teeth gritted, shoulders up round his ears.
4. Reading: squinting hard at something just below the viewer, a pencil behind one ear, lips pushed out as he sounds out a word.
5. Baffled: eyebrows at two different heights, mouth slightly open, blushing.
6. Quietly touched: a small, crooked, genuine smile, eyes down.
All six heads are the same man in the same clothes.
```

> Reference: none for the face; faces/haru.webp for line weight and scale. Six cells of 512x512; each head is the same size and in the same place in its cell. All six can be told apart at 44 px. Clean-shaven, fair and freckled, hair pushed back: cannot be mistaken for Leo. The pencil is in cell 4 only.

### face.ollie.sure

File: `faces/ollie_sure.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Certain: eyebrows down, eyes bright and fixed, the start of a grin. He has got it. Cropped from cell 2 of face.ollie.sheet.
```

> 512×512 crop from the corresponding face.ollie.sheet cell.

### face.ollie.wince

File: `faces/ollie_wince.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

A wince: one eye screwed shut, teeth gritted, shoulders up round his ears. Cropped from cell 3 of face.ollie.sheet.
```

> 512×512 crop from the corresponding face.ollie.sheet cell.

### face.ollie.read

File: `faces/ollie_read.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Reading: squinting hard at something just below the viewer, a pencil behind one ear, lips pushed out as he sounds out a word. Cropped from cell 4 of face.ollie.sheet.
```

> 512×512 crop from the corresponding face.ollie.sheet cell.

### face.ollie.baffled

File: `faces/ollie_baffled.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Baffled: eyebrows at two different heights, mouth slightly open, blushing. Cropped from cell 5 of face.ollie.sheet.
```

> 512×512 crop from the corresponding face.ollie.sheet cell.

### face.ollie.warm

File: `faces/ollie_warm.webp` · status: final

```text
Head-and-shoulders crop of the same character as their full portrait, same lineart and palette, facing the viewer, on a flat washi-cream background #f4ecdc, centred so it survives a circular crop. No text.

Quietly touched: a small, crooked, genuine smile, eyes down. Cropped from cell 6 of face.ollie.sheet.
```

> 512×512 crop from the corresponding face.ollie.sheet cell.

## Backgrounds (47)

WebP. Painted ones are 1080×1350 (4:5); rendered ones are 1080×1760, made by `node scripts/art/render.mjs <id>` from the scene files in scripts/art/places/. The character stands in the middle third.

### bg.cam_till

File: `bg/cam_till.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

Security-camera view from high in a corner of a small Tokyo convenience store at night: the till counter below, rain streaking the front window, cold fluorescent light. At the register, seen from directly behind, a figure in a light-blue polo with red, white and navy stripes on the collar and cuffs lifts a fold of banknotes out of the open cash drawer. A lamp glares on the lens exactly where the head is, and the arms are in deep shadow. Grainy, slightly fish-eyed CCTV look with a faint green tint and scan lines, but no on-screen text or timestamp.
```

### bg.visiting

File: `bg/visiting.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The far side of a police-station visiting room, seen through glass: painted concrete in tired pale green with a darker band to waist height, a single cold fluorescent tube, a small barred window up on the left, an officer's empty steel chair in the left corner, and on the right a blue-grey steel door with a little wired-glass pane. Lino floor. Nothing here belongs to anyone. The middle is an empty wall, waiting for a face.
```

### bg.store

File: `bg/store.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Inside Kumo Mart, a small Tokyo convenience store of our own invention (light blue and white, a plain cloud for a badge), three o'clock on a wet afternoon in the June rains, closed for a police investigation. Grey-green daylight comes through the glass front; outside, rain falls on a shining street and hydrangeas in blue and violet press against the panes. The automatic doors are crossed with yellow and black tape. On the left, tall shelves of snacks and, facing us, a chilled case of rice balls: full on the top and bottom shelves, completely empty on the middle one, which has a yellow edge. On the right, the counter with the till, a small printer with a length of receipt paper hanging out of it, and a warm case of steamed buns; a cloud sign hangs over it and a camera dome sits in the ceiling. Clean pale tiles. Somebody's livelihood, interrupted.
```

### bg.corridor

File: `bg/corridor.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The narrow back corridor of a convenience store: a grey steel staff door to the alley on one side with a tall black umbrella stand beside it, the thick insulated door of a walk-in cooler on the other with frost at its edges, stacked plastic delivery crates, a mop bucket, harsh overhead light.
```

### bg.office

File: `bg/office.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

A cramped convenience-store back office: a squat grey safe on the floor with a keypad on its door and a letterbox-style drop slot on top, a small desk with an open ledger and papers scattered on the floor, an overturned office chair, a corkboard with a pinned paper shift schedule (shapes only, no legible text), a wall calendar, a single window with rain-streaked glass.
```

### bg.firm_night

File: `bg/firm_night.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The same law office late at night, the ceiling light off and one desk lamp on. Its warm pool reaches the desk, the wall and the near end of the bookcase and gives up before the corners, which go blue. In the window the towers are black with scattered lit squares, some warm, some cool. Same bookcase, sticky notes, telephone and piles of paper. Two people who should have gone home hours ago.
```

### bg.lobby

File: `bg/lobby.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The defendants' lobby of a district court, 9:45 on a clear morning, any season: nerves. A corner of a plain modern hall seen at a slight angle. On the left a wall of tall oak-framed windows with pale office blocks across the street, and a long navy bench beneath them; in the corner a green pot plant; along the back wall oak panelling to waist height with bare plaster above, a second bench, a round clock at a quarter to ten, the oak door to the courtroom with a small blank sign over it, and at the right a white drinks machine lit from inside with rows of cans. Cool white sun comes in low from the left and lies across a polished stone floor in window-shaped bars. The middle of the wall is bare behind a head.
```

### bg.court

File: `bg/court.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Tokyo District Court, Pilot Courtroom 2, ten in the morning, seen whole from the public seats. A plain modern Japanese courtroom in pale oak: at the far end a long raised bench with three tall navy chairs, the wall behind it all narrow upright boards with a small door for the judges; the clerk's desk below; the prosecution's table on the left and the defence's on the right, facing each other; the witness stand in the middle, facing the bench; a low rail with a gate, then rows of navy seats at our feet. High windows on the left throw slanting morning sun across a blue-grey carpet. Flat ceiling panels of light. No flags, no gavel, no ornament: the room's only drama is how high the bench is. Small, orderly, watched.
```

### bg.ryokan

File: `bg/ryokan.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The entrance hall and front desk of an old family-run ryokan in the Hakone mountains: a raised polished-wood step where shoes come off, a neat row of house slippers, a dark wooden front desk with a small brass bell and a hanging lantern, a narrow staircase with a framed black-and-white photograph beside it (shape only), glass doors showing a green mountain garden. Warm late-afternoon light, quiet, a little faded.
```

### bg.kiri_room

File: `bg/kiri_room.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The Kiri room of a two-hundred-year-old inn in Hakone, a rainy-season afternoon in early July: beautiful and slightly too empty. Tatami mats with dark green edges run away from us to three paper screens glowing with soft green-white light from the garden. On the right, behind a polished post, an alcove in olive clay plaster holds a hanging scroll with one ink-brushed hill, a slim vase with a single pale hydrangea, and on its dark raised board a plain pale wooden box, open and empty, its lid leaning beside it. On the left, a low lacquer table with a tea tray nobody has used and indigo cushions. Board ceiling with dark battens.
```

### bg.sushi

File: `bg/sushi.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

A tiny ten-seat sushi bar in Tokyo, closed for the day: one long plank counter of pale cypress scrubbed almost white, ten stools, a glass tank of flounders by the sliding door, short indigo noren curtains, unlit paper lanterns, and police tape strung across the space behind the counter. Clean, quiet and a little sad. No legible text.
```

### bg.sushi_kitchen

File: `bg/sushi_kitchen.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The cramped back kitchen of a small sushi bar at night: steel benches, a drum-sized rice cooker, wooden rice tubs on a rack, wet floor tiles, the heavy steel door of a walk-in fridge, and a back door open onto a narrow rainy alley. A single bare bulb. No legible text.
```

### bg.sushi_kitchen_day

File: `bg/sushi_kitchen_day.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The kitchen of bg.sushi_kitchen at one in the afternoon: exactly the same picture with the rain gone, white July light in the alley behind the open back door, the lit window across the alley dark, and daylight on the wet floor.
```

### bg.market

File: `bg/market.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

Inside a vast wholesale fish market after the day's trading: wet concrete floor, stacks of white polystyrene boxes, low stalls with hand-written price boards (no legible text), coiled hoses, hanging lamps, a long aisle receding into the distance, late-afternoon light through high windows.
```

### bg.florist

File: `bg/florist.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

A tiny flower stall on a narrow Tokyo alley at dusk: steel buckets of roses, lilies and chrysanthemums, rolls of wrapping paper on a rail, a worktable under a warm lamp, and through the open front, across the alley, a sushi bar's indigo noren. Cosy and crowded. No legible text.
```

### bg.theatre

File: `bg/theatre.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The backstage corridor of an old Osaka comedy theatre: narrow, painted brick walls, posters of comedy double acts (no legible text), a call-board, a stage manager's desk with a lamp, stacked props, and a red fire door opening onto metal stairs. Warm work lights.
```

### bg.gakuya

File: `bg/gakuya.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

A small shared dressing room in a comedy theatre: two mirrors ringed with bulbs, two chairs, a rail of loud stage jackets with a giant folded paper fan hanging from it, a chalk outline on the lino floor, a yellow sticky note on one mirror. No legible text.
```

### bg.stage

File: `bg/stage.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

An Osaka manzai comedy stage seen from the stalls: a red curtain, a gold folding-screen backdrop, one stand microphone centre stage under a single spotlight, empty seats in the foreground. No legible text.
```

### bg.gion

File: `bg/gion.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

A narrow stone-paved lane of old wooden tea houses in Gion, Kyoto, on a night in the middle of November: dark lattice fronts, bamboo blinds, red paper lanterns, all lit, a willow gone yellow, a red maple in the glow from a main road at the end of the lane, dried brown-green hydrangea heads in a tub. No blossom, no people, no legible text.
```

### bg.ochaya

File: `bg/ochaya.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

A traditional eight-mat tea room in a Kyoto tea house: tatami, paper sliding doors, an alcove with a hanging scroll and a single white camellia in a bamboo vase, a square wooden brazier in the middle with an iron kettle on its coals. Soft afternoon light. No people, no legible text.
```

### bg.ochaya_kitchen

File: `bg/ochaya_kitchen.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The narrow kitchen of an old Kyoto tea house: a stone floor, a wooden back door to an alley, scrubbed wooden counters, neatly stacked lacquer trays, a stone sink with a single rice bowl in it. Cool light. No people, no legible text.
```

### bg.soba

File: `bg/soba.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Moriya Soba, a small family noodle shop by a canal in Fukagawa, Tokyo, just before nine on a February night, still open: home. Down the right side runs a long polished wooden counter with eight round stools in a row, the one nearest us with an indigo cushion; pots of chopsticks along it, stacked bowls and lacquer boxes on the shelf behind, blank wooden menu boards hanging from a beam, three round paper lamps glowing over it. At the far end an indigo curtain hangs in the kitchen doorway. At the back left is the sliding lattice front door with the blue night behind its paper and a small brass bell; beside it a row of coat hooks with three coats; at the near left a little table with somebody's bowl of soba still on it. Dark beams, warm plaster, a bare swept floor.
```

### bg.soba_kitchen

File: `bg/soba_kitchen.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The cramped kitchen of a soba shop: a big noodle-cutting board, a rolling pin, steaming pots, and a long wooden drawer pulled open, full of disposable chopsticks and a few lacquered pairs in paper sleeves with names written on them (no legible text). A back door to an alley.
```

### bg.bridge

File: `bg/bridge.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Moriya Bridge in Fukagawa, Tokyo, five o'clock on a clear, very cold February evening: small, plain and loyal. A little humped wooden footbridge leads straight away from us between simple rails; its four posts have round bronze caps and the near right one carries a small name plate. Under it black canal water between stone walls, with a slope of dead winter grass at the near left where a person could kneel. At the right stands one street lamp, just lit, with a small white camera on an arm pointing at the bridge. Twenty steps beyond, on the left, is a low tiled soba shop with its lattice window and doorway glowing, an indigo half-curtain and a round paper lantern; dark houses, a bare willow and telegraph wires on the right. The sky is deep blue going to dusty pink. The lamp warms the planks and nothing else.
```

### bg.lodge

File: `bg/lodge.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The lobby of a small family-run ski lodge in Niseko, Hokkaido, at dusk: a big cast-iron wood stove glowing, dark wooden beams, Nordic-pattern cushions on worn sofas, a front desk with a key board of brass hooks beside it (no legible text), skis in a rack by the door, a tall window with heavy snow piled on the sill outside. Warm amber light against blue snow.
```

### bg.lodge_night

File: `bg/lodge_night.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The lobby of bg.lodge at ten at night: exactly the same picture with a dark, starry sky and blue-black snow outside the tall window, and the room lit only by the stove and the lamps.
```

### bg.lodge_office

File: `bg/lodge_office.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

A small cluttered office behind a ski lodge's front desk: a wooden desk with its drawer pulled right out, an empty grey cash box upside down on the floor, the window above the desk smashed with jagged edges and a snowy slope under a pink and violet sunset beyond, papers lifting in the draught, no glass on the floor (the window was broken outwards), a wall calendar with a mountain photo, and an old-fashioned door lock with an empty keyhole.
```

### bg.snow_yard

File: `bg/snow_yard.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The yard of a small ski lodge in Hokkaido, four o'clock on a still January afternoon at twelve below, the sun nearly down, drawn so that it reads as a map of the crime. Left: the log end wall of the lodge, its eaves thick with snow and hung with icicles, one window lit and the next one, the office, smashed to a black hole with splinters round the frame, and the broken glass lying on top of the snow beneath it. Middle: a trench of a path shovelled through knee-deep powder, packed hard and blue with shadow. Right: a small staff cabin whose tin roof has let go of its snow, all of it heaped against the door, with a narrow trench dug through the heap from the path to the dark door. One line of boot prints leaves the office window, crosses the path and ends on the heap beside the trench. Two birches, snow-loaded firs, a pale volcano far off. The last peach light grazes the crests under a pink and violet sky; everything else is blue and silent.
```

### bg.drying_room

File: `bg/drying_room.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

A narrow boot-drying room in a ski lodge: wooden racks of ski boots in pairs, each under a small paper name label (no legible text), gloves pegged on a line, a wall heater, switched off and dark, with a round dial timer, a small window frosted over, dry floorboards. Dim, chilly, smells-of-wet-wool atmosphere.
```

### bg.court_bench

File: `bg/court_bench.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The same courtroom, camera looking up at the presiding judge's place from the floor. Pale oak boards run upright behind it from edge to edge, the gaps between them soft so they stay quiet behind a face. The two side judges' navy chairs stand empty at the left and right edges. Morning sun from the left catches the platform. The middle is left bare for the judge, who is drawn with their own chair.
```

### bg.court_prosecution

File: `bg/court_prosecution.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The same courtroom, camera turned to the prosecution's side. Two high windows show pale blue sky and thin cloud to the left and right of where a head will be, with a plain plaster pier between them; below, wide pale-oak panels and a dark skirting; the backs of two navy chairs at the edges; blue-grey carpet. The light comes from behind the prosecutor, cool and a little severe.
```

### bg.court_witness

File: `bg/court_witness.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The same courtroom, camera turned round to face the witness, so the public side is behind them: a low oak rail with its gate, rows of navy seats in soft shadow, plain oak panels, double doors with narrow glass panes at the left and right, a round clock up on the plaster to one side. A bar of sun slants across the back wall. The witness has every empty seat in the room behind them.
```

### bg.lobby_pm

File: `bg/lobby_pm.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Exactly the same corner of the defendants' lobby at ten past three in the afternoon: relief. The sun has gone round and now comes in warm and low from the other side, laying long gold bars across the floor towards us; the walls glow honey, the street outside is soft and peach-coloured, the ceiling light hardly matters. Same benches, plant, clock (now ten past three), courtroom door and drinks machine, so the player feels the day has passed and the worst is over.
```

### bg.firm_day

File: `bg/firm_day.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The small law office of Okada & Partners in Tokyo, twenty to ten on a clear winter morning. On the left an oak bookcase packed with case files in navy, grey, cream and green, cardboard archive boxes on top, and Haru's little pink and yellow sticky notes along the shelf edges; on the right a wooden desk with a cream-shaded lamp, a telephone, a mug and piles of paper under a window with a slatted blind half drawn, pale tower blocks beyond. Between them, plain warm wall. A block of low sun lies on a worn rug with a blue border. Tidy enough, busy, short of money; today somebody is missing from it.
```

### bg.soba_day

File: `bg/soba_day.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The same soba shop at two on a February afternoon, the day after the robbery, with no customers. The paper lamps are off. Thin white winter light comes through the lattice door and lies in one long slant across the concrete floor to the row of eight stools and the cushion on the end one. The hooks by the door are empty. Everything is in its place and nothing is happening.
```

### bg.soba_shut

File: `bg/soba_shut.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The same soba shop at nine at night, closed: home, broken. Seven stools stand upside down along the counter with their legs in the air; the eighth, the end seat with the indigo cushion, is still down where its owner always sits, under the one paper lamp that is still lit. The chair is up on the little table. The rest of the room has gone blue and brown.
```

### bg.kiri_room_night

File: `bg/kiri_room_night.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The same room at eleven at night in the minute the tea bowl is stolen, lit only from the corridor. One of the sliding doors on the left stands a hand's width open and a single blade of warm lamplight comes through it, catches the edge of the low table, climbs the last paper screen and falls exactly across the scroll and the open wooden box in the alcove. Everything else is deep blue-brown; the garden screens hold a little moonlight. You can almost hear the floorboards.
```

### bg.kamo

File: `bg/kamo.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The bank of the Kamo river in Kyoto, nine o'clock on a clear November night. A wide gravel path with a stone kerb leads away from us; on the left a stone wall with the backs of old wooden tea houses above it, lattice windows glowing amber, round lamps hung out over the path; at the top left a maple leans in, its last leaves gone rust-brown in the dark, a few of them on the ground. On the right, dry grasses and the shallow river breaking the lights into strokes. Far off, a long low bridge with a row of lamps, low roofs, dark hills, and a small round moon up on the right with a soft halo. Cold air, quiet, a good place to be asked questions.
```

### bg.gakuya_before

File: `bg/gakuya_before.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The dressing room of bg.gakuya before anybody was hit: exactly the same picture without the chalk outline and the two pieces of chalk on the floor.
```

### bg.office_note

File: `bg/office_note.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The back office of bg.office after Haru has labelled the safe: exactly the same picture with a yellow sticky note on the safe door that says きんこ in handwriting.
```

### bg.ramen_stall

File: `bg/ramen_stall.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

A ramen stall on a canal path in Fukagawa, Tokyo, late on a warm July night: the only light still on in the street. At the left stands a wooden cart with a dark blue cloth roof, a short indigo curtain, two round paper lanterns and four round stools; on its long counter two bowls, chopsticks and cups, tall steel pots behind. The stone path runs straight away from us. At the right an iron rail, a street lamp, black water, and low dark houses with a few windows lit; a small bridge far off. The sky is deep blue.
```

### bg.takoyaki_stall

File: `bg/takoyaki_stall.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

A takoyaki stall on a riverside path in Osaka, late at night: greasy, cheerful and wide awake. The same wooden cart, with a roof of yellow and cream stripes, a brown curtain and round paper lanterns; iron plates full of round golden dumplings, wooden boats of them on the counter, four yellow stools. Across the river stand tall shops with glowing signs in blue, yellow, pink and green, all shapes and no words, and their colours lie on the black water.
```

### bg.fuji_room

File: `bg/fuji_room.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Another room of the same two-hundred-year-old inn in Hakone, half past ten at night: warm, shut in and a little embarrassing. Tatami mats run away from us to three paper screens gone dark blue with the night garden. Two beds are laid out on the floor with a very proper distance between them, an indigo quilt on the left and a rose one on the right, each with a white pillow at the far end. A square paper lamp glows on the floor by the wall and another by the polished post. In the alcove a hanging scroll with one brushed hill and a slim vase; nothing else. Board ceiling with dark battens. Everybody has put the case down for the night except the two people in here.
```

### bg.flat_morning

File: `bg/flat_morning.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Ollie's flat in Tokyo at half past six in the morning, the moment the phone rings: six old tatami mats, third floor, rented in a hurry. A tall aluminium window on to a tiny balcony with washing on the line, low peach sun coming in between tower blocks and lying across the floor; curtains pushed anyhow to the sides. On the left a bed on the floor with its blue quilt thrown back. In the middle a low table with piles of papers, last night's cup noodles with chopsticks across it, and a phone with its screen lit. On the right cardboard boxes nobody has unpacked, law books on top, one good navy suit on a hanger, an air conditioner, and a chart of fifty small shapes on the wall; one of Haru's pink notes on nearly everything. Funny, lonely, hopeful.
```

### bg.flat_night

File: `bg/flat_night.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

The same flat at ten to midnight. The window is full of black towers with scattered lit squares; the only lamp on is a round paper one on the floor by the bed, and its warm pool stops half way across the mats. The quilt is still flat and turned down. On the low table the phone lights the papers cold blue. Same boxes, suit, chart and pink notes, in the dark.
```

### bg.florist_day

File: `bg/florist_day.webp` · status: final

```text
Painted anime background for a mobile visual novel, no people unless the prompt asks, slightly stylised realism, soft cel-shaded light, a faint washi-paper grain. 4:5 portrait canvas (1080×1350): it is shown with object-fit: cover behind a character who stands in the centre, so keep the middle third calm and put the location's key details on the left and right thirds and the upper half. Original location design, no readable text or logos anywhere (signs and papers may show shapes, never legible words).

The flower stall of bg.florist on a July afternoon: exactly the same picture in daylight. A white summer sky over the alley, the lamp over the worktable and the sushi bar's two paper lanterns switched off, its indigo noren in even shade, a patch of sun on the buckets and the paving. No legible text.
```

### bg.bridge_day

File: `bg/bridge_day.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Moriya Bridge at two o'clock on a clear, very cold February afternoon: the same little humped wooden footbridge between simple rails, its four round-capped posts and small name plate, the stone walls and the slope of dead winter grass. Low white sun from the left, long clean shadows of the rails across the planks, a pale blue sky. The street lamp and the soba shop's lattice are unlit; the small white camera on the lamp-post points at the bridge as it always does.
```

## Foreground layers (4)

Transparent WebP, 1080×1760, drawn over the character: desks in court, the glass in the visiting room. Made by the same renderer.

### fg.court_bench

File: `fg/court_bench.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Foreground layer for the bench shot, everything else transparent: the top edge and front of the judges' bench in pale oak, seen from slightly below its height, with a stack of papers at the left and a slim black microphone and a glass of water at the right.
```

### fg.court_prosecution

File: `fg/court_prosecution.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Foreground layer for the prosecution shot, everything else transparent: the prosecution's oak table with a tall stack of case files in muted covers at the left, a slim black microphone, and at the right a bundle of files tied up in a purple wrapping cloth, which is how Japanese prosecutors carry their papers to court.
```

### fg.court_witness

File: `fg/court_witness.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Foreground layer for the witness shot, everything else transparent: the plain oak top and front of the witness stand with one slim black microphone standing at the right.
```

### fg.visiting

File: `fg/visiting.webp` · status: final

```text
Background for a mobile visual novel, drawn by our own path tracer (scripts/art/trace.mjs) and finished like a painted anime background: real light and soft shadow, colours flattened into brush-sized patches, thin warm-brown lines where surfaces meet (never black, always thinner than the characters' outlines), slight grain. Tall portrait canvas, 1080x1760. A person stands in the middle, so the middle 40% stays quiet from 8% to 35% of the way down, the horizon sits 25% to 45% down, and everything that tells you where you are stands in the outer thirds. Furniture between us and the person goes on a separate see-through layer whose top edge is about 78% down. No people, no readable text, no logos, no cherry blossom, and no strong vermilion: that colour belongs to the seal.

Foreground layer for the visiting room, everything else transparent: the glass itself, as a wall between us and the person. Steel posts at both edges and a steel rail along the top; faint slanting reflections and the ghost of our own ceiling light across the pane, mostly see-through so the person shows behind it; a round steel plate of small speaking holes at chest height; and along the bottom our half of the pale counter.
```

## Evidence icons (46)

WebP, 512×512, shown at 56 px in the case file.

### ev.badge

File: `evidence/badge.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A round vermilion enamel lawyer’s lapel badge shaped like a seal stamp, with the single kanji 判 embossed in cream in the centre, on a small gold pin back.
```

### ev.police_report

File: `evidence/police_report.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A stapled Japanese police report form on a clipboard, with a red ink seal stamp in one corner and neat lines of text shown only as grey bars.
```

### ev.camera_back

File: `evidence/camera_back.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A printed security-camera still with a white border: a high-angle grainy close-up, from the same camera as bg.cam_till, of the same figure at the till, seen from behind: a light-blue polo with red, white and navy stripes on the collar and cuffs. A lamp glares on the lens exactly where the head is, and the arms are in deep shadow, so nobody can tell who it is.
```

### ev.camera_front

File: `evidence/camera_front.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A printed security-camera still with a white border: a front view through a shop door of Leo Santos (see char.leo.normal), brown skin and curly black hair, in the light-blue store polo shirt with the white cloud, at the till, holding a thick fold of banknotes, face clearly visible.
```

### ev.journal

File: `evidence/journal.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A long curl of thermal till receipt paper with rows of printed lines shown as grey bars, one line near the middle circled in vermilion pen.
```

### ev.delivery

File: `evidence/delivery.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

An empty blue plastic delivery crate with a delivery slip clipped to its side: a small lorry, three rows with boxes, a red tick in the first, and "5?" pencilled beside it. The paper is slightly crumpled.
```

### ev.scanner

File: `evidence/scanner.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A chunky handheld stock-scanner with a small screen, a red scan window and a wrist strap, with a little frost on it.
```

### ev.umbrella

File: `evidence/umbrella.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A furled black umbrella with water droplets beading on it, a small blank white name tag on a string tied to the handle, and a yellow police evidence tag.
```

### ev.schedule

File: `evidence/schedule.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A paper shift schedule pinned with a red pushpin, a simple grid with rows marked by coloured blocks for morning and night, names shown only as dark scribbles.
```

### ev.wrapper

File: `evidence/wrapper.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A crumpled plastic onigiri wrapper with a salmon-pink and gold “limited edition” band and a small printed label patch (no legible text), a few grains of rice clinging to it.
```

### ev.weather

File: `evidence/weather.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A certified weather-office printout with a little rain-cloud chart, a bar graph that is flat for days then spikes with rain, and an official red seal stamp, slightly damp at one corner.
```

### ev.ledger

File: `evidence/ledger.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A shop manager's hardback accounts ledger lying open, columns of handwritten figures (shapes only, no legible numbers), a ballpoint pen lying across the page where the last line stops short, one corner of the page creased as if it hit the floor.
```

### ev.notebook

File: `evidence/notebook.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A small black hardback notebook lying open, neat handwriting (shapes only), a quick pencil sketch of a tea bowl with a big question mark beside it, a jeweller's loupe resting on the page.
```

### ev.bowl_box

File: `evidence/bowl_box.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

An open box of pale plain paulownia wood made to hold a tea bowl, empty, its silk-lined hollow showing, a faded purple silk cord, and its lid lying beside it with the two characters 茶碗 brushed in black ink.
```

### ev.insurance

File: `evidence/insurance.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A formal insurance certificate on cream paper, slightly yellowed with age, typed lines (shapes only), a round red company seal and a paperclip at the corner.
```

### ev.photo

File: `evidence/photo.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A small framed black-and-white photograph of an elderly woman in kimono holding a rough tea bowl in both hands; a thin bright line of gold runs down from the bowl's rim, the only colour in the picture.
```

### ev.service_slip

File: `evidence/service_slip.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A small paper room-service slip from a Japanese inn with a few handwritten lines (shapes only) and, at the bottom, a SQUARE red name-seal stamp reading ふじむら in hiragana inside a square border.
```

### ev.listing

File: `evidence/listing.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A smartphone showing an antiques dealer's web page: a photo of a rough tea bowl with a thin gold repair line running down from the rim, and a red SOLD banner across one corner. No other legible text and no price.
```

### ev.shards

File: `evidence/shards.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A police evidence photograph pinned to a clipboard: five wet shards of a rough brown tea bowl laid out on a grey cloth beside a small ruler, no gold line on any piece, one shard turned over to show a small stamped kiln mark on the foot (an abstract mark, no legible text).
```

### ev.receipt

File: `evidence/receipt.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A small printed receipt from a seafood wholesaler's office with a round red company seal and two short handwritten lines (no legible text), lying on a counter beside two plain white envelopes.
```

### ev.knife_roll

File: `evidence/knife_roll.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A canvas chef's knife roll lying open on a pale wooden counter: three pockets, the two long ones empty, a small paring knife still in the third, and a torn scrap of bright yellow plastic caught in its cloth ties.
```

### ev.tuna

File: `evidence/tuna.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A whole bluefin tuna about a metre long lying on crushed ice inside a steel walk-in fridge, seen from the side; on its tail, the torn stub of a yellow plastic auction tag.
```

### ev.hook

File: `evidence/hook.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A Japanese fish-market hand-hook, a curved steel hook on a short dark wooden handle, inside a clear police evidence bag with a paper tag; the katakana クロ is burnt into the handle and clearly readable.
```

### ev.trophy

File: `evidence/trophy.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A brass comedy-award trophy shaped like a laughing mouth on a wooden base, lying on its side on a lino floor beside a chalk line. No legible text.
```

### ev.note

File: `evidence/note.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A yellow sticky note on a dressing-room mirror ringed with bulbs, with one short neat line of handwriting and a single capital letter S. No other legible text.
```

### ev.cue_sheet

File: `evidence/cue_sheet.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A printed theatre cue sheet taped to a black wall with silver gaffer tape, one line crossed out with a fat red marker and a big red X beside it. No legible text.
```

### ev.envelope

File: `evidence/envelope.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A harisen, the big slapstick fan of a Japanese comedy duo: thick white card folded in deep zigzag pleats, spread at the top and bundled at the bottom into a handle bound in red tape. A brown envelope and a few bank transfer slips stick up out of the pleats. Plain card, no ribs, no pattern, no tassel. No legible text.
```

### ev.memo

File: `evidence/memo.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A page torn from a small spiral stagehand's notebook: a few hasty lines of pencil handwriting, the last line in quotation marks and underlined twice, a smear of gaffer-tape residue on one corner. No legible text.
```

### ev.fan

File: `evidence/fan.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A small folded tea-ceremony fan with plain bamboo ribs and pale paper, lying closed on a tatami mat. No legible text.
```

### ev.bowl

File: `evidence/bowl.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A plain ceramic rice bowl in a stone sink, nearly empty: a few grains of rice, a little cold green tea, half a yellow pickle, chopsticks laid across it, and the corner of a crisp banknote poking out from underneath. No legible text.
```

### ev.contract

File: `evidence/contract.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A half-burnt multi-page contract on grey ash, the edges charred black and curled, a blank signature box still visible. No legible text.
```

### ev.link

File: `evidence/link.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A single tiny gold watch-bracelet link, bent open, caught in the woven straw of a tatami mat, shown close up. No legible text.
```

### ev.tip

File: `evidence/tip.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A single crisp, brand-new banknote in a cheap gilt picture frame, slightly crooked, with a small sticky note on the glass reading only 0346, handwritten and underlined. No other legible text.
```

### ev.hina_note

File: `evidence/hina_note.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A page torn from a restaurant order pad, slightly crumpled, with a seven-year-old's large, careful hiragana in pencil on two lines: 「おかね、」 on the first line and 「はしに かくしたよ。」 on the second, with はし underlined. It must read exactly that, clearly, in hiragana only (no kanji): this note is the clue of the case, so it is the one exception to the no-text rule. A tiny drawing of a smiling face in the corner. No other writing.
```

### ev.cctv

File: `evidence/cctv.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A grainy black-and-white security camera still of a canal bank at night: a small lone figure crouched by the water with a torch, a short wooden footbridge with posts and rails behind, a timestamp box in the corner that reads 00:22:48.
```

### ev.cash

File: `evidence/cash.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A thin bundle of banknotes in a paper bank band in an evidence bag, with an empty narrow paper chopstick sleeve tucked in behind the notes. On the sleeve, hand-written in black marker in careful, slightly clumsy hiragana: はし. No chopsticks.
```

### ev.key_list

File: `evidence/key_list.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A small wooden key board with rows of brass hooks, most holding keys on numbered wooden tags, and a handwritten list pinned beside it in a plastic sleeve (shapes only, no legible text); the top two hooks are empty, with a red tag under them.
```

### ev.glass_photo

File: `evidence/glass_photo.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A printed photograph with a white border: shards of window glass scattered on top of smooth, fresh, untouched snow beneath a broken window, glinting in dawn light, a ballpoint pen laid beside them for scale.
```

### ev.drift_photo

File: `evidence/drift_photo.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A printed photograph with a white border: a line of ski-boot prints crossing deep snow to a small wooden cabin, the last two prints pressed into the slope of a big drift of fallen roof snow that completely buries the cabin's door; an inset close-up of one print shows a small fern-leaf mark in the heel.
```

### ev.weather_log

File: `evidence/weather_log.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A long curl of narrow printer paper from an automatic weather station, columns of times and temperatures shown as grey bars, a small snowflake symbol at the top, one line circled in vermilion pen, and a little thermometer icon in the corner.
```

### ev.boots

File: `evidence/boots.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A pair of red-and-white ski boots in a clear police evidence bag with a paper tag, tipped to show the soles: the treads packed with hard, frozen snow, and a small fern-leaf logo on each heel; a little paper name label on the bag reads カラム in katakana, clearly.
```

### ev.crisps_receipt

File: `evidence/crisps_receipt.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A short torn-off strip of thermal till receipt paper with a few printed lines shown as grey bars and one line circled in pencil, lying beside a small crumpled bag of crisps.
```

### ev.record

File: `evidence/record.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A stack of old cream court papers held by a big paperclip, the top sheet a typed statement with the heading 供述調書, one typed line underlined in red and a small round red seal in a box at the bottom right. Clipped over it, a newer white card reading 第1号 in vermilion.
```

### ev.query

File: `evidence/query.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A bad black-and-white photocopy of a short typed note, slightly crooked: the heading 大阪地方 cut in half by a black bar along the top edge, toner specks, a grey shadow down the right side. In the bottom right corner, the only colour: a seal that has blurred into an unreadable red smudge.
```

### ev.constable

File: `evidence/constable.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

A policeman's dark blue spiral notebook, open at a lined page, with a yellow pencil lying across it. A small time note, 8/20 21:10, and under it five words of handwritten katakana, one to a line: アイム, ソーリー, アバウト, ユア, グランマ, and a small question mark.
```

### ev.query_original

File: `evidence/query_original.webp` · status: final

```text
Single object for a courtroom-game evidence file: flat vector illustration with thick friendly dark outlines (#1c2236), soft cel shading, centred on a plain washi-cream square (#f4ecdc) with a subtle drop shadow, 512×512. Readable at 56 px. No text or numbers unless the prompt asks for specific Japanese characters.

An old folded cream typed note from a court archive, a red ribbon tied through its top left corner. At the bottom, a routing box with two compartments: in the left one the red oval-cornered seal あまぎ, in the right one the red seal 古屋 and the handwritten characters 不問. All of it legible.
```

## Music (16)

MP3, 44.1 kHz stereo, with a lead-in and loop points in the manifest. Made by scripts/audio/score/.

### music.investigation

File: `music/investigation.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Investigation theme, 104 BPM swung, A Dorian, 40 bars after a 1-bar brush-and-shamisen pickup. A shamisen (the heroine's small agency) and a muted trumpet (the city) trade a curious tune built on the motif, over a walking double bass, brushed drums and electric piano. The last 8 bars drop both leads and leave bass, brushes and off-beat piano, so an hour of looking around never nags.
```

### music.lobby

File: `music/lobby.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

The defendants' lobby before court, 72 BPM, D minor, 16 bars. Solo felt piano melody over a broken-chord accompaniment, low sustained strings, and a wood block ticking quarter notes like a wall clock. Nervous but kind.
```

### music.night

File: `music/night.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

The firm after hours, 80 BPM, gentle swing, F major, 20 bars. Rain on the window all the way through, FM electric piano chords, soft double bass, brushes, and a vibraphone thinking aloud with a long echo. Tired, close, hopeful.
```

### music.osaka

File: `music/osaka.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Osaka investigation theme, 120 BPM shuffle, F major, 28 bars. A street-advertising band: clarinet lead with a comic strut, trombone answers, shamisen chops on 2 and 4 and cheeky fills, hand gong, small side drum, a low drum on 1 and 3, walking bass. Ends on a ba-dum-tss. Noisy, friendly, shameless.
```

### music.snow

File: `music/snow.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Investigation theme for a Hokkaido ski lodge in deep winter, 92 BPM, A minor, 24 bars. A warm solo cello carries the motif slowly under a falling celesta pattern, music-box phrases, plucked harp chords and a soft pad; every few bars a faint glitter, like powder sliding off the eaves. A lot of air. Beautiful and a little lonely.
```

### music.haru

File: `music/haru.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Haru's theme, 76 BPM, D major, 16 bars. Solo flute with a simple, open tune that turns the seal motif upside down, felt piano, glockenspiel touches, pizzicato and soft strings. Used when she is the one in trouble: brave, not sad.
```

### music.jinmon

File: `music/jinmon.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Cross-examination, 116 BPM, A minor, 40 bars after a 2-bar intro; it restarts from the intro each time a witness begins. Shamisen plays the motif as a question over a turning koto figure, tight bass, electric piano, dry drums and taiko on the bar lines. The middle 16 bars belong to the witness: a long string line with half-answers from the koto while the engine keeps turning. Then the shamisen returns over full strings. Alert, not heroic.
```

### music.kaitei

File: `music/kaitei.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

The court sits, 88 BPM, A minor, 16 bars after a short intro. French horns state the motif over low strings and a slow, spaced taiko; a single koto answers. Formal and grave, with room for the judge to speak. Used for the opening and for questions from the bench.
```

### music.hitori

File: `music/hitori.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Reading alone, 80 BPM, E pedal, 24 bars. No beat to lean on: a held low string note, a quiet repeating koto figure, a soft pad and a faint tick. The motif appears one note at a time, as if someone were sounding it out. Used when the player has to read Japanese with no interpreter.
```

### music.jihaku

File: `music/jihaku.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

After the truth is out, 66 BPM, F major leaning to D minor, 16 bars. Solo felt piano plays the motif very slowly over low left-hand notes; a cello and soft strings join halfway. Nobody has won anything yet. Used for confessions.
```

### music.omotenashi

File: `music/omotenashi.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Being looked after: an inn in Hakone, a tea room in Gion. 84 BPM, light swing, D minor with an E flat chord that says the welcome has rules, 24 bars. Solo koto lead with notes pushed up a semitone by the left hand and rocked on the long ones, a second koto in even quarter notes, soft double bass on 1 and 3, quiet strings, wood block, and one low temple bell every 8 bars. Warm, polite, watchful.
```

### music.muzai

File: `music/muzai.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Not guilty, 120 BPM, C major, 24 bars after a 2-bar fanfare. The fanfare plays once: trumpets, horns and timpani turn the seal motif into its answer, with a koto glissando. The loop that follows is relief, not triumph, because people talk over it: shamisen and clarinet in unison over a half-time groove, 8 bars of electric piano and bass alone, then trumpet and strings.
```

### music.title

File: `music/title.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Title theme, 138 BPM, C major with an A minor verse and a D major lift, 32 bars after a 2-bar intro. Intro: solo shamisen and koto ask the motif (A4 C5 G4), three office-stamp thumps answer, tom roll. Then straight into the chorus: a bright, slightly comic synth-lead hook over slap bass, four-on-the-floor kick, brass stabs, clean funk guitar and strings. Verse: shamisen with koto an octave down, thinner drums. Second chorus up a tone with a harmony lead. A call-and-answer turn between shamisen and koto brings it round. Proud, busy, a little ridiculous.
```

### music.ronpa

File: `music/ronpa.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Rebuttal, 126 BPM, A minor to C major, 24 bars after a 1-bar sting. The sting is three full-band stabs on A, C and G, each doubled by an office stamp, and is timed to land with the seal on screen. Then a shamisen-and-synth lead charges over syncopated slap bass, palm-muted guitar, brass and drums; bars 9 to 16 lift to the relative major; the last 8 bars drop the lead so text can be read. Starts after a correct contradiction.
```

### music.tsuikyu

File: `music/tsuikyu.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

Closing in, 144 BPM, A minor with a menacing B flat, 32 bars after a 1-bar sting that lands on the wrong note (A, C, G sharp). A two-bar shamisen and guitar riff climbs one step every time it repeats; the lead joins over it; then a quiet, creeping passage; then a chromatic climb with taiko and ever-denser wooden clacks, and a dead stop with one clack. For the moment a witness's story starts to come apart.
```

### music.saigo

File: `music/saigo.mp3` · status: final

```text
Original score for a comic Tokyo courtroom mystery with real stakes: a tight funk and jazz rhythm section, shamisen and koto, taiko for the court, and an orchestra when it matters. No vocals. Every cue is built from one motif, a rising minor third then a falling fourth (A4 C5 G4), which asks a question; its answer (A4 up to E5) is heard in full only in the last cross-examination. Home key A minor. Must stay clear on a phone speaker: melody and bass both readable between 300 Hz and 4 kHz. Mixed to sit under dialogue (about -16 LUFS). Must loop seamlessly; an optional intro plays once. Delivered as 44.1 kHz stereo MP3 with the loop points (loopStart, loopEnd, in seconds) in the manifest. Entirely original: no quotation or imitation of an existing game's or composer's music.

The last cross-examination, 152 BPM, B minor to D major with the final chorus in E major, 40 bars after a 2-bar intro. The closing-in riff a tone higher, without its flat second; a pre-chorus that keeps asking; then the only cue in court that states the whole answer to the seal motif, as a soaring lead with brass counter-melody over four-on-the-floor drums. A breakdown for shamisen alone, then the last chorus with taiko, harmony lead and three stamps. The biggest cue in the game.
```

## Sound effects (24)

Mono 44.1 kHz MP3. Made by scripts/audio/sfx.py.

### sfx.blip

File: `sfx/blip.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

Text blip: a tiny soft click-tick for each letter of dialogue, pitched for a neutral voice (the game pitches it per speaker).
```

### sfx.stamp

File: `sfx/stamp.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A heavy wooden seal swung down onto paper on a desk, in step with the picture: 0.22 s of rising air, then the hit. A bright clack (1760 and 2640 Hz), a wooden body (220 and 330 Hz), a crisp paper slap and a short 55 Hz weight. Tuned to A so the rebuttal music can start on it. No ring, no reverb wash.
```

### sfx.penalty

File: `sfx/penalty.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

Lost credibility: a dull cracking thud, like a seal stamp splitting, followed by a short descending two-note sting.
```

### sfx.verdict

File: `sfx/verdict.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

Not-guilty verdict: two big seal stamps in a row, then a bright rising chime flourish.
```

### sfx.got

File: `sfx/got.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

Evidence added to the case file: a paper slide and a bright two-note chime.
```

### sfx.note

File: `sfx/note.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A sticky note peeled off a pad and pressed onto a surface: a light peel, a pat, a tiny sparkle.
```

### sfx.door

File: `sfx/door.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A door opening fast and swinging into a wall.
```

### sfx.thud

File: `sfx/thud.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A muffled heavy thud from another room, someone falling against a desk.
```

### sfx.crinkle

File: `sfx/crinkle.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A plastic food wrapper being picked up and crinkled.
```

### sfx.gallery

File: `sfx/gallery.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A courtroom gallery murmuring in surprise, a rising wave of whispers.
```

### sfx.slam

File: `sfx/slam.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

Palms slammed on a wooden desk.
```

### sfx.shock

File: `sfx/shock.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

The floor drops: a two-note saw stab a tritone apart (C5 and F sharp 5) that dives an octave in 0.4 s, a hard FM metal hit on top and a 70 to 35 Hz drop underneath. Under one second. It plays into silence, just after the music is cut dead.
```

### sfx.phone

File: `sfx/phone.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A mobile phone ringing twice, then picked up.
```

### sfx.phone_off

File: `sfx/phone_off.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A short beep of a call ending.
```

### sfx.kacha

File: `sfx/kacha.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

An old metal key turning in a door lock: one small, neat click.
```

### sfx.gashan

File: `sfx/gashan.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A pane of window glass smashing, and the pieces falling onto soft snow outside.
```

### sfx.dosa

File: `sfx/dosa.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A big mass of roof snow sliding off and landing with one heavy, soft, muffled thump.
```

### sfx.squeak

File: `sfx/squeak.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

Four footsteps on very cold, dry snow: a crisp, high squeak with every step.
```

### sfx.guilty

File: `sfx/guilty.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

Guilty verdict: two heavy low hits as the characters land, then a dark sinking cluster.
```

### sfx.charge

File: `sfx/charge.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

The stamp hold (0.45 s): accelerating, rising ticks under a swelling hiss, leading into the stamp.
```

### sfx.miss

File: `sfx/miss.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A lesson's wrong answer: two soft falling marimba notes. Gentle, not a punishment.
```

### sfx.point

File: `sfx/point.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

Choosing something: a fingertip on paper, a tiny wooden tick at A5 and the first scratch of a pencil. 0.1 s, very quiet.
```

### sfx.clack

File: `sfx/clack.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

Two wooden clappers struck twice, soft then hard, 0.2 s apart, in a wooden hall: a stage announcing that something is about to begin. Opens each cross-examination.
```

### sfx.gallery_uproar

File: `sfx/gallery_uproar.mp3` · status: final

```text
Short, punchy game sound effect for a comic courtroom drama, no silence at the start, quick natural tail. Mono 44.1 kHz MP3, peak around -6 dBFS.

A full courtroom gallery bursting out at once in Japanese: overlapping gasps and shouted whispers from men and women, benches knocking, 1.7 s, no single voice understandable.
```

## Word voice clips (68)

Mono 44.1 kHz MP3, voiced by VOICEVOX:満別花丸. Made by scripts/audio/voice.py. Without a clip the game falls back to the browser's Japanese speech synthesis.

### voice.word.reji

File: `voice/word.reji.mp3` · status: final · says: レジ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: レジ.
```

### voice.word.okane

File: `voice/word.okane.mp3` · status: final · says: おかね

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: おかね.
```

### voice.word.seefu

File: `voice/word.seefu.mp3` · status: final · says: セーフ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: セーフ.
```

### voice.word.reo

File: `voice/word.reo.mp3` · status: final · says: レオ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: レオ.
```

### voice.word.onigiri

File: `voice/word.onigiri.mp3` · status: final · says: おにぎり

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: おにぎり.
```

### voice.word.kasa

File: `voice/word.kasa.mp3` · status: final · says: かさ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: かさ.
```

### voice.word.kinko

File: `voice/word.kinko.mp3` · status: final · says: きんこ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: きんこ.
```

### voice.word.kanda

File: `voice/word.kanda.mp3` · status: final · says: かんだ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: かんだ.
```

### voice.word.ie

File: `voice/word.ie.mp3` · status: final · says: いえ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: いえ.
```

### voice.word.zutto

File: `voice/word.zutto.mp3` · status: final · says: ずっと

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ずっと.
```

### voice.word.ame

File: `voice/word.ame.mp3` · status: final · says: あめ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: あめ.
```

### voice.word.mujun

File: `voice/word.mujun.mp3` · status: final · says: むじゅん

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: むじゅん.
```

### voice.word.arimasen

File: `voice/word.arimasen.mp3` · status: final · says: ありません

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ありません.
```

### voice.word.heya

File: `voice/word.heya.mp3` · status: final · says: へや

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: へや.
```

### voice.word.chawan

File: `voice/word.chawan.mp3` · status: final · says: ちゃわん

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ちゃわん.
```

### voice.word.okyakusama

File: `voice/word.okyakusama.mp3` · status: final · says: おきゃくさま

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: おきゃくさま.
```

### voice.word.kimashita

File: `voice/word.kimashita.mp3` · status: final · says: きました

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: きました.
```

### voice.word.irasshaimashita

File: `voice/word.irasshaimashita.mp3` · status: final · says: いらっしゃいました

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: いらっしゃいました.
```

### voice.word.mairimashita

File: `voice/word.mairimashita.mp3` · status: final · says: まいりました

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: まいりました.
```

### voice.word.musuko

File: `voice/word.musuko.mp3` · status: final · says: むすこ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: むすこ.
```

### voice.word.fujimura

File: `voice/word.fujimura.mp3` · status: final · says: ふじむら

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the name clearly once: ふじむら.
```

### voice.word.honmono

File: `voice/word.honmono.mp3` · status: final · says: ほんもの

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ほんもの.
```

### voice.word.hanko

File: `voice/word.hanko.mp3` · status: final · says: はんこ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: はんこ.
```

### voice.word.fuutou

File: `voice/word.fuutou.mp3` · status: final · says: ふうとう

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ふうとう.
```

### voice.word.houchou

File: `voice/word.houchou.mp3` · status: final · says: ほうちょう

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ほうちょう.
```

### voice.word.hiki

File: `voice/word.hiki.mp3` · status: final · says: ひき

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ひき.
```

### voice.word.hon

File: `voice/word.hon.mp3` · status: final · says: ほん

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ほん.
```

### voice.word.mai

File: `voice/word.mai.mp3` · status: final · says: まい

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: まい.
```

### voice.word.motte

File: `voice/word.motte.mp3` · status: final · says: もって

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: もって.
```

### voice.word.ura

File: `voice/word.ura.mp3` · status: final · says: うら

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: うら.
```

### voice.word.maguro

File: `voice/word.maguro.mp3` · status: final · says: まぐろ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: まぐろ.
```

### voice.word.kuro

File: `voice/word.kuro.mp3` · status: final · says: くろ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: くろ.
```

### voice.word.kuroda

File: `voice/word.kuroda.mp3` · status: final · says: くろだ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the name clearly once: くろだ.
```

### voice.word.aikata

File: `voice/word.aikata.mp3` · status: final · says: あいかた

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: あいかた.
```

### voice.word.chau

File: `voice/word.chau.mp3` · status: final · says: ちゃう

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once, in a natural Osaka accent: ちゃう.
```

### voice.word.gakuya

File: `voice/word.gakuya.mp3` · status: final · says: がくや

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: がくや.
```

### voice.word.honma

File: `voice/word.honma.mp3` · status: final · says: ほんま

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once, in a natural Osaka accent: ほんま.
```

### voice.word.ya

File: `voice/word.ya.mp3` · status: final · says: ほんまや

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say this clearly once, in a natural Osaka accent, leaning a little on the final や: ほんまや.
```

### voice.word.akan

File: `voice/word.akan.mp3` · status: final · says: あかん

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once, in a natural Osaka accent: あかん.
```

### voice.word.nandeyanen

File: `voice/word.nandeyanen.mp3` · status: final · says: なんでやねん

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say this once like an Osaka comedian's comeback, sharp and fond: なんでやねん.
```

### voice.word.ookini

File: `voice/word.ookini.mp3` · status: final · says: おおきに

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once, warmly, in a natural Osaka accent: おおきに.
```

### voice.word.da

File: `voice/word.da.mp3` · status: final · says: ほんとうだ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say this clearly once, in standard Tokyo Japanese, leaning a little on the final だ: ほんとうだ.
```

### voice.word.okaasan

File: `voice/word.okaasan.mp3` · status: final · says: おかあさん

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once, warmly: おかあさん.
```

### voice.word.ochaya

File: `voice/word.ochaya.mp3` · status: final · says: おちゃや

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: おちゃや.
```

### voice.word.okoshiyasu

File: `voice/word.okoshiyasu.mp3` · status: final · says: おこしやす

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say this clearly once, softly, in a natural Kyoto accent: おこしやす.
```

### voice.word.kekkou

File: `voice/word.kekkou.mp3` · status: final · says: けっこうです

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say this clearly once, politely, as a gentle refusal: けっこうです.
```

### voice.word.dosu

File: `voice/word.dosu.mp3` · status: final · says: そうどす

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say this clearly once, in a natural Kyoto accent, leaning a little on the final どす: そうどす.
```

### voice.word.bubuzuke

File: `voice/word.bubuzuke.mp3` · status: final · says: ぶぶづけでも どうどす？

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say this once, sweetly, in a natural Kyoto accent, as a hostess late in the evening: ぶぶづけでも どうどす？
```

### voice.word.tokei

File: `voice/word.tokei.mp3` · status: final · says: とけい

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: とけい.
```

### voice.word.ikezu

File: `voice/word.ikezu.mp3` · status: final · says: いけず

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once, with a little amused edge, in a Kyoto accent: いけず.
```

### voice.word.hashi_bridge

File: `voice/word.hashi_bridge.mp3` · status: final · says: はしが（橋が）

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say はしが meaning 'the bridge (is)' clearly once, in standard Tokyo pitch: low-high-low, ha-SHI-ga, the particle dropping.
```

### voice.word.hashi_edge

File: `voice/word.hashi_edge.mp3` · status: final · says: はしが（端が）

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say はしが meaning 'the edge (is)' clearly once, in standard Tokyo pitch: low-high-high, ha-SHI-GA, the particle staying up.
```

### voice.word.hashi_chop

File: `voice/word.hashi_chop.mp3` · status: final · says: はしが（箸が）

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say はしが meaning 'the chopsticks (are)' clearly once, in standard Tokyo pitch: high-low-low, HA-shi-ga.
```

### voice.word.hikidashi

File: `voice/word.hikidashi.mp3` · status: final · says: ひきだし

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ひきだし.
```

### voice.word.kakushita

File: `voice/word.kakushita.mp3` · status: final · says: かくした

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: かくした.
```

### voice.word.tsuuyaku

File: `voice/word.tsuuyaku.mp3` · status: final · says: つうやく

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: つうやく.
```

### voice.word.yuki

File: `voice/word.yuki.mp3` · status: final · says: ゆき

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ゆき.
```

### voice.word.kagi

File: `voice/word.kagi.mp3` · status: final · says: かぎ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: かぎ.
```

### voice.word.kacha

File: `voice/word.kacha.mp3` · status: final · says: カチャ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the sound word clearly once, crisply, the way a Japanese speaker imitates a key turning in a lock: カチャ.
```

### voice.word.gashan

File: `voice/word.gashan.mp3` · status: final · says: ガシャン

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the sound word clearly once, with a little drama, the way a Japanese speaker imitates glass breaking: ガシャン.
```

### voice.word.dosa

File: `voice/word.dosa.mp3` · status: final · says: ドサッ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the sound word clearly once, the way a Japanese speaker imitates something heavy and soft landing, with a sudden stop at the end: ドサッ.
```

### voice.word.kyukkyu

File: `voice/word.kyukkyu.mp3` · status: final · says: キュッキュッ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the sound word clearly once, in two crisp beats, the way a Japanese speaker imitates very cold snow squeaking underfoot: キュッキュッ.
```

### voice.word.zakuzaku

File: `voice/word.zakuzaku.mp3` · status: final · says: ザクザク

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the sound word clearly once, the way a Japanese speaker imitates crunching through soft snow: ザクザク.
```

### voice.word.amagi

File: `voice/word.amagi.mp3` · status: final · says: あまぎ

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: あまぎ.
```

### voice.word.gomennasai

File: `voice/word.gomennasai.mp3` · status: final · says: ごめんなさい

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ごめんなさい.
```

### voice.word.taihen

File: `voice/word.taihen.mp3` · status: final · says: たいへん

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: たいへん.
```

### voice.word.soorii

File: `voice/word.soorii.mp3` · status: final · says: ソーリー

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ソーリー. In a Japanese accent, as an English word written in katakana.
```

### voice.word.yua

File: `voice/word.yua.mp3` · status: final · says: ユア

```text
Native Japanese voice, warm and clear, slow learner-friendly pace without sounding robotic. Standard Tokyo pitch accent, except the Osaka words (Case 4) in Osaka pitch and the Kyoto words (Case 5) in Kyoto pitch; the はしが trio must keep its three different accents. One file per item with 0.2 s of silence before and after. 44.1 kHz mono MP3, no music or effects.

Say the word clearly once: ユア. In a Japanese accent, as an English word written in katakana.
```
