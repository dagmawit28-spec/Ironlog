# Dag's iron log

A six-day workout tracker for the phone. One page, no build step, no account, works offline.

- Tap **Set done** to log a set. You see one lift at a time, then a full-screen rest countdown.
- Tap the camera button to count reps by tracking a joint. Video stays on the phone.
- See muscles worked, calories, runs, body weight and best sets.

## Put it on an iPhone

1. Open the site in Safari.
2. Share, then Add to Home Screen.
3. Always open it from that icon. Safari and the icon keep separate logs.

The log is stored on the phone only. Use History, Backup to save a copy.

## How the strain check works

The camera times the lifting half of every rep. Slowing down is a sign you are getting close to failure. Under 12% with every rep hit adds 5 lb to the next set. Over 45%, or missing the rep range, takes 5 lb off. Anything between leaves the weight alone. It is an estimate, it can't see form or pain.

## What the camera does

Everything runs on the phone. MediaPipe tracks the body and counts reps. PP-OCRv3 (Apache 2.0, via RapidOCR) with ONNX Runtime Web (MIT) reads plate and dumbbell numbers. Plates can hide each other, so the app picks the likeliest total and asks. Form tips are simple angle checks. They can't see a rounded back or pain.

When you change `index.html`, bump the `v` meta tag so open copies update themselves.

## Files

- `index.html`: the whole app. Exercises are in `L`, the workouts in `SLOT`, starting weights in `SHARE`.
- `pose/`: Google MediaPipe Tasks Vision 0.10.14 and the pose landmarker full model (Apache 2.0).
- `sw.js`: offline support.

`body/` holds pictures rendered from [Z-Anatomy](https://github.com/LluisV/Z-Anatomy) (CC BY-SA 4.0), which is based on BodyParts3D, © The Database Center for Life Science (CC BY-SA 2.1 Japan). Changes: head removed, some muscles enlarged, recoloured, cut into one layer per muscle. The pictures are shared under CC BY-SA 4.0.

Icons are from [Lucide](https://lucide.dev) (ISC license).

## Run it locally

`python3 -m http.server`, then open http://localhost:8000

Font: Archivo, SIL Open Font License (fonts/OFL.txt).
