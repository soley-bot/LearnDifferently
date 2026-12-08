# Learn Differently illustration prompts

The three article illustrations this file first described were removed on 8 December 2026 with the English-learning articles they belonged to. Today's articles use the drawn illustrations in `tools/article-art/`. The shared paragraph and category prompts below still apply to collage art.

Each header was generated in Higgsfield’s Chrome web editor with FLUX.2 Pro, Unlimited mode, 16:9, 2K, batch size 1. To reproduce a prompt, join the shared paragraph and the article’s scene paragraph with a single space.

The visual reference was the site’s [market illustration](ld-hero.webp). The prompts describe its halftone ink and torn-paper edges. The cream, ink and red values come from [the site stylesheet](../css/site.css).

## Export settings

Both website exports for each illustration use the same 1920 × 1088 Higgsfield original. In Pillow 12.2, the light paper, charcoal shadows and red pigment were mapped to `--bg` (#faf7f1), `--ink` (#211f1d) and `--red` (#c72522), preserving the grain between those tones.

The crop boxes below give the left edge, top edge, width and height in original pixels. Resize each crop with Lanczos to 1600 × 900 for `header.webp` or 1200 × 630 for `social.jpg`. WebP uses method 6. JPEG uses progressive encoding with 4:4:4 chroma.

| Illustration | Header crop | WebP quality | Social crop | JPEG quality |
| --- | --- | ---: | --- | ---: |
| Mindset | 0, 4, 1920, 1080 | 70 | 0, 40, 1920, 1008 | 87 |
| Study habits | 0, 4, 1920, 1080 | 48 | 0, 40, 1920, 1008 | 82 |
| Reflection | 0, 4, 1920, 1080 | 56 | 0, 40, 1920, 1008 | 85 |

## Shared paragraph

> Wide 16:9 editorial illustration for a Cambodian student publication. Make a handmade two-ink cut-paper collage on warm uncoated cream paper (#faf7f1). Model the people and objects with dense charcoal-black (#211f1d) stipple, coarse offset-print halftone and the irregular cream rims of hand-torn paper. Use a single flat vermilion (#c72522) paper shape as the accent, paper showing through the ink for highlights. Generous quiet cream areas, a few large readable shapes, calm and observant. People have natural proportions and ordinary contemporary Cambodian clothes. Keep the important gesture away from the top and bottom edges for a wide social crop. All surfaces are unlettered: no words, numbers, glyphs, logos, captions, signatures or watermarks. No stock-photo gloss, cartoons or mascots.




## Category artwork

The website header, social crop and YouTube shot for a category share a landscape original. Each Shorts illustration was generated separately at 9:16 and 2K using that category’s landscape original as its image reference in Higgsfield. All six source illustrations used FLUX.2 Pro in Unlimited mode in Chrome, batch size 1.

For landscape, join the shared paragraph above and the landscape scene. For portrait, join the paragraph below and the portrait scene. Use a single space between the paragraphs.

> Portrait 9:16 editorial illustration for a Cambodian student publication. Make a handmade two-ink cut-paper collage on warm uncoated cream paper (#faf7f1). Model the people and objects with dense charcoal-black (#211f1d) stipple, coarse offset-print halftone and the irregular cream rims of hand-torn paper. Use a single flat vermilion (#c72522) paper shape as the accent, paper showing through the ink for highlights. Generous quiet cream areas, a few large readable shapes, calm and observant. People have natural proportions and ordinary contemporary Cambodian clothes. Compose vertically for a phone screen. Keep the face, hands and defining object comfortably inside the central area with breathing room at top and bottom. All surfaces are unlettered: no words, numbers, glyphs, logos, captions, signatures or watermarks. No stock-photo gloss, cartoons or mascots.

### Mindset

[Header](categories/mindset/header.webp) · [Social crop](categories/mindset/social.jpg)

**Landscape scene**

> A Cambodian university student in her twenties sits in three-quarter profile at a wooden classroom desk. Her left hand rests on a closed notebook. Her right hand is raised just above her shoulder as she asks a question. At the other edge of the frame a classmate turns to listen. A strip of vermilion curtain hangs beside an open louvered window. Candid, composed adult faces with the tonal detail of cutouts from a monochrome documentary print. Emphasize natural anatomy, irregular stipple and quiet cream paper around the raised hand. Keep both faces clear of the outer edges. The notebook cover is plain.

**Portrait scene**

> Use the attached landscape classroom print as the visual reference for the same two Cambodian students, pale shirts, wooden desks, louvered window and red curtain. In a native vertical composition, show the young woman speaking with one open hand lifted and her other hand on the closed notebook. Let the listening classmate be seen in partial back profile at the lower side. Keep the speaker’s face, raised hand and closed notebook fully inside the portrait frame. The gesture is quiet and natural, the wall is unmarked cream paper.

### Study habits

[Header](categories/study-habits/header.webp) · [Social crop](categories/study-habits/social.jpg)

**Landscape scene**

> A young Cambodian man draws a drinking cup from life at his small desk at night. Side view, his face and pencil hand lit by a shaded desk lamp. The real cup sits beside his open sketchbook. On the cream page is a single plain outline drawing of that cup, with ample untouched paper around it. A red cloth bookmark hangs over the desk edge. Dark louvered window and simple wooden furniture. A quiet daily practice, drawn as a grainy documentary print. The cup drawing is the only mark on the page. Omit handwriting, imitation writing, ticks and numbers.

**Portrait scene**

> Use the attached night-desk print as the reference for the same young Cambodian man, short dark hair, pale shirt, shaded lamp and red bookmark. Compose a native vertical shot: his attentive profile in the upper middle, pencil and open sketchbook in the center, a plain cup immediately beside the page. Show the simple outline of the cup on the page, with no writing. Keep the cup, hand and face visible together and clear of the bottom strip. Dark shutters behind him and the same tactile two-ink paper print.

### Reflection

[Header](categories/reflection/header.webp) · [Social crop](categories/reflection/social.jpg)

**Landscape scene**

> On a shaded campus veranda in Cambodia, a young woman listens back to a recording through one wired earbud. She looks down at the phone in one hand, thumb paused over a single simple unlabeled sound wave. On the bench beside her is an unlettered pocket card with a small charcoal sketch of the market stall she described. Close three-quarter view from above her shoulder. Focus on her attentive profile, phone and card as one clear grouping. A torn red paper strip echoes the bench edge, open cream space around the grouping. Documentary halftone cutouts.

**Portrait scene**

> One continuous, full-height close portrait on a Cambodian veranda. Use the reference for the same woman with tied-back dark hair, dark shirt, wired earbud and ink texture. Frame her listening profile large in the upper half; her hands cradle one phone just below her face. Low in the scene, one hand-drawn picture card rests on the edge of the red bench. The phone is turned toward her. The railing and bench connect the whole scene from top to bottom. No graphic panels, floating symbols, separate vignettes, repeated phone or second card. No graphics outside the physical scene. Fill the vertical frame with this quiet moment.

### Motion exports

Pillow applied the same palette treatment used for the website and center-cropped each original to its video canvas. The full view is the start frame for Mindset and Study habits and the end frame for Reflection. Pillow produced the other endpoint by scaling and translating the full-view still. Both JPEGs use quality 94, sRGB and 4:4:4 chroma. FFmpeg encoded the six-second, 30 fps H.264 camera moves. The [editing kit](../video/categories/README.md) links every shot and its two stills. The [keyframe sheet](../video/categories/KEYFRAMES.csv) records the exact zoom, position and timing for each format.
