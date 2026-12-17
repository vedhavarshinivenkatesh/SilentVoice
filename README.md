# SilentVoice
**Personal prototype · Vedhavarshini V · 17 December 2026 · pre-event version**

A bilingual board for everyday communication. Try the built-in phrase “I need water” in English and Tamil. This experiment has not been validated with target users. Keep another method available for important communication.

## Quick start
Open index.html in a modern browser. Manual controls, nine phrase pairs and the 18 embedded synthetic audio clips require no model download. For webcam mode use HTTPS or localhost in a top-level browser window. From the folder run python -m http.server 8000 --bind 127.0.0.1 and open http://localhost:8000/ or publish the files at the root of a GitHub Pages site. Allow camera access only when ready. The model and runtime need internet access. No API key or microphone needed.

## Try the board
- Click a phrase for a silent preview, then Confirm & speak or Cancel. Large text shows the selected phrase. Escape closes it.
- From the initial page, press the right arrow twice, Enter to preview and Enter again to confirm. Use Tab and Space to operate buttons.
- Practice mode simulates gestures without calling a model. Start fresh, select Try without camera, then right twice, Nod, left to cancel, Nod, Nod. Try Tamil and Large text.
- Custom phrases last until refresh. Speech for these depends on matching device voices. Some may use network speech services. Avoid sensitive text.
- If autoplay is blocked, select the phrase and confirm manually. Check device volume. If speech fails, use Large text.

## Camera mode
Choose Start camera. Wait for loading, look straight ahead and remain still for 20 stable frames. Show camera preview if you want framing feedback. Return to centre for at least 300 ms between gestures. Turn left or right for the selected hold time. Lower the chin for the hold time to preview. Centre and repeat to confirm. Turn sideways during preview to cancel. Adjust duration from 0.35 to 1.3 seconds. Recalibrate after moving your chair. Pause suspends commands, Stop camera releases capture. Switch tabs to stop capture.

## Implementation
The browser imports @mediapipe/tasks-vision 0.10.14 from jsDelivr and Face Landmarker float16 version 1 from Google Storage on demand. The model estimates face landmarks. Nose offset from the outer-eye midpoint, normalized by eye span and face height, is compared with the calibrated neutral pose. A timed gate fires once and requires neutral before rearming. Head movements are used, not gaze tracking or inferred intent. Small or ambiguous movements may be missed. Tracking loss clears a pending preview and sustained loss after calibration pauses gesture input. Manual controls remain available.

Camera frames are processed in the browser. The application contains no recording, analytics, frame upload or saved calibration feature. Network traffic has not been independently audited. Model and script hosting are external dependencies.

## Test evidence
Run node checks.cjs in this directory. It exercises gesture logic with synthetic landmark coordinates, including short turns, repeated dips, held movement, cancellation, multiple faces and pause. A separate Python MediaPipe 0.10.32 check on the same model file returned one face with 478 landmarks from Google's sample portrait. That check did not exercise browser webcam inference.

The rendered interface was exercised through simulated navigation, cancellation, confirmation, language switching, pause, large text and custom entry. Physical camera tracking, actual speaker output, pronunciation, mobile compatibility and accessibility with intended users remain unverified. Device-checklist.csv is for recording real trials. For Tamil without a system voice, check preset audio first and the missing-voice message on a custom phrase.

## Credits and timing
OpenAI ChatGPT (Codex) proposed the project and generated the prototype, tests, documentation and demo materials before the ForgeHacks build window. Built-in clips were synthesized using eSpeak NG. Other tools used for testing and media include Qt WebEngine, Python, Pillow, NumPy and FFmpeg.
- https://ai.google.dev/edge/mediapipe/solutions/vision/face_landmarker/web_js
- https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task
- https://storage.googleapis.com/mediapipe-assets/portrait.jpg
- https://github.com/espeak-ng/espeak-ng

This version is pre-existing work. Preserve this history, disclose it and document any substantial new event work separately.
