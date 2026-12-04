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
