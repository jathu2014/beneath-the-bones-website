<<<<<<< HEAD
# Beneath the Bones

An interactive museum website for exploring a blue whale through 3D models, anatomy hotspots, animation, whale audio, synchronised vibration on supported devices, and optional desktop camera hand controls.

- Public website: https://beneath-the-bones-website.vercel.app/
- Source repository: https://github.com/jathu2014/beneath-the-bones-website
- Handover and operating guide: [docs/HANDOVER.md](docs/HANDOVER.md)
- Asset sources and permission register: [docs/ASSETS_AND_ATTRIBUTIONS.md](docs/ASSETS_AND_ATTRIBUTIONS.md)

## Run locally

The website is static HTML, CSS and JavaScript. There is no npm installation, compilation step, database, backend service, or API key configured in this source tree.

1. Obtain this repository, including the `assets` directory.
2. Install Python 3 if it is not already available.
3. In a terminal opened at the project root, run:

   ```sh
   python -m http.server 8000 --bind 127.0.0.1
   ```

4. Open http://localhost:8000/ in a browser.
5. Keep the terminal running while reviewing the site. Press Ctrl+C to stop the server.

If port 8000 is already in use, substitute 8001 in both the command and URL. Use an HTTP server rather than opening the HTML files directly, so JavaScript modules and model loading can operate normally. Internet access is required for externally hosted libraries, fonts and hand-tracking resources.

## Pages and source layout

- `index.html`: introduction and museum/project information.
- `page1.html`: skeleton/transformation viewer and anatomy viewer with hotspots.
- `page2.html`: audio player and educational content.
- `page3.html`: animated swimming whale, audio and vibration experience.
- `css/`: global, page-specific and shared museum presentation styles.
- `js/`: playback logic, hand controls, tracking worker and gesture geometry.
- `assets/models/`: GLB models used by the viewers.
- `assets/audio/`: audio files.
- `assets/images/`: exhibit photographs and illustrations.
- `tests/`: automated gesture geometry checks.
- `docs/`: handover instructions and attribution records.

Some behaviour is also implemented in inline scripts in the HTML files. Check those scripts before changing model controls or hotspot behaviour.

## Visitor controls

Use mouse/touch controls to rotate and zoom the models. Audio starts through the Play or Begin Immersion button. Vibration is available only when supported by the device and browser.

Optional camera gestures are currently enabled only at a viewport width of at least 900px with a fine pointer and hover support. Select Enable hand gestures and allow the camera. Pinch with one hand and move it to rotate; pinch with both hands and move them apart/together to zoom. Release the pinch to stop manual gesture input. Hand controls do not replace normal mouse/touch controls.

The camera is optional. Tracking processes frames locally in a worker; this implementation does not record or upload the camera stream. External resources are downloaded to initialise tracking. Disable gestures to release the camera. The controller also stops on tab hiding, page exit, or when the viewer leaves the screen.

## Dependencies

Libraries are loaded directly from external hosts; they are not installed through a package manager:

- model-viewer 3.3.0 on the See page and 3.4.0 on the Feel page, from Google's hosted distribution.
- WaveSurfer.js 7.8.4, from cdnjs.
- MediaPipe Tasks Vision 0.10.21 and matching WASM resources, from jsDelivr.
- MediaPipe Hand Landmarker model, from Google Cloud Storage.
- Libre Caslon Display, Cormorant Garamond and Source Sans 3, from Google Fonts.

Exact resource URLs are in the HTML files and `js/hand-gestures-worker.js`. Asset permissions and third-party notices must be reviewed before final submission or redistribution; see the attribution register.

## Verification

With Node.js installed, run:

```sh
node tests/hand-gesture-math.test.mjs
```

This checks gesture geometry and camera limits using synthetic hand landmarks. It does not establish real-camera accuracy, mobile audio compatibility or haptic timing. Use the manual checks in the handover guide and retain actual test evidence separately for the assignment.

## Submission release

The public URL and the local source tree can represent different revisions. Before submission, confirm that the repository and Vercel deployment contain the same approved final release. Record its commit identifier in the handover guide and ensure assessors can access the repository and assets. These instructions do not themselves publish or deploy any changes.
=======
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
>>>>>>> 12818dfee634d1e024657d5d400f30a814375821
