# Nox Browser — site de download (versão simples para GitHub + Render)

Esta versão é feita para publicar o site pelo navegador do GitHub sem enviar o instalador para dentro do repositório.

## 1. Envie os arquivos pequenos do site ao GitHub

Crie um repositório público no GitHub e envie estes arquivos para a raiz do repositório:

- `index.html`
- `styles.css`
- `app.js`
- `favicon.svg`
- `render.yaml`
- `.nojekyll`
- `README.md` (opcional)

**Não envie o instalador `.exe` para a lista normal de arquivos do repositório.**

## 2. Publique o instalador em Releases

No repositório do GitHub:

1. Abra **Releases**.
2. Clique em **Create a new release**.
3. Crie uma tag, por exemplo `v1.0.0`.
4. Anexe o arquivo `NoxBrowser-Setup.exe` na área de assets da release.
5. Publique a release.

O instalador fica como um asset da Release, separado dos arquivos do código-fonte.

## 3. Configure o botão de download

No `index.html`, localize o link que contém:

`https://github.com/SEU_USUARIO/SEU_REPOSITORIO/releases/latest/download/NoxBrowser-Setup.exe`

Troque `SEU_USUARIO` pelo seu nome de usuário do GitHub e `SEU_REPOSITORIO` pelo nome exato do repositório. Salve e faça commit.

Exemplo: para usuário `giani` e repositório `nox-browser-site`, o link será:

`https://github.com/giani/nox-browser-site/releases/latest/download/NoxBrowser-Setup.exe`

O nome do arquivo anexado à Release precisa ser exatamente `NoxBrowser-Setup.exe`.

## 4. Publique no Render

1. No Render, escolha **New → Static Site**.
2. Conecte o repositório GitHub.
3. Deixe o Build Command vazio.
4. Use `.` como Publish Directory.
5. Crie o site.

O Render publicará apenas a página. O instalador será entregue diretamente pela página de Releases do GitHub.

## Observação

O link `/releases/latest/download/...` aponta para o asset da release mais recente marcada como release normal. Atualizações futuras podem ser publicadas criando uma nova release com o mesmo nome de arquivo.
