from PIL import Image
import os

input_path = "New hero.webp"   # always read from the original
output_path = "hero.webp"      # write to the optimized file

img = Image.open(input_path)
original_size = os.path.getsize(input_path) / 1024 / 1024
print(f"Original size: {original_size:.2f} MB")

frames = []
durations = []
frame_index = 0

try:
    while True:
        # Keep every other frame (halves frame count, animation still smooth)
        if frame_index % 2 == 0:
            frame = img.copy().convert("RGB")   # RGB is lighter than RGBA

            # Scale down to 1280px wide — sharp enough to fill any screen without pixelation
            max_width = 1280
            if frame.width > max_width:
                ratio = max_width / frame.width
                new_size = (max_width, int(frame.height * ratio))
                frame = frame.resize(new_size, Image.LANCZOS)

            frames.append(frame)
            # Double the frame duration to compensate for skipped frames
            durations.append(img.info.get("duration", 100) * 2)

        frame_index += 1
        img.seek(img.tell() + 1)
except EOFError:
    pass

print(f"Frames after reduction: {len(frames)}")
print(f"Frame size: {frames[0].width}x{frames[0].height}")
print("Saving optimized file... (this may take a moment)")

frames[0].save(
    output_path,
    save_all=True,
    append_images=frames[1:],
    format="WEBP",
    quality=75,         # Higher quality to eliminate pixelation
    method=6,           # Best possible VP8 compression (worth the wait)
    duration=durations,
    loop=0,
    minimize_size=True, # Extra flag: tells Pillow to squeeze every byte it can
)

final_size = os.path.getsize(output_path) / 1024 / 1024
saving = (1 - final_size / original_size) * 100
print(f"Optimized size: {final_size:.2f} MB")
print(f"Total reduction: {saving:.1f}%")
print("Done!")
