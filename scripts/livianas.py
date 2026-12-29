"""
Versiones livianas para que la web cargue rápido (correr al sumar piezas o videos):

    python scripts/livianas.py

- Imágenes de obras.json: <nombre>-sm.webp, la que usan los celulares (src/pic.js).
- Videos de public/media/videos y obras/ia: <nombre>-mini.mp4, sin sonido, para los
  celulares que se reproducen solos. El original se abre al hacer clic.
Solo hace las que faltan o quedaron viejas. Necesita Pillow y ffmpeg.
"""
import json, pathlib, subprocess
from concurrent.futures import ThreadPoolExecutor
from PIL import Image

RAIZ = pathlib.Path(__file__).resolve().parents[1]
PUB = RAIZ / "public"


def ancho(w):  # igual que smallWidth en src/pic.js
    return 900 if w >= 1300 else 500 if w > 800 else 400


def vieja(origen, destino):
    return not destino.exists() or destino.stat().st_mtime < origen.stat().st_mtime


def piezas(o):
    if isinstance(o, dict):
        if o.get("w", 0) >= 700 and str(o.get("src", "")).endswith(".webp"):
            yield o["src"], o["w"]
        for v in o.values():
            yield from piezas(v)
    elif isinstance(o, list):
        for v in o:
            yield from piezas(v)


def imagen(x):
    src, w = x
    a = PUB / src.lstrip("/")
    b = a.with_name(a.stem + "-sm.webp")
    if vieja(a, b):
        im = Image.open(a)
        n = ancho(w)
        im.resize((n, round(im.height * n / im.width)), Image.LANCZOS).save(b, quality=78, method=6)
        return 1
    return 0


def video(a):
    b = a.with_name(a.stem + "-mini.mp4")
    if not vieja(a, b):
        return 0
    subprocess.run(
        ["ffmpeg", "-v", "error", "-nostdin", "-y", "-i", a, "-an",
         "-vf", "scale='if(gt(iw,ih),min(600,iw),min(360,iw))':-2,fps=30",
         "-c:v", "libx264", "-crf", "30", "-maxrate", "380k", "-bufsize", "760k",
         "-pix_fmt", "yuv420p", "-threads", "3", "-map_metadata", "-1", "-movflags", "+faststart", b], check=True)
    return 1


obras = json.loads((RAIZ / "src/projects/obras.json").read_text(encoding="utf-8"))
videos = [v for d in ("videos", "obras/ia") for v in (PUB / "media" / d).rglob("*.mp4") if not v.stem.endswith("-mini")]
with ThreadPoolExecutor(8) as p:
    print("imágenes nuevas:", sum(p.map(imagen, set(piezas(obras)))))
with ThreadPoolExecutor(4) as p:
    print("videos nuevos:", sum(p.map(video, videos)))
