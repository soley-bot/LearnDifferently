# Article illustration prompts

Each header was generated in Higgsfield’s Chrome web editor with FLUX.2 Pro, Unlimited mode, 16:9, 2K, batch size 1. To reproduce a prompt, join the shared paragraph and the article’s scene paragraph with a single space.

The visual reference was the site’s [market illustration](ld-hero.webp). The prompts describe its halftone ink and torn-paper edges. The cream, ink and red values come from [the site stylesheet](../css/site.css).

## Export settings

Both exports for each article use the same 1920 × 1088 Higgsfield original. In Pillow 12.2, the light paper, charcoal shadows and red pigment were mapped to `--bg` (#faf7f1), `--ink` (#211f1d) and `--red` (#c72522), preserving the grain between those tones.

The crop boxes below give the left edge, top edge, width and height in original pixels. Resize each crop with Lanczos to 1600 × 900 for `header.webp` or 1200 × 630 for `social.jpg`. WebP uses method 6. JPEG uses progressive encoding with 4:4:4 chroma.

| Article | Header crop | WebP quality | Social crop | JPEG quality |
| --- | --- | ---: | --- | ---: |
| Give English a place in your day | 80, 105, 1600, 900 | 40 | 80, 155, 1600, 840 | 80 |
| Notice what you can do now | 0, 4, 1920, 1080 | 49 | 0, 40, 1920, 1008 | 82 |
| You can start with words you already know | 0, 4, 1920, 1080 | 65 | 0, 40, 1920, 1008 | 87 |

## Shared paragraph

> Wide 16:9 editorial illustration for a Cambodian student publication. Make a handmade two-ink cut-paper collage on warm uncoated cream paper (#faf7f1). Model the people and objects with dense charcoal-black (#211f1d) stipple, coarse offset-print halftone and the irregular cream rims of hand-torn paper. Use a single flat vermilion (#c72522) paper shape as the accent, paper showing through the ink for highlights. Generous quiet cream areas, a few large readable shapes, calm and observant. People have natural proportions and ordinary contemporary Cambodian clothes. Keep the important gesture away from the top and bottom edges for a wide social crop. All surfaces are unlettered: no words, numbers, glyphs, logos, captions, signatures or watermarks. No stock-photo gloss, cartoons or mascots.

## Give English a place in your day

[Header](articles/give-english-a-place-in-your-day/header.webp) · [Social crop](articles/give-english-a-place-in-your-day/social.jpg)

> Dara has just parked his bicycle on the left bank of an everyday Cambodian canal. His back and three-quarter profile, a hand still on the handlebar, face the modest bridge in the middle distance. Two small commuters are crossing it, one walking, one cycling. Compose the bicycle, both whole wheels, Dara and the bridge as clipped black-and-white documentary halftone fragments on cream paper. Low angle from the bank; a single red torn-paper reflection on the water. Leave a generous unprinted cream foreground below the wheels as well as sky above his head. Let the pause before he goes indoors feel like a daily habit. Bare unmarked margins on every side.

## Notice what you can do now

[Header](articles/notice-what-you-can-do-now/header.webp) · [Social crop](articles/notice-what-you-can-do-now/social.jpg)

> An intimate overhead view of Soriya comparing two saved observations at her wooden desk in Cambodia. Two cream notebook leaves lie side by side on the same plane. The left leaf holds a tiny, spare ink sketch of a neighborhood shopfront. The right leaf shows the same shopfront with its awning and several bulging rice sacks drawn in more detail. Only pictures on the paper, no handwriting or pretend writing. Her hands steady the leaves, with the cuff of a plain cotton shirt at the lower edge. A torn vermilion rectangle under the sheets and the soft oblique shadow of an evening desk lamp give the pages depth. Make the two little shop sketches easy to distinguish at thumbnail size.

## You can start with words you already know

[Header](articles/start-with-words-you-know/header.webp) · [Social crop](articles/start-with-words-you-know/social.jpg)

> A conversation at a Cambodian fruit stall, shown as two facing cutouts from a grainy black-and-white documentary print. On the left, Lina, a young Khmer woman in a light cotton shirt, holds one elongated tapered mango near her chest. On the right, an older fruit seller in a patterned cotton blouse offers the second elongated mango in her open palm. One fruit per woman. Show both faces, both mangoes and the hands clearly, their eyes meeting across a bare wooden counter. Each mango has the distinctive uneven kidney shape of a Cambodian mango. Ink and cream halftone for fruit and skin. A torn red awning corner, woven bamboo in the stall, quiet daylight. Intimate medium shot. Human, candid, tactile, no signage.
