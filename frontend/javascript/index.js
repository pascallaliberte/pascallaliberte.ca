import "$styles/index.css"
import "$styles/syntax-highlighting.css"

// --- bridgetown-template fingerprinted assets ---
// Fingerprint frontend/images and frontend/downloads so asset_path,
// fingerprinted_image, and fingerprinted_download can find them.
// The forEach calls keep esbuild from dropping the imports.
import images from "../images/**/*.{jpg,jpeg,png,webp,avif,svg,gif}"
import downloads from "../downloads/**/*.pdf"
Object.values(images).forEach(() => {})
Object.values(downloads).forEach(() => {})
// --- end bridgetown-template fingerprinted assets ---
