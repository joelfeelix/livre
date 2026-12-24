# Livre — segurança, segredos e responsáveis

## Segredos

O app não tem nenhum segredo: nenhuma chave de API, nenhum servidor, nenhuma conta.

- **IA (Coach Livre)**: Foundation Models da Apple, roda no iPhone. Não há chave. Nada da conversa sai do aparelho.
- **Assinatura**: Team `365BNNQVN9` (conta Apple do Cristhian), em `ios/project.yml`.
- **App Store Connect / EAS**: login interativo do Cristhian (`submit/`, conta Expo `cristhianghost`). Nenhum token no repositório.

## Regra do `.env`

O projeto não precisa de `.env`. Se um dia precisar: o arquivo fica no `.gitignore` (já está), o `.env.example` lista só os nomes, e **nunca** se lê o arquivo inteiro (nada de `cat`, `sed` ou `print`, nem mascarando). Só `grep` da chave exata.

## Dados do usuário

- Tudo fica no aparelho: `localStorage` e IndexedDB do WebView (fotos), com cópia em `Documentos/livre.json` e `Documentos/photos/` (proteção de dados padrão do iOS).
- O widget lê só nome, emoji, data de início e as afirmações dos próximos dias, pelo App Group `group.com.cristhiandev.livre`.
- Progresso › **Apagar todos os dados** apaga vícios, registros, diário, sonhos, pessoas e fotos (inclusive as cópias em Documentos).
- Todo texto do usuário passa por `esc()` antes de ir para a tela. Backup importado: JSON validado e teto de 80 MB.

## Responsáveis

- Dono do app e da conta Apple: Cristhian Macedo.
- Código original: Joel Felix (`github.com/joelfeelix/livre`), adaptado para a conta do Cristhian.
