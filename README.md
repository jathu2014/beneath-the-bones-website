[Source-Files-README.txt](https://github.com/user-attachments/files/34185444/Source-Files-README.txt)
BENEATH THE BONES
SOURCE FILES AND HANDOVER README

PROJECT OVERVIEW
Beneath the Bones is an interactive museum website for exploring a blue whale through 3D models, anatomy hotspots, animation, whale audio, synchronised vibration on supported devices, and optional desktop camera hand controls.

SOURCE CODE REPOSITORY
https://github.com/jathu2014/beneath-the-bones-website

LIVE WEBSITE
https://beneath-the-bones-website.vercel.app/

ACCESSING THE SOURCE
Open the GitHub repository link above to view the project files and version history. To obtain a local copy, use GitHub's Code > Download ZIP option and extract the archive, or clone the repository with Git:

git clone https://github.com/jathu2014/beneath-the-bones-website.git
cd beneath-the-bones-website

The assessor must have access to the repository. If it is private, grant the required assessors access before submission. Ensure that the submitted repository contains all referenced media assets and the intended final version.

PROJECT STRUCTURE
index.html        Home page and museum introduction
page1.html        3D skeleton/transformation and anatomy viewers
page2.html        Whale audio experience
page3.html        Animation, audio and haptic immersion experience
css/              Global and page-specific styles
js/               Audio, animation, haptics and hand-tracking logic
assets/models/    GLB models
assets/audio/     Audio recordings
assets/images/    Images and illustrations
tests/            Gesture geometry tests
docs/             Handover instructions and asset attribution records

Some interaction logic is also contained in inline scripts in the HTML pages.

TECHNOLOGIES
HTML, CSS and JavaScript form the static website. The project uses model-viewer for 3D models, WaveSurfer.js for audio, the browser vibration API for haptics, MediaPipe Tasks Vision for hand tracking, and Google Fonts for typography. Hosting is provided through Vercel.

LOCAL SETUP
1. Install Python 3 if it is not already available.
2. Download or clone the complete repository, including the assets folder.
3. Open a terminal in the extracted or cloned project folder.
4. Run:

   python -m http.server 8000 --bind 127.0.0.1

5. Open http://localhost:8000/ in a browser.
6. Keep the server running during use. Press Ctrl+C in the terminal to stop it.

If port 8000 is occupied, use 8001 in both the command and browser address. Serve the site over HTTP rather than opening HTML files directly. There is no npm install, compilation step, database or backend service required by this source tree.

Internet access is required to load the externally hosted libraries, fonts, tracking WASM and hand-tracking model. This is not a fully offline package.

USING THE WEBSITE
Home: introduces the museum, project and whale exhibit.
See: explore the 3D models, play the transformation animation and select anatomy hotspots.
Hear: start/pause audio, seek through the recording and adjust volume.
Feel: start/stop the combined animation, audio and vibration experience.

Normal mouse/touch rotation and zoom remain available. Audio starts through a visitor's click or tap. Vibration requires a compatible device and browser; test on a physical device.

CAMERA HAND CONTROLS
The current gesture pilot is for desktop/laptop layouts with a viewport of at least 900px, hover support and a fine pointer. It is not enabled for touch-only mobile layouts.

1. Select Enable hand gestures beside a viewer.
2. Allow camera access when prompted.
3. Pinch thumb and index finger on one hand and move the hand to rotate.
4. Pinch with both hands and move them apart/together to zoom.
5. Release the pinch to stop manual gesture input.
6. Select Disable hand gestures to release the camera.

Use good lighting and keep both hands visible when zooming. The camera requires a secure context such as the HTTPS website or localhost. Video frames are processed locally by the tracking implementation and are not recorded or uploaded. External tracking resources are downloaded during initialisation.

RESET AND TROUBLESHOOTING
Stop audio/immersion using its controls and disable gestures after use. Reload the page to reset the experience.

If assets fail to load, check the connection, relative paths, filename case and browser console. Ensure that all model, image and audio files were included in the repository and deployment.

If audio is silent, start playback with a direct click/tap and check device media volume. If the camera is unavailable, check browser permissions and close other applications using the camera. Mouse controls remain available if hand tracking fails.

MAINTENANCE
Shared presentation: css/museum.css
Audio source paths: AUDIO_SRC in js/page2.js and js/page3.js
Vibration timestamps and patterns: HAPTIC_PEAKS in js/page3.js
Model paths and initial camera settings: the corresponding HTML files
Anatomy hotspot positions and camera logic: page1.html
Camera lifecycle and gesture controls: js/hand-gestures.js
Tracking resources: js/hand-gestures-worker.js
Gesture recognition and camera mapping: js/hand-gesture-math.mjs

Keep the Hear and Feel audio paths consistent. Recheck haptic timing when replacing audio. Recheck animation and hotspot positions when replacing models.

OPTIONAL AUTOMATED CHECK
With Node.js installed, run from the project root:

node tests/hand-gesture-math.test.mjs

This tests synthetic gesture geometry. It does not replace real-device testing of hand tracking, audio, haptics or the complete user journey.

ASSETS AND PERMISSIONS
Provide licences, original source links, creator credits and any written permissions for models, images and audio in the asset register. Include original editable production files separately where available. Verify scientific and museum statements against reliable references. Provide the required AI-use declarations in the assessment dossier.

FINAL RELEASE RECORD
Final submitted commit or release tag: [Team to complete]
Matching deployment date or identifier: [Team to complete]
Maintainer name and support email: [Team to complete]

The repository and live website must represent the same approved submission. Confirm that the final source, documentation and assets have been uploaded before handing over the links. This README does not itself confirm that a local change has been pushed or deployed.
