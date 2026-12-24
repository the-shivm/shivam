// Configuration for the direct-loading ASCII scene.
// The image inside assets/ loads automatically with no file picker prompt.
window.SCENE_CONFIG = {
  // Fallback image path inside assets/ when served by any static HTTP server
  // (e.g., VS Code Live Server, python3 -m http.server, GitHub Pages).
  // When using `npm start` or `start.command`, the server automatically picks
  // the image present in the assets/ folder.
  src: "assets/image.jpg",

  // Keep all pixels of full-frame scenes (landscapes, photos with bright skies/snow).
  // Set to true only for cutout portraits on a plain white background.
  removeWhiteBackground: false,

  // Feather width (in px) around the edges of the scene.
  featherPx: 36,

  // Portrait-only features (leave eyes empty and face null for landscapes/general scenes).
  // For a human portrait, press C in the browser and click left eye, right eye, chin.
  eyes: [],
  face: null,
  wind: { x: 1, y: -0.2 },
  body: [],
  hand: [],
  fingers: []
};
