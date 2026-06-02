CARBON CHAINS — 3D MODEL DROP-IN

Drop .glb (preferred) or .gltf model files into this folder. The home page
auto-detects them by filename and swaps the static photo for an interactive
<model-viewer>. Filenames the page already looks for:

  anchor-stockless.glb     → hero accent + anatomy figure + Stockless product card
  anchor-hhp.glb           → High-holding anchor product card
  chain-studlink.glb       → Stud-link product cards (R3 + R4)
  chain-openlink.glb       → Open-link product card
  kenter-shackle.glb       → Kenter shackles product card

Guidelines for the models so they sit on-brand:
  - Material: brushed/galvanised steel (matte, low spec).
  - Background: transparent. The page provides the surface.
  - Up axis: Y-up.
  - Centred on origin. Bounding sphere ≈ 1.0 unit.
  - No baked lighting in the texture — let model-viewer light it
    so it matches the page's ink/paper surfaces.
  - For the anatomy anchor: include 4 named meshes — crown_shackle,
    shank, trunnion_pin, flukes — so hotspots can target them.

USDZ files with matching names are loaded automatically for iOS AR.
