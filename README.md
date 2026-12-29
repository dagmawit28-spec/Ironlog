# Dag's iron log

A six-day workout tracker for the phone. One page, no build step, no account, works offline.

- Tap **Set done** to log a set. It fills in the weight and reps and starts the rest timer.
- Tap the camera button to count reps by tracking a joint. Video stays on the phone.
- See muscles worked, calories, runs, body weight, sleep, steps and best sets.

## Put it on an iPhone

1. Open the site in Safari.
2. Share, then Add to Home Screen.
3. Always open it from that icon. Safari and the icon keep separate logs.

The log is stored on the phone only. Use History, Backup to save a copy.

## Steps and sleep from Apple Health

A web page can't read Health, but an iPhone Shortcut can. Have it read the numbers, then open the site with `#steps=8421&sleep=7.2` at the end. iOS opens that link in Safari, so it only reaches the log kept in Safari.

## Files

- `index.html`: the whole app. Exercises are in `L`, the six days in `D`.
- `pose/`: Google MediaPipe Tasks Vision 0.10.14 and the pose landmarker lite model (Apache 2.0).
- `sw.js`: offline support.

## Run it locally

`python3 -m http.server`, then open http://localhost:8000
