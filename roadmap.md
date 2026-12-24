# Livre — roadmap

App para vencer vícios: contador de dias livre, SOS com técnicas, afirmações (com versículos), mapa dos sonhos, diário e Coach com a IA da Apple no iPhone. App web (`index.html`) dentro de um app iOS nativo (WKWebView), com widget e lembretes. Sem conta, sem servidor e sem chave.

Na loja: **Livre: Vença Vícios**. Bundle `com.cristhiandev.livre` (widget `.widget`), Team `365BNNQVN9`, App Group `group.com.cristhiandev.livre`.

## Feito na entrada no monorepo (25/12/2026)

- ✅ Clonado de `joelfeelix/livre` para `apps/mobile-gold-livre`. O nome "Livre" foi mantido (curto e diz o que o app entrega)
- ✅ Conta do Cristhian: Team `365BNNQVN9`, bundles e App Group `com.cristhiandev` (`ios/project.yml`, entitlements e Swift)
- ✅ Português como padrão; inglês e espanhol em Progresso › Preferências (`i18n.js`: todas as telas, afirmações, versículos, técnicas, avisos e confirmações; moeda e datas no formato do idioma). O Coach responde no idioma escolhido, e o widget também segue o idioma
- ✅ Aparência: Sistema, Claro ou Escuro (padrão Escuro, o visual original). A barra de status do iPhone acompanha
- ✅ Preferências com links para Política de Privacidade, Termos de Uso e Suporte
- ✅ Textos de permissão (câmera e fotos) em PT/EN/ES
- ✅ Ícone: o app já tinha ícone próprio (pomba)
- ✅ Páginas públicas: https://web-cm-dev.vercel.app/livre/privacy, `/livre/terms` e `/livre/support`
- ✅ `ios/scripts/bump-build.sh` e pasta `submit/` para o TestFlight
- ✅ Conferido: build do iOS sem erros; app abrindo no simulador em português; telas em inglês e espanhol, claro e escuro (Início, SOS, Técnicas, Afirmações, Sonhos, Diário, Progresso)

Limite conhecido: os contatos de crise (CVV 188, CAPS AD, SAMU 192) são do Brasil. Em inglês e espanhol o texto diz isso e orienta a procurar o número de emergência local.

## Checklist da App Store e de segurança

- ✅ Política de Privacidade com URL pública: https://web-cm-dev.vercel.app/livre/privacy (`policy.md`, PT/EN/ES)
- ✅ Termos de Uso: https://web-cm-dev.vercel.app/livre/terms (`TERMS.md`, PT/EN/ES)
- ✅ Permissões com texto claro (PT/EN/ES): câmera e fotos (Mapa dos Sonhos), notificações pedidas só ao ligar os lembretes
- ✅ Metadata condiz com o app: o Coach precisa de Apple Intelligence; o resto funciona em qualquer iPhone
- ✅ iPad: roda como app de iPhone (layout de uma coluna, até 560 px); Mac pelo Mac Catalyst
- ✅ ATT: não se aplica (sem rastreamento, anúncios ou SDK de terceiros)
- ✅ App Privacy details: "Data Not Collected"; `PrivacyInfo.xcprivacy` no app e no widget (UserDefaults CA92.1 e 1C8F.1)
- ✅ Exclusão de conta (5.1.1(v)): não há conta. Progresso › "Apagar todos os dados" apaga tudo, inclusive `Documentos/livre.json` e as fotos
- ✅ Reautenticação: não se aplica (sem conta)
- ✅ Retenção e deleção por tipo de dado: na política
- ✅ Nenhuma chave sensível no código; IA da Apple sem chave
- ✅ `.env` no `.gitignore`, com `.env.example` (vazio de propósito)
- ✅ Dados sensíveis: só no aparelho (WebView + cópia em Documentos, com a proteção de dados do iOS); o widget recebe só o mínimo
- ✅ Sessão / refresh token ☁️: não se aplica (sem backend)
- ✅ Rate limiting ☁️: não se aplica (sem backend)
- ✅ Sanitização de input: `esc()` em todo texto do usuário; backup com JSON validado e teto de 80 MB
- ✅ Proteção de tela: não se aplica (sem dados financeiros)
- ✅ Certificate pinning ☁️: não se aplica (sem rede)
- ✅ Segredos e responsáveis documentados em `SECURITY.md`
- ✅ Regra do `.env`: nunca ler o arquivo inteiro, só `grep` da chave exata

## Falta para publicar

- ⏳ Registrar o App Group novo na conta (o Xcode faz sozinho com a conta Apple logada no Xcode) e gerar o build do iPhone
- ⏳ Criar o app no App Store Connect com o primeiro `eas submit` (interativo, login Apple) e anotar o `ascAppId` em `submit/eas.json`
- ⏳ Capturas de tela, descrição e palavras-chave (PT/EN/ES)

## Ideias para depois

- Contatos de crise por país (EUA 988, Espanha 024…)
- Sincronizar entre aparelhos pelo iCloud
