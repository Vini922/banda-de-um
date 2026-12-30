<img src="logo.svg" alt="" width="96">

# Banda de Um

App web para gravar vídeos de música em várias janelas simultâneas: grave o violão em uma, cante em outra ouvindo a primeira e exporte tudo em um só vídeo.

## Como usar

1. Abra o app por um endereço `https` (a câmera e o microfone não funcionam sem isso).
2. Em **Ajustes**, toque em **Calibrar** com o fone encostado no microfone.
3. Toque em uma janela para gravar. Repita nas outras.
4. Em **Exportar**, gere o vídeo final.

## Afinação

- **Afinador ao vivo:** aparece na tela de gravação, com nota e desvio em cents.
- **Correção:** toque em uma janela gravada e ligue **Corrigir afinação**. Escolha tom, escala, intensidade e estilo. Serve para voz ou instrumento que toca uma nota por vez, não para acordes. O áudio original fica guardado.

## Editar e finalizar

A aba **Editar** reúne volume das janelas, regravar, reverb, delay e afinação. Na exportação, **Volume final no padrão das redes** leva o som a cerca de -14 LUFS.

## Som de cada janela

Nivelamento automático, graves, médios, agudos, compressor, corte de ruído nas pausas, reverb e eco, com ajustes prontos por instrumento. **Exportar só o áudio** gera um WAV estéreo.

## Música guia

Um playback que toca no fone e não ocupa janela. Só entra no arquivo exportado se você marcar.

## Filtros e marca d'água

Filtros e brilho por janela, em **Imagem**. Texto e logo sobre o vídeo, em **Layout**.

## Gravar com outra pessoa

Envie a cópia `.banda`. A pessoa abre, grava a parte dela e devolve uma cópia nova.

## Salvamento durante a gravação

A cada 2 segundos o app guarda o que já foi gravado. Se a página cair, ele oferece recuperar ao reabrir.

## Câmera

Frontal ou traseira, escolha de lente, 720p ou 1080p e 24, 30 ou 60 quadros por segundo. Zoom e lanterna aparecem quando o navegador os oferece.

## Exportar para redes sociais

Reels, Stories, feed do Instagram, TikTok, YouTube Shorts, YouTube e WhatsApp Status. O app ajusta o formato e avisa se o trecho passa do limite. O envio é pela folha de compartilhamento do aparelho.

## Observações

Use fone com fio. As gravações ficam só no aparelho, no armazenamento do navegador, e são salvas sozinhas.

## Passo a passo

Uma música nova começa pelo primeiro vídeo, importado (do Audigo ou da câmera) ou gravado no app, e pelo formato. Cada janela segue: o que gravar, som, câmera, gravar e conferir. Para usar sem isso, desmarque **Gravar com o passo a passo** em **Ajustes**.

## Projetos

Cada música é um projeto. Em **Projetos** dá para abrir, renomear, apagar e continuar outro dia. **Preparar cópia** gera um arquivo `.banda` com todas as partes, para guardar fora do aparelho e reabrir em **Abrir cópia**.

## Google Drive

Pronto no código e desligado até ter um ID de cliente OAuth. Crie no Google Cloud um cliente do tipo Aplicativo da Web com a origem `https://vini922.github.io`, ative a Google Drive API e cole o ID em `DRIVE_CLIENT_ID`, no `drive.js`. O ID é público; a chave secreta nunca deve entrar aqui.

## Código

- `index.html`: página inicial, com as músicas salvas
- `app.html`: estúdio
- `drive.js`: Google Drive
- `logo.svg` e os PNG: marca e ícones

Sem dependências nem etapa de build.
