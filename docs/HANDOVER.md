# Handover and operating guide

## Release identification

- Project: Beneath the Bones
- Public URL: https://beneath-the-bones-website.vercel.app/
- Repository: https://github.com/jathu2014/beneath-the-bones-website
- Final submitted commit or release tag: [Team to record]
- Deployment corresponding to that commit: [Team to confirm]
- Handover date: [Team to complete]
- Maintainer and support email: [Team to complete]
- Repository and Vercel account owner: [Team to complete; do not include passwords or access tokens]

## Setup and hosting

Use the local server instructions in the root README. The project is a static website and does not need a separate build step. Keep the HTML files, `css`, `js` and `assets` in their current relative layout. The public site is hosted on Vercel; account access and current project settings must be handed over by the owner through the normal service access controls.

To prepare a release, review the changes, run the relevant tests, commit the approved source, and publish through the team's existing Vercel workflow. Confirm that the deployment is associated with the intended commit. Verify the public URL after deployment. Do not assume that a working local copy proves the deployed site has the same features.

Retain a copy of the approved source and the commit/release identifier. An optional source ZIP can support an offline handover, but it does not replace the repository history needed for contribution evidence. Include original editable production files separately if the team has Blender, audio, image or other project files that are not stored here.

## Museum demonstration procedure

1. Open the public site with an internet connection and allow the model and audio files to load.
2. Navigate through Home, See, Hear and Feel.
3. Use the mouse or touch to explore the viewers; select anatomy hotspots on See.
4. Start audio using its playback button and adjust the device media volume.
5. On a compatible vibration-capable device, enable haptics and start the Feel experience.
6. For desktop gestures, position a webcam with good lighting, enable hand gestures and grant camera permission. Demonstrate one-hand pinch movement for rotation and two-hand pinches for zoom.
7. Disable gestures after the demonstration to turn off the camera.

## Reset and shutdown

Stop the immersion/audio experience using its controls. Disable hand gestures to release the webcam. Reload the page to return the page state and camera view to its initial configuration. Close the site when the demonstration is finished. For the local server, press Ctrl+C in its terminal. There is no project database or saved visitor profile to reset in this implementation.

## Configuration and maintenance

- Visual theme, type sizes and common viewer layout: `css/museum.css`.
- Primary audio path: `AUDIO_SRC` in both `js/page2.js` and `js/page3.js`; keep them consistent.
- Vibration patterns and timestamps: `HAPTIC_PEAKS` in `js/page3.js`; revalidate against the recording if the audio changes.
- GLB paths, initial viewing attributes and educational content: corresponding HTML pages.
- Anatomy hotspot positions and camera focus logic: `page1.html`.
- Camera lifecycle, desktop eligibility and gesture UI: `js/hand-gestures.js`.
- Tracking dependency versions and model resource: `js/hand-gestures-worker.js`.
- Pinch recognition and rotation/zoom mapping: `js/hand-gesture-math.mjs`.

When updating a dependency, test the interaction that uses it and retain the previous working release for recovery. Replacing a GLB can change its dimensions, animation names or hotspot positions. Check all of these before accepting the new model.

## Manual acceptance checks

These are checks to execute, not a record that they have all passed. Record the actual device/browser, date, result and evidence in the testing dossier.

- All four pages and navigation links open without broken local resources.
- Both See viewers and the Feel viewer load; mouse/touch rotation and zoom work.
- Transformation animation and anatomy hotspot camera navigation work.
- Audio starts, pauses, seeks and finishes correctly; test the actual target phones as well as laptops.
- Begin/Stop Immersion coordinates animation, audio and status indicators.
- Vibration patterns are tested on a supported physical device; document unsupported devices.
- Desktop gestures start only after opt-in, rotate/zoom with real hands, and release the camera after disabling or leaving the page.
- Denied camera access, unavailable camera and tracking download failures show a usable fallback.
- Mobile layouts remain readable and operable; camera gestures are currently excluded on touch-only/narrow layouts.
- Reloading resets the experience and the deployed release matches the submitted source.

## Known constraints and troubleshooting

Models, images and audio may take time to load, especially on slower networks. Libraries, fonts, tracking WASM and the hand model are external dependencies, so this package is not fully offline-ready.

If a model or audio fails to load, check the network connection, file path/case, resource availability and browser console. Verify that the complete assets directory was included in the deployment. For silent audio, start playback with a direct click/tap and check the device media volume. Actual audio/haptic behaviour must be checked on the target devices.

If the gesture button is absent, check the desktop eligibility rules above. Camera access requires a secure context such as the HTTPS public site or localhost. If camera access is denied, change the site's camera permission in the browser; if the camera is busy, close other camera apps. Tracking depends on lighting, visibility of the hands, device performance and external model downloads. Mouse controls remain available.

Vibration availability depends on the device and browser. A support check in code does not prove the motor produced the expected pattern. Museum/scientific statements and any claims about recording origin must be supported by verified references in the project dossier.

## Outstanding handover information

Complete the release, ownership and support fields above. Complete all asset source and licence records, include any original editable media project files, and attach real testing and acceptance evidence. Keep confidential peer reviews and personal information outside the publicly hosted website.
