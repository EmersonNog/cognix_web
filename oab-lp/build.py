"""Monta a LP da OAB (rota /oab) juntando oab-lp/sections/*.html em ordem alfabética.

Uso (na raiz do repo): python oab-lp/build.py
Saída: public/oab/index.html. O Vite copia public/ para dist/, então a página
fica em /oab/ no site publicado. CSS, JS e imagens da LP ficam em public/oab/.
"""
import re
from pathlib import Path

HERE = Path(__file__).parent
OUT = HERE.parent / "public" / "oab"

parts = sorted((HERE / "sections").glob("*.html"))
body = "\n\n".join(p.read_text(encoding="utf-8").strip() for p in parts)

html = f"""<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Cognix · Questões da OAB para a 1ª fase de janeiro</title>
  <link rel="canonical" href="/oab/">
  <meta name="theme-color" content="#1B1D1F">
  <link rel="icon" href="assets/cognix/icon.png">
  <meta name="description" content="Mais de 2.600 questões reais da OAB, 17 matérias, trilha com checkpoints e professores por voz. Pré-lançamento do Cognix por R$ 47.">
  <script src="js/errs.js"></script>
  <link rel="stylesheet" href="css/styles.css">
  <link rel="stylesheet" href="assets/icons/icon.css">
</head>
<body>
{body}

<script src="js/main.js"></script>
<script src="js/scroll.js"></script>
</body>
</html>
"""

# Caminhos absolutos sob /oab/, para funcionar em /oab e em /oab/
html = re.sub(r'''(["'(])(assets|css|js)/''', r"\1/oab/\2/", html)

OUT.mkdir(parents=True, exist_ok=True)
(OUT / "index.html").write_text(html, encoding="utf-8")
print(f"public/oab/index.html gerado com {len(parts)} seções")
