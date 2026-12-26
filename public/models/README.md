# 3D Desk Models Handoff Guide

Drop your Draco-compressed Blender `.glb` exports into this folder (`public/models/`) using the exact filenames below. `<ModelSlot>` in `src/components/scene/DeskObjects.tsx` automatically detects each file and replaces the stylized placeholder with zero code changes.

## Required Filenames & World Scale

| Object | Exact Filename | Target Width / Height (1 unit = 1m) | Desk Role |
| :--- | :--- | :--- | :--- |
| **Book** | `book.glb` | ~0.52m × 0.38m | My Journey (Experience) |
| **MacBook M2** | `macbook-m2.glb` | ~0.66m wide × 0.44m deep | About Me (Profile) |
| **Apple iMac** | `imac.glb` | ~0.88m wide × 0.62m tall | My Projects |
| **iPad Air** | `ipad-air.glb` | ~0.46m wide × 0.32m tall | Technology (Skills) |
| **iPhone 16** | `iphone-16.glb` | ~0.14m wide × 0.27m tall | Contact |

## Orientation & Origin Rules
- **Coordinate System:** Y-up, **-Z forward** (or +Z facing the camera; adjust `rotation` in `src/data/content.ts` if needed).
- **Origin Point:** Place the object's origin at the **bottom center** (`Y = 0` resting on the desk surface) so it sits cleanly on top of the cyan hologram emitter ring.
- **Transforms Applied:** In Blender, select all meshes and run `Ctrl + A` → **Apply All Transforms** (Scale = `1, 1, 1`, Rotation = `0, 0, 0`) before exporting.

## Blender Export Settings (`.glb` + Draco)
1. **File → Export → glTF 2.0 (.glb/.gltf)**
2. **Format:** `glTF Binary (.glb)`
3. **Include:**
   - Check `Selected Objects` (if exporting one by one)
   - Do **not** include Cameras or Punctual Lights
4. **Transform:** Check `+Y Up`
5. **Data → Mesh → Compression:**
   - Enable **Compression** (Draco)
   - Compression Level: `6`
   - Quantization: Position `14`, Normal `10`, Tex Coord `10`
6. **Materials / Textures:** Keep texture maps ≤ `2048×2048` (`2K`) in WebP or PNG/JPEG for fast loading.
