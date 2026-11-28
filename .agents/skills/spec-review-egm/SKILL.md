---
name: spec-review-egm
description: Especifique e revise mudanças médias ou grandes antes de codificar. Use o ciclo Elephant-Goldfish para definir contratos, dependências, critérios de aceite e riscos de regressão em projetos mobile-first e serverless.
---

# Revisão de especificação com Elephant-Goldfish

Use o [modelo de especificação](../../../docs/specs/TEMPLATE_SPEC.md) para registrar a proposta. Consulte a [referência oficial do EGM](UPSTREAM_EGM_REVIEW.md) para aprofundar as etapas de revisão.

## Elephant · Especificar

1. Leia os requisitos, o código atual e as instruções do projeto. Reúna o contexto com links e caminhos verificáveis.
2. Preencha a especificação com objetivo, escopo, arquivos afetados, contratos, premissas, cotas e critérios de aceite. Descreva cenários de falha e o smoke test. Registre nomes de secrets sem incluir valores.
3. Entregue uma versão autossuficiente da spec e as referências que o revisor precisa consultar.

## Goldfish · Revisar antes de codificar

1. Entregue a spec e suas referências a um revisor independente em uma sessão nova. Preserve a revisão cega omitindo a conversa anterior e as justificativas privadas do autor.
2. Peça que o revisor descreva o comportamento esperado com suas próprias palavras e aponte ambiguidades, hipóteses sem evidência, riscos e critérios de aceite sem teste. Cada achado deve citar a seção afetada e indicar seu impacto.
3. Incorpore os achados à spec e envie as mudanças relevantes para nova revisão. Registre a resolução dos pontos bloqueantes e comece a implementação quando a revisão estiver concluída.
4. Rode o smoke test da spec depois da implementação e registre os resultados.
