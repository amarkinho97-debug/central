# Especificação · [Nome da mudança]

## Objetivo

Descreva o problema, quem é afetado e o resultado mensurável esperado.

## Escopo e Arquivos Afetados

Liste os fluxos incluídos, os limites do escopo e os contratos de API, dados ou interface envolvidos. Indique dependências, impactos em dados existentes e estratégia de reversão quando aplicável.

| Arquivo ou caminho | Alteração prevista |
| --- | --- |
| `caminho/do/arquivo` | [Responsabilidade e impacto] |

## Premissas/Secrets e Cotas Gratuitas

Identifique o runtime, a versão e o plano de cada serviço relevante. Registre o link oficial, a data de consulta, a unidade e o período de cada cota. Estime o uso previsto e descreva o comportamento ao esgotar a cota.

| Secret ou binding | Ambiente | Finalidade |
| --- | --- | --- |
| `NOME_DO_SECRET` | [Local, preview, produção ou CI] | [Como é usado] |

Preencha apenas os nomes. Indique onde configurar as credenciais e quais permissões mínimas são necessárias.

## Checklist de Revisão Cega (Goldfish)

- [ ] O revisor recebeu a spec e as referências em uma sessão independente.
- [ ] O comportamento esperado, as exclusões e os critérios de aceite são verificáveis.
- [ ] Contratos, compatibilidade do runtime e impactos em dados existentes estão claros.
- [ ] A proposta cobre o uso em telas estreitas e as falhas relevantes de rede, autenticação ou quota.
- [ ] Cotas, permissões e acesso a secrets têm premissas explícitas.
- [ ] Achados bloqueantes foram resolvidos antes da implementação.

## Smoke Test

Informe o ambiente e os dados de teste. Para cada cenário relevante, anote o comando ou sequência de passos, o resultado esperado e a evidência obtida.

| Cenário | Comando ou passos | Resultado esperado | Evidência |
| --- | --- | --- | --- |
| Fluxo principal | [Passos reproduzíveis] | [Critério de aceite] | [Preencher após executar] |
| Falha relevante ou regressão | [Passos reproduzíveis] | [Comportamento esperado] | [Preencher após executar] |
