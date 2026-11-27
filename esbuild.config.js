import build from "./config/esbuild.defaults.js"

// You can customize this as you wish, perhaps to add new esbuild plugins.
//
// ```
// import { copy } from 'esbuild-plugin-copy'
// 
// const esbuildOptions = {
//   plugins: [
//     copy({
//       resolveFrom: 'cwd',
//       assets: {
//         from: ['./node_modules/somepackage/files/*')],
//         to: ['./output/_bridgetown/somepackage/files')],
//       },
//       verbose: false
//     }),
//   ]
// }
// ```
//
// You can also support custom base_path deployments via changing `publicPath`.
//
// ```
// const esbuildOptions = {
//   publicPath: "/my_subfolder/_bridgetown/static",
//   ...
// }
// ```

/**
 * @typedef { import("esbuild").BuildOptions } BuildOptions
 * @type {BuildOptions}
 */
const esbuildOptions = {
  plugins: [
    // add new plugins here...
  ],
  globOptions: {
    excludeFilter: /\.(dsd|lit)\.css$/
  }
}


// --- bridgetown-template esbuild ---
// Deploy writes the production bundle outside output/ so a running
// `bridgetown start` cannot inject live reload into the published files.
if (process.env.BRIDGETOWN_DESTINATION) {
  esbuildOptions.bridgetownConfig = {
    ...(esbuildOptions.bridgetownConfig || {}),
    destination: process.env.BRIDGETOWN_DESTINATION,
  }
}

// Hashed filenames for images, fonts, and downloads. A loader key in
// esbuildOptions replaces Bridgetown's whole default map, so the standard
// extensions are listed here and any loaders already set on esbuildOptions win.
if (!esbuildOptions.assetNames) {
  esbuildOptions.assetNames = "assets/[name].[hash]"
}

esbuildOptions.loader = {
  ".jpg": "file",
  ".jpeg": "file",
  ".png": "file",
  ".gif": "file",
  ".svg": "file",
  ".avif": "file",
  ".jxl": "file",
  ".webp": "file",
  ".woff": "file",
  ".woff2": "file",
  ".ttf": "file",
  ".eot": "file",
  ".pdf": "file",
  ...(esbuildOptions.loader || {}),
}
// --- end bridgetown-template esbuild ---

build(esbuildOptions)
