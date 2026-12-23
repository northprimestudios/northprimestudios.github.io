# North Prime Studios — Site Oficial

Site estático oficial da **North Prime Studios** (Juramento, Norte de Minas Gerais), desenvolvido com direção de arte editorial/brutalista monocromática (`#070707`) e pronto para hospedagem gratuita no **GitHub Pages** com domínio personalizado (`northprimestudios.com`).

## Estrutura
- `index.html` — Estrutura HTML5 semântica, meta tags Open Graph / Twitter Card e seções do estúdio (Hero assimétrico, Showcase, Progresso, Sobre e Rodapé)
- `styles.css` — Layout editorial monocromático full black com grid arquitetônico de `1px`, tipografia `Archivo` / `DM Sans` / `IBM Plex Mono`, foco acessível por teclado e responsividade completa
- `script.js` — Showcase interativo de 6 clubes × 5 divisões (fotos com pré-carregamento e vídeos com estado suave de carregamento), autoplay de evolução, lightbox em tela cheia (`←`, `→`, `ESC`), alternância bilíngue `PT / EN` com `localStorage` e cópia rápida do e-mail de contato
- `CNAME` — Domínio personalizado (`northprimestudios.com`)
- `.nojekyll` — Desativa o processamento Jekyll no GitHub Pages
- `assets/` — Logo oficial, favicon, fotografia de montanhas do Hero e mídias reais in-game do *Futebol Brasileiro Tycoon* (`assets/tycoon/{clube}/{divisao}.{jpg|mp4}`)

## Como publicar no GitHub Pages
1. Crie o repositório no GitHub (ex.: `northprimestudios/northprimestudios.github.io` ou `site`).
2. Conecte o remoto e envie a branch `main`:
   ```bash
   git remote add origin https://github.com/northprimestudios/<repositorio>.git
   git push -u origin main
   ```
3. Em **Settings → Pages**, selecione **Deploy from a branch** → `main` → `/ (root)` e confirme o Custom Domain `northprimestudios.com` com **Enforce HTTPS** ativado.
