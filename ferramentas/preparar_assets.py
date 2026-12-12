#!/usr/bin/env python3
"""Prepara mapa, fotos e sprite do jogo Expedição Geoparque Corumbataí."""
from pathlib import Path
import subprocess
import sys
from PIL import Image, ImageDraw

BASE = Path(__file__).resolve().parent.parent
REGISTROS = BASE.parent / "Registros da Eletiva Geoparque - 2026"
ASSETS = BASE / "assets"

MAP_SRC = REGISTROS / "APP" / "mapa.jpg"
MAP_DST = ASSETS / "mapa" / "mapa.jpg"

FONTES = {
    "campo1": [
        REGISTROS / "Gabi Gama" / "Campo 1 - Assistência",
        REGISTROS / "Raphael, Daniel e Ritchie" / "Campo 1 - Assistência",
    ],
    "campo2": [REGISTROS / "Gabi Gama" / "Campo 2 - Cuesta do Índio"],
    "campo3": [REGISTROS / "Isabelly e Maria Clara" / "Campo 3 - Salto do Altarúgio"],
    "campo4": [REGISTROS / "Gabi Gama" / "Campo 4 - Trilha do Vagalume"],
    "campo5": [REGISTROS / "Yasmin" / "Campo 5 - Morro do Cuscuzeiro"],
}

EXT = {".jpg", ".jpeg", ".png", ".heic", ".heif"}


