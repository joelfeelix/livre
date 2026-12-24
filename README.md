# Livre

App para acompanhar quanto tempo você está livre de um vício, com técnicas para contornar a vontade.

- Contador ao vivo e conquistas
- Mapa dos Sonhos: sonhos com fotos, motivos, passos e quanto a economia já cobre de cada um
- "Por quem eu venço": fotos das pessoas que te motivam
- Afirmações diárias para todas as áreas da vida (propósito, prosperidade, trabalho, relacionamentos, família, saúde, confiança e liberdade), com favoritas, as suas próprias, leitura em voz alta e lembretes
- Coach com IA da Apple, rodando no iPhone: ajuda na hora da vontade, analisa gatilhos, monta planos e dá uma palavra de fé
- Versículos bíblicos e uma Palavra de força com oração no SOS
- Mini diário com uma pergunta por dia
- Registro de fissuras, recaídas e diário
- Botão SOS com respiração guiada, timer de 15 minutos, 5-4-3-2-1 e outras técnicas
- Dados salvos só no aparelho

Abra no celular e use "Adicionar à Tela de Início" para instalar.

## App iOS (TestFlight)

O projeto do Xcode está na pasta [`ios/`](ios/). Inclui widget para a tela de início e lembretes por notificação. Veja o passo a passo em [ios/TESTFLIGHT.md](ios/TESTFLIGHT.md).

## App de Mac

O mesmo projeto gera a versão de Mac (Mac Catalyst), com widget e coach de IA:

```
cd ios && xcodebuild -project Livre.xcodeproj -scheme Livre -configuration Release \
  -destination 'generic/platform=macOS,variant=Mac Catalyst' -derivedDataPath build build
```

Conta: Team `365BNNQVN9` (Cristhian), bundles `com.cristhiandev.livre` e `com.cristhiandev.livre.widget`,
App Group `group.com.cristhiandev.livre` (no Mac, `365BNNQVN9.com.cristhiandev.livre`). Tudo em `ios/project.yml`.

## Idiomas e aparência

Português é o padrão; inglês e espanhol em **Progresso › Preferências** (o `i18n.js` traduz a tela na hora,
sem mudar os dados). Aparência: Sistema, Claro ou Escuro (padrão: Escuro, o visual original).

## TestFlight

`ios/scripts/bump-build.sh` e a pasta `submit/` (EAS). Ver `roadmap.md`.
