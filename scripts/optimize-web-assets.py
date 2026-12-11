#!/usr/bin/env python3
"""Gera as imagens WebP usadas pelo app Web a partir das artes originais.

As artes-mestre continuam em design-assets/ (PNG em alta resolução) e NÃO
entram no bundle. O app Web importa apenas os arquivos gerados em
src/assets/web/, dimensionados para o maior tamanho exibido x2 (telas retina).

Uso (requer Pillow com suporte a WebP):
    python3 scripts/optimize-web-assets.py

Rode novamente sempre que uma arte de design-assets/ usada pelo app mudar ou
quando uma nova arte passar a ser importada (acrescente-a às listas abaixo).
"""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "design-assets"
TARGET = ROOT / "src" / "assets" / "web"

# (arquivos, caixa máxima (largura, altura), qualidade WebP)
GROUPS: list[tuple[list[str], tuple[int, int], int]] = [
    # Fundos dos cabeçalhos (.visual-hero): ficam sob uma película branca de 82–98%,
    # então qualidade 75 é suficiente; largura máxima de 1600 px.
    (
        [
            "01_boas_vindas_noturnas.png",
            "02_jardim_do_aprendizado.png",
            "03_caminho_da_jornada.png",
            "04_biblioteca_do_conhecimento.png",
            "05_horizonte_dos_propositos.png",
            "06_santuario_da_constancia.png",
            "07_portal_da_jornada.png",
        ],
        (1600, 10_000),
        75,
    ),
    # Lumi: exibida no máximo com 220 px (.lumi-hero-art) -> 440 px.
    (
        [
            "lumi_01_boas_vindas.png", "lumi_03_curiosa.png", "lumi_04_pensativa.png",
            "lumi_05_animada.png", "lumi_07_orando.png", "lumi_08_surpresa.png",
            "lumi_09_explicando.png", "lumi_10_ouvindo.png", "lumi_11_triste.png",
            "lumi_12_determinada.png", "lumi_13_com_uma_ideia.png", "lumi_14_tecnologica.png",
            "lumi_15_conquista.png", "lumi_16_acolhedora.png", "lumi_17_aventureira.png",
            "lumi_18_sonolenta.png", "lumi_19_orgulhosa.png",
        ],
        (440, 440),
        80,
    ),
    # Ícones de navegação: 27 px (.nav-artwork) -> 64 px.
    (
        [
            "01_Inicio.png", "02_Trilhas.png", "03_Biblia.png", "04_Grego_Biblico.png",
            "05_Dicionario.png", "06_Estudos.png", "07_Formacao_Pastoral.png",
            "09_Revisao.png", "10_Metas.png", "11_Conquistas.png", "12_Progresso.png",
            "13_Plano_de_Estudos.png", "14_Favoritos.png", "15_Perfil.png",
            "16_Configuracoes.png", "20_Ajuda.png",
        ],
        (64, 64),
        85,
    ),
    # Medalhas de conquistas: até 76 px (.achievement-medal-art) -> 160 px.
    (
        [
            "02_10_licoes.png", "03_7_dias_seguidos.png", "04_30_dias_seguidos.png",
            "05_50_dias_seguidos.png", "06_25_licoes.png", "07_1_livro.png",
            "08_5_livros.png", "09_formacao_pastoral.png", "10_rota_grego.png",
            "11_50_acertos_seguidos.png", "12_100_acertos_seguidos.png",
            "14_10_capitulos.png", "15_licao_servico.png", "16_licao_missoes.png",
            "17_licao_oracao.png", "18_20_perguntas_tutor.png",
            "19_50_perguntas_tutor.png", "20_50_licoes.png", "21_200_licoes.png",
            "22_100_dias_seguidos.png", "23_500_licoes.png", "24_todos_nt.png",
            "25_todos_at.png", "26_toda_biblia.png", "27_todas_rotas.png",
            "28_nivel_maximo.png", "29_100_porcento_rota.png",
            "30_100_porcento_app.png",
        ],
        (160, 160),
        82,
    ),
    # Logotipo do topo: 38 px de altura (.brand-artwork) -> 96 px.
    (["02_logotipo_horizontal.png"], (1000, 96), 90),
]


def convert(name: str, box: tuple[int, int], quality: int) -> tuple[int, int]:
    source = SOURCE / name
    target = TARGET / (Path(name).stem + ".webp")
    with Image.open(source) as image:
        image.load()
        has_alpha = image.mode in ("RGBA", "LA") or (image.mode == "P" and "transparency" in image.info)
        image = image.convert("RGBA" if has_alpha else "RGB")
        image.thumbnail(box, Image.Resampling.LANCZOS)  # nunca amplia
        image.save(target, "WEBP", quality=quality, method=6)
    return source.stat().st_size, target.stat().st_size


def main() -> int:
    TARGET.mkdir(parents=True, exist_ok=True)
    before = after = 0
    for names, box, quality in GROUPS:
        for name in names:
            original, optimized = convert(name, box, quality)
            before += original
            after += optimized
    print(f"WebP gerados em {TARGET.relative_to(ROOT)}: {before / 1e6:.1f} MB -> {after / 1e6:.2f} MB")
    return 0


if __name__ == "__main__":
    sys.exit(main())
