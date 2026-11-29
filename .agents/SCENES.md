# Scene art rules

These rules apply to every illustrated station, whichever agent builds it. They exist because composing characters from parts (Open Peeps) cost hours per scene and still looked wrong. AI agents are reliable at choosing, framing, timing and animating finished art. They are unreliable at making new art.

## Where art comes from

- **Use whole Storyset scenes with their people left in.** Build them with `npm run storyset` from entries in [tools/storyset.json](../tools/storyset.json).
- **The house style is Storyset "pana".** It's full color, with real skin tones, coral and charcoal. Don't use "bro" for new scenes, because it's monochrome. Use another style (cuate, amico, rafiki) only if pana has nothing, and keep a single station to a single style.
- **Don't draw, cut, mask, rotate or combine body parts.** That means no custom hands, phones or props, and no swapping arms between drawings. If no scene shows what the script needs, pick a different scene or ask Tyler. Don't build one.
- **Open Peeps (`npm run peeps`, `tools/peeps/`) is retired for new scenes.** Existing Open Peeps stations can stay until they're replaced.

## Cast

| Character | How to pick the scene |
| --- | --- |
| Jack | The main person is a white guy in his college years, with dark short hair and preferably a **coral shirt**. In pana, most guys wear coral, which keeps Jack consistent across scenes. |
| Jill | The main person is a woman with darker skin (half Mexican or similar), college-aged, with dark hair. |
| Others | Partners, friends and strangers come from whatever scene is chosen. Don't add extra people for story reasons. |

Small differences in a character's face from scene to scene are acceptable. Shirt color, hair and palette carry the continuity.

## Cleaning a scene

- List unwanted layers in the entry's `drop`. Almost always drop `background-simple`. Usually drop `background-complete` (busy rooms and walls).
- Also drop floating extras the script doesn't mention: big hearts, code windows, icons, animals, thought bubbles.
- Watch for story details that contradict the script. One trail-running scene in another style has a tiger chasing the runner, so check every pose and face for the mood the script wants.
- Crop with `viewBox` so the art fills its frame. In the browser, `svg.getBBox()` gives the content box; add about 6 units of padding.
- Search with `node tools/storyset.mjs --search "query" --style pana`. Each result prints its layer names and a preview PNG.

## Motion vocabulary

Only these moves, applied to whole scenes or to named `data-layer` groups:

- **Entrances:** `rise-in`, fade, or slide. Panels arrive in sequence as the speaker names them, about 0.7–0.9 s apart.
- **Layer motion:** small loops, like a person breathing (scaleY ~1%), a runner's stride bounce, plants swaying (±1.2°), background drift, or a gentle float.
- **Between stations:** camera transitions (`data-transition`). Within a station, `data-beats` steps.
- **Text:** the handwritten title (Caveat) with a coral underline that draws itself in, and Nunito 800 captions taken from the script's own words.

Animate only what the script describes. Don't invent gestures, characters or story beats.

## Look

- Paper `#FBF6F0` with a soft white glow at the top. Coral `#F26B5B` for accents and coral-soft `#FDE7E1` for the circle behind each scene. Ink `#263238`.
- Scenes sit on white cards with rounded corners and a soft warm shadow, or full-bleed when a section calls for one big moment.
- Keep projector readability: captions at 3.5cqh or larger, titles at 11cqh or larger, and no text over busy art.

## Workflow per scene

1. Read the section in [VisualC2APres.md](../VisualC2APres.md).
2. Search pana and show Tyler 2–3 candidate previews before building.
3. Add the entries, build, crop, and place them in a station in `index.html`, styled in `src/scenes/scenes.css`.
4. Check it in the browser at 1280×720, with no console errors, and share a screenshot.
5. On approval, run `npm test` and `npm run build`, then commit that scene on its own.

Limit each scene to about 20 minutes. If it runs over, the art choice is wrong: go back to step 2.

## Credits

Storyset art is free with attribution. Keep the lobby credit line ("illustrations by Storyset") and the comment each built SVG carries.
