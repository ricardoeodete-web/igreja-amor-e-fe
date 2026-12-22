# Publicar atualizações (GitHub Pages via branch gh-pages)

O site é publicado pela branch `gh-pages` (conteúdo de `dist/`), sem GitHub Actions.

Depois de qualquer alteração no código:

```powershell
npm run build
git add -A; git commit -m "descrever a mudanca"; git push origin main

$wt = "C:\Users\User\AppData\Local\Temp\opencode\ghpages-work"
git worktree add $wt gh-pages
Copy-Item dist\* $wt -Recurse -Force
Copy-Item dist\.nojekyll $wt -Force
git -C $wt add -A; git -C $wt commit -m "Publicar site compilado"
git -C $wt push origin gh-pages
git worktree remove --force $wt
```

Endereço atual: https://ricardoeodete-web.github.io/igreja-amor-e-fe/
Domínio: www.igrejaamorefe.com.br (registrar em Settings > Pages do repo;
se aparecer "already taken", verificar pela conta que detém o domínio).
