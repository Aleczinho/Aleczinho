# Manutenção

Edite README.md e README.pt-BR.md juntos. Para atualizar a captura, use uma conta de demonstração e confira a imagem inteira antes de publicar.

## Verificação local

Na raiz, com Python 3, Node.js 22+ e GitHub CLI autenticado, execute

```sh
node scripts/activity.mjs
python scripts/check.py
git diff --check
```

O primeiro comando consulta o calendário de Aleczinho no GraphQL e substitui apenas os dois SVGs de atividade. Os totais dependem da visibilidade do token. Cada célula usa o nível fornecido pelo GitHub. Dias ativos têm pelo menos uma contribuição. A sequência é o maior número de dias consecutivos ativos no período mostrado. A linha branca percorre os dias ativos em ordem e desaparece em 4,8 segundos. A preferência de movimento reduzido preserva a versão estática.

## Actions

[Profile](../.github/workflows/profile.yml) valida XML, referências locais, atributos alt e sintaxe do gerador em PRs com leitura apenas. A atualização roda na main depois de um push, às 09h27 UTC diariamente ou manualmente em Actions. Apenas esse job tem escrita em contents. O token temporário é fornecido pelo GitHub. Não é preciso cadastrar um PAT.

A automação só grava diferenças nos dois gráficos com autoria do bot. Se a consulta falhar ou vier incompleta, o fluxo para e mantém a última versão. Confira o log antes de repetir. A revisão de destinos externos e a checagem visual nos dois temas são manuais.

Para atualizar a versão de checkout, confira o SHA no repositório actions/checkout e altere os dois jobs.