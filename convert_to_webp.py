import subprocess
import sys

try:
    import imageio_ffmpeg
except ImportError:
    print("imageio-ffmpeg not found. Run: pip install imageio-ffmpeg")
    sys.exit(1)

ffmpeg_exe = imageio_ffmpeg.get_ffmpeg_exe()
input_path = "HERO IIT RCC.mp4"
output_path = "hero.webp"

print(f"Converting '{input_path}' to animated WebP at 1080p...")
print("This will take a few minutes. Please wait...")

# Convert MP4 to high-quality animated WebP
# scale=1280:-2   -> 1280x720 (sharp HD, no pixelation)
# fps=15          -> cap at 15fps (invisible difference for backgrounds, halves file size)
# quality 75      -> high visual quality
# preset photo    -> best for real-world photographic content
result = subprocess.run([
    ffmpeg_exe,
    "-i", input_path,
    "-vf", "scale=1280:-2,fps=15",
    "-vcodec", "libwebp",
    "-lossless", "0",
    "-quality", "75",
    "-loop", "0",
    "-preset", "photo",
    "-an",
    output_path,
    "-y"
])

if result.returncode == 0:
    import os
    size = os.path.getsize(output_path) / 1024 / 1024
    print(f"\nSuccess! Output size: {size:.2f} MB")
    print(f"Saved to: {output_path}")
else:
    print("Conversion failed. Check the error above.")
