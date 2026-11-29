# Scene art rules

These rules apply to every illustrated station, whichever agent builds it. They exist because composing characters from parts (Open Peeps) cost hours per scene and still looked wrong. AI agents are reliable at choosing, framing, timing and animating finished art. They are unreliable at making new art.

## A visual aid, not the speech

Tyler gives the speech. Each scene plays in the background behind him and supports what he's saying, so it never has to explain itself.

- **Read the speech, not just the visual note.** Before building, read the section's paragraph in [VisualC2APres.md](../VisualC2APres.md) and the paragraphs around it. Show the moments the speech actually describes, in the order he says them.
- **No on-screen text.** No titles, captions, labels, name tags, chips or progress dots. The only exception is text that adds something the speech doesn't say and that really matters, such as a statistic or a quote he points to. If you think text is needed, ask Tyler first. Station headings stay in the HTML for the clicker and screen readers, hidden with `visually-hidden`.
- **The action must be visible.** If the speech says he takes a selfie or checks his phone, the phone has to be in the picture. A group posing for an unseen camera doesn't count.
- **Add nothing that wasn't asked for.** Every scene, stop and person must trace back to the visual note or the speech. Don't invent moments to fill a layout.
- **Prefer automatic motion.** Background visuals should loop or advance on their own (for example, a carousel that rolls every few seconds) so Tyler doesn't have to click in time with his words. Use `data-beats` only when a reveal has to land on a specific sentence.

## Where art comes from

- **Use whole Storyset scenes with their people left in.** Build them with `npm run storyset` from entries in [tools/storyset.json](../tools/storyset.json).
- **The house style is Storyset "pana".** It's full color, with real skin tones, coral and charcoal. Don't use "bro" for new scenes, because it's monochrome. Use another style (cuate, amico, rafiki) only if pana has nothing. Amico is drawn the most like pana; bring a borrowed scene into the palette with the entry's `recolor` map (for example `{"#BA68C8": "#FF725E"}`), and drop its heavier ground and city backdrops.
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
- **Automatic carousel:** a strip of scenes that glides continuously and eases almost to a stop as each scene centers (a gentle snap, about 5 s per scene), then loops seamlessly. Neighboring scenes peek in at the faded edges, and the ground rolls with the strip.
- **Between stations:** camera transitions (`data-transition`). Within a station, `data-beats` steps only when a reveal must land on a specific sentence.

Animate only what the script describes. Don't invent gestures, characters or story beats.

## Look

- Paper `#FBF6F0` with a soft white glow at the top. Coral `#F26B5B` for accents and coral-soft `#FDE7E1` for the circle behind each scene. Ink `#263238`.
- Scenes sit on white cards with rounded corners and a soft warm shadow, or full-bleed when a section calls for one big moment.
- If approved text appears, keep it readable on a projector (at least 3.5cqh) and never over busy art.

## Workflow per scene

1. Read the section in [VisualC2APres.md](../VisualC2APres.md): the visual note and the speech paragraphs it accompanies.
2. Search pana and show Tyler 2–3 candidate previews before building.
3. Add the entries, build, crop, and place them in a station in `index.html`, styled in `src/scenes/scenes.css`.
4. Check it in the browser at 1280×720, with no console errors, and share a screenshot.
5. On approval, run `npm test` and `npm run build`, then commit that scene on its own.

Limit each scene to about 20 minutes. If it runs over, the art choice is wrong: go back to step 2.

## Credits

Storyset art is free with attribution. Keep the lobby credit line ("illustrations by Storyset") and the comment each built SVG carries.
