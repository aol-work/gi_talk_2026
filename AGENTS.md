# Robot control presentation

## Sprache
Der Vortrag und alle sichtbaren Folientexte, Beschriftungen, Bedienelemente und Vortragsnotizen sind auf Deutsch. Auch die Zusammenarbeit in diesem Chat erfolgt auf Deutsch. Etablierte Fachbegriffe (z. B. Policy, VLA, Diffusion Policy, World-Action Model), Paper-Titel und Code-Bezeichner dürfen Englisch bleiben.

## Intent
Build a browser-based talk using Three.js, beginning with: “Why can AI prove new mathematical theorems, but a robot still isn’t ironing our shirts at home?” Treat this as a rhetorical question, not a claim that ironing demonstrations do not exist. Explain robot-control inputs and outputs before introducing model structures.

## Talk progression
1. Symbols versus physical interaction: uncertainty, contact, deformation, feedback.
2. Define observations, goals, action representations, frames, and horizons.
3. Explain the closed-loop execution interface and low-level controller.
4. Walk through direct policies, diffusion policies, VLAs, and world-action models.
5. Compare design axes and return to household reliability.

Diffusion is an action-generation approach; VLA describes modalities; world-action modeling includes future-world prediction. These categories overlap. Avoid presenting them as an exclusive taxonomy. Keep claims grounded in primary papers/project pages and include sources with slides. Mark toy animations as illustrative, never as trained model outputs or physics simulations. Verify specific theorem-proving examples before adding them.

## Implementation
- Vite + vanilla JavaScript + Three.js; browser-only, no backend required.
- `src/slides.js`: ordered slide content, notes, sources, and scene identifiers.
- `src/scene.js`: shared renderer and procedural 3D diagrams. Dispose replaced geometry/materials.
- `src/main.js`: navigation, hash links, overview, notes, fullscreen.
- `src/style.css`: responsive presentation styling.
- Preserve forward/back buttons, keyboard navigation, and direct slide selection.
- Use readable HTML for text and accessible controls alongside Three.js canvas scenes.
- Support reduced motion and a readable fallback if WebGL is unavailable.
- Keep dependencies small and assets local; the presentation should work without network after build when served locally.
- No remote deployment unless requested. Do not commit credentials, environment files, dependencies, or generated output.

## Development and validation
`npm install`, then `npm run dev`. Run `npm test` and `npm run build` after functional changes. For navigation/rendering changes, check first/last boundaries, slide picker focus and Escape, hash links, notes, narrow screens, and browser console when browser tooling is available. Do not claim browser verification from a successful build alone.

## Scope
This is a starter talk, not a robot controller. Prefer clear explanations and useful visuals over decorative animation. Do not add hardware integration, accounts, or a slide-editor framework without a concrete need.
