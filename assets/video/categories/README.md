# Category motion kit

Each scene has a 1920 × 1080 landscape edit for YouTube and a separately illustrated 1080 × 1920 portrait edit for Shorts. Each MP4 runs for six seconds at 30 fps with 180 silent frames. The files use H.264, square pixels and SDR Rec. 709. The full-resolution JPEG keyframes use sRGB.

| Scene | Format | Motion clip | First frame | Last frame |
| --- | --- | --- | --- | --- |
| Mindset | YouTube | [Play](mindset/mindset-16x9-motion.mp4) | [Start](mindset/mindset-16x9-start.jpg) | [End](mindset/mindset-16x9-end.jpg) |
| Mindset | Shorts | [Play](mindset/mindset-9x16-motion.mp4) | [Start](mindset/mindset-9x16-start.jpg) | [End](mindset/mindset-9x16-end.jpg) |
| Study habits | YouTube | [Play](study-habits/study-habits-16x9-motion.mp4) | [Start](study-habits/study-habits-16x9-start.jpg) | [End](study-habits/study-habits-16x9-end.jpg) |
| Study habits | Shorts | [Play](study-habits/study-habits-9x16-motion.mp4) | [Start](study-habits/study-habits-9x16-start.jpg) | [End](study-habits/study-habits-9x16-end.jpg) |
| Reflection | YouTube | [Play](reflection/reflection-16x9-motion.mp4) | [Start](reflection/reflection-16x9-start.jpg) | [End](reflection/reflection-16x9-end.jpg) |
| Reflection | Shorts | [Play](reflection/reflection-9x16-motion.mp4) | [Start](reflection/reflection-9x16-start.jpg) | [End](reflection/reflection-9x16-end.jpg) |

## Editing the camera move

Drop the MP4 into a matching 30 fps sequence for a finished shot. To adjust the framing, import the full-view JPEG as a six-second still. Use **Start** for Mindset and Study habits, which push into the scene. Use **End** for Reflection, which pulls back from the listener and her phone.

The [keyframe sheet](KEYFRAMES.csv) gives the scale and position for each format. Positions are pixel offsets from the canvas center. Positive X moves the image right and positive Y moves it down. For an editor that displays absolute position, add the offsets to (960, 540) for landscape or (540, 960) for portrait.

Hold the opening composition through frame 12. Ease both scale and position until frame 167, then hold through frame 179. The interpolation is a smoothstep curve with zero speed at each end, given by `3t² − 2t³` over the move. The two JPEGs show the intended first and last compositions.

The illustrations were generated in Higgsfield’s Chrome editor with FLUX.2 Pro in Unlimited mode. Pillow and FFmpeg produced the camera moves locally. The source prompts and website crop settings are recorded in `assets/images/PROMPTS.md`.