def run(cmd):
    subprocess.run(cmd, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def preparar_mapa():
    MAP_DST.parent.mkdir(parents=True, exist_ok=True)
    run(["convert", str(MAP_SRC), "-strip", "-quality", "90", str(MAP_DST)])
    print(f"mapa: {MAP_DST.name}")


def preparar_fotos():
    for campo, pastas in FONTES.items():
        destino = ASSETS / "fotos" / campo
        destino.mkdir(parents=True, exist_ok=True)
        for antigo in destino.glob(f"{campo}-*.jpg"):
            antigo.unlink()
        arquivos = []
        for pasta in pastas:
            arquivos.extend(sorted(p for p in pasta.iterdir() if p.suffix.lower() in EXT))
        for i, src in enumerate(arquivos, 1):
            dst = destino / f"{campo}-{i:02d}.jpg"
            run(["convert", str(src), "-auto-orient", "-resize", "1600x1600>",
                 "-strip", "-quality", "82", str(dst)])
        print(f"{campo}: {len(arquivos)} fotos convertidas")


# ---------------------------------------------------------------------------
# Sprite 24x24, 3 quadros x 4 direções (baixo, esquerda, direita, cima)
# ---------------------------------------------------------------------------
T = (0, 0, 0, 0)
OUT = (42, 28, 24, 255)
HAIR = (90, 58, 34, 255)
HAIR2 = (122, 82, 48, 255)
BEARD = (168, 146, 118, 255)
SKIN = (224, 168, 120, 255)
SKIN2 = (196, 132, 92, 255)
HAT = (181, 139, 74, 255)
HAT2 = (122, 90, 46, 255)
SHIRT = (217, 195, 154, 255)
SHIRT2 = (184, 160, 120, 255)
BELT = (90, 58, 34, 255)
PANTS = (107, 74, 46, 255)
BOOT = (58, 42, 32, 255)
EYE = (36, 24, 20, 255)
WHITE = (245, 240, 225, 255)


def rect(d, x0, y0, x1, y1, c):
    if x1 >= x0 and y1 >= y0:
        d.rectangle([x0, y0, x1, y1], fill=c)


def desenhar_personagem(d, direcao, quadro):
    # pernas / botas
    passo = 0
    if quadro == 1:
        passo = -1
    elif quadro == 2:
        passo = 1

    if direcao in ("baixo", "cima"):
        rect(d, 8, 18, 10, 21, PANTS)
        rect(d, 13, 18, 15, 21, PANTS)
        if quadro == 1:
            rect(d, 7, 22, 10, 23, BOOT)
            rect(d, 13, 21, 16, 22, BOOT)
        elif quadro == 2:
            rect(d, 8, 21, 11, 22, BOOT)
            rect(d, 13, 22, 16, 23, BOOT)
        else:
            rect(d, 7, 22, 10, 23, BOOT)
            rect(d, 13, 22, 16, 23, BOOT)
    else:
        # perfil: uma perna à frente, outra atrás
        rect(d, 9 + passo, 18, 12 + passo, 21, PANTS)
        rect(d, 12 - passo, 18, 14 - passo, 21, PANTS)
        rect(d, 8 + passo, 22, 12 + passo, 23, BOOT)
        rect(d, 12 - passo, 22, 16 - passo, 23, BOOT)

    # tronco
    rect(d, 7, 12, 16, 17, SHIRT)
    rect(d, 7, 17, 16, 17, BELT)
    # braços
    if direcao == "baixo":
        rect(d, 5, 13, 6, 16, SHIRT2)
        rect(d, 17, 13, 18, 16, SHIRT2)
        rect(d, 5, 16, 6, 16, SKIN)
        rect(d, 17, 16, 18, 16, SKIN)
    elif direcao == "cima":
        rect(d, 5, 13, 6, 16, SHIRT2)
        rect(d, 17, 13, 18, 16, SHIRT2)
    else:
        rect(d, 6, 13, 7, 16, SHIRT2)
        rect(d, 16, 13, 17, 16, SHIRT2)
        rect(d, 6, 16, 7, 16, SKIN)

    # cabeça
    rect(d, 7, 6, 16, 11, SKIN)
    # orelhas
    if direcao == "baixo":
        rect(d, 6, 8, 6, 9, SKIN2)
        rect(d, 17, 8, 17, 9, SKIN2)
    elif direcao == "esquerda":
        rect(d, 6, 8, 6, 9, SKIN2)
    elif direcao == "direita":
        rect(d, 17, 8, 17, 9, SKIN2)

    # cabelo comprido
    rect(d, 6, 6, 7, 12, HAIR)
    rect(d, 16, 6, 17, 12, HAIR)
    if direcao == "cima":
        rect(d, 7, 6, 16, 10, HAIR)
        rect(d, 6, 8, 6, 12, HAIR2)
        rect(d, 17, 8, 17, 12, HAIR2)
    else:
        rect(d, 7, 6, 16, 6, HAIR2)

    # barba
    if direcao == "baixo":
        rect(d, 8, 10, 15, 11, BEARD)
        rect(d, 8, 12, 15, 12, BEARD)
        rect(d, 9, 11, 14, 11, SKIN)
        # olhos
        rect(d, 9, 8, 9, 8, EYE)
        rect(d, 14, 8, 14, 8, EYE)
    elif direcao == "esquerda":
        rect(d, 7, 10, 11, 11, BEARD)
        rect(d, 8, 12, 11, 12, BEARD)
        rect(d, 8, 8, 8, 8, EYE)
        rect(d, 6, 9, 6, 10, BEARD)
    elif direcao == "direita":
        rect(d, 12, 10, 16, 11, BEARD)
        rect(d, 12, 12, 15, 12, BEARD)
        rect(d, 15, 8, 15, 8, EYE)
        rect(d, 17, 9, 17, 10, BEARD)
    else:
        rect(d, 7, 9, 16, 12, HAIR)

    # chapéu de explorador
    rect(d, 6, 4, 17, 5, HAT)
    rect(d, 8, 2, 15, 4, HAT)
    rect(d, 8, 4, 15, 4, HAT2)
    rect(d, 6, 5, 17, 5, HAT2)
    if direcao == "esquerda":
        rect(d, 5, 5, 7, 5, HAT)
    elif direcao == "direita":
        rect(d, 16, 5, 18, 5, HAT)

    # sobrancelhas / detalhe do chapéu
    if direcao == "baixo":
        rect(d, 9, 7, 10, 7, HAIR2)
        rect(d, 13, 7, 14, 7, HAIR2)


def gerar_sprite():
    frames = 3
    dirs = ["baixo", "esquerda", "direita", "cima"]
    sheet = Image.new("RGBA", (24 * frames, 24 * len(dirs)), T)
    for row, direcao in enumerate(dirs):
        for col in range(frames):
            frame = Image.new("RGBA", (24, 24), T)
            d = ImageDraw.Draw(frame)
            desenhar_personagem(d, direcao, col)
            # contorno escuro para destacar do mapa
            px = frame.load()
            orig = frame.copy()
            for y in range(24):
                for x in range(24):
                    if orig.getpixel((x, y))[3] != 0:
                        continue
                    vizinhos = [(x-1, y), (x+1, y), (x, y-1), (x, y+1)]
                    if any(0 <= nx < 24 and 0 <= ny < 24 and orig.getpixel((nx, ny))[3] != 0
                           for nx, ny in vizinhos):
                        px[x, y] = OUT
            sheet.paste(frame, (col * 24, row * 24))
    destino = ASSETS / "personagem" / "player.png"
    destino.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(destino)
    preview = sheet.resize((sheet.width * 6, sheet.height * 6), Image.Resampling.NEAREST)
    preview.save(ASSETS / "personagem" / "player_preview.png")
    print(f"sprite: {destino} ({sheet.width}x{sheet.height})")


if __name__ == "__main__":
    preparar_mapa()
    preparar_fotos()
    gerar_sprite()
