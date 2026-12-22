# North Prime Studios — Site Oficial

Site estático oficial da **North Prime Studios**, preparado para hospedagem gratuita no **GitHub Pages** com domínio personalizado (`northprimestudios.com`).

## Estrutura
- `index.html` — Página principal semântica (PT-BR / EN)
- `styles.css` — Tema dark/grafite responsivo com variáveis CSS e animações
- `script.js` — Barra de progresso animada estilo terminal, seletor PT-BR/EN, cópia de e-mail e animações de scroll
- `CNAME` — Domínio personalizado (`northprimestudios.com`)
- `.nojekyll` — Desativa o processamento Jekyll no GitHub Pages
- `assets/` — Artes atmosféricas e favicon vetorial

## Como publicar no GitHub Pages
1. Crie o repositório no GitHub (ex.: `northprimestudios/northprimestudios.github.io` ou `site`).
2. Conecte o remoto e envie a branch `main`:
   ```bash
   git remote add origin https://github.com/northprimestudios/<repositorio>.git
   git push -u origin main
   ```
3. Em **Settings → Pages**, selecione **Deploy from a branch** → `main` → `/ (root)` e confirme o Custom Domain `northprimestudios.com` com HTTPS ativado.
