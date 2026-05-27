# PRD — Dashboard Pedagógico: Acompanhamento do Plano de Estudos

**Versão:** 1.0  
**Data:** 26/05/2026  
**Status:** Em elaboração  
**Autor:** Product Management  

---

> **Escopo desta versão — Dados Mockados**
>
> Todos os dados exibidos neste sistema são **estáticos e mockados diretamente no frontend**.  
> Não haverá conexão com banco de dados, backend ou APIs reais nesta versão.  
> Os dados ficam em arquivos de mock (`.ts` ou `.json`) dentro do próprio projeto frontend.  
> As seções de Modelagem (7) e APIs REST (8) descrevem a arquitetura **futura** do sistema real — servem como referência para uma eventual evolução, mas **não serão implementadas nesta versão**.

---

## Sumário

1. [Visão do Produto](#1-visão-do-produto)
2. [Personas](#2-personas)
3. [Funcionalidades da Dashboard](#3-funcionalidades-da-dashboard)
4. [Regras de Negócio](#4-regras-de-negócio)
5. [Requisitos Funcionais](#5-requisitos-funcionais)
6. [Requisitos Não Funcionais](#6-requisitos-não-funcionais)
7. [Modelagem Inicial](#7-modelagem-inicial)
8. [APIs REST Sugeridas](#8-apis-rest-sugeridas)
9. [UX/UI](#9-uxui)
10. [Roadmap](#10-roadmap)

---

## 1. Visão do Produto

### 1.1 Problema

Professores e coordenadores pedagógicos carecem de visibilidade centralizada sobre o avanço dos alunos nos planos de estudo. As informações estão dispersas em planilhas, diários físicos e sistemas isolados, tornando difícil identificar alunos em risco, correlacionar progresso com desempenho acadêmico e tomar decisões pedagógicas baseadas em dados a tempo de fazer diferença.

Consequências diretas desse problema:

- Intervenção pedagógica tardia — o professor só percebe o problema quando o aluno já reprovou ou está próximo disso.
- Falta de correlação entre execução do plano de estudos e notas finais.
- Sobrecarga do professor para compilar manualmente informações de múltiplas fontes.
- Coordenação sem dados para priorizar onde alocar recursos de reforço.

### 1.2 Objetivos

- Oferecer uma dashboard unificada e em tempo real do progresso dos alunos no plano de estudos.
- Correlacionar automaticamente o cumprimento do plano de estudos com o desempenho acadêmico (notas e médias).
- Identificar proativamente alunos que precisam de atenção antes que o problema se agrave.
- Gerar insights pedagógicos automáticos para orientar decisões de professores e coordenadores.
- Reduzir o tempo gasto por professores compilando dados manualmente.

### 1.3 Benefícios

| Beneficiário | Benefício |
|---|---|
| Professor | Visão instantânea da turma, sem precisar cruzar planilhas. |
| Coordenador | Dados consolidados para gestão pedagógica baseada em evidências. |
| Diretor | Indicadores de eficácia dos planos de estudo por turma e período. |
| Aluno | Intervenção mais rápida e assertiva quando apresentar dificuldades. |
| Escola | Melhoria nos índices de aprovação e retenção de alunos. |

### 1.4 Métricas de Sucesso

| Métrica | Meta |
|---|---|
| Redução do tempo gasto pelo professor em análise de dados | ≥ 60% |
| Percentual de alunos em risco identificados antes da avaliação final | ≥ 80% |
| Taxa de adoção da dashboard pelos professores | ≥ 85% em 90 dias |
| NPS dos professores com a ferramenta | ≥ 50 |
| Correlação comprovada entre uso da ferramenta e melhoria nas médias | ≥ 15% em 1 ano |

---

## 2. Personas

### 2.1 Professor

**Nome fictício:** Carla, 38 anos  
**Cargo:** Professora de Matemática — Ensino Médio  
**Contexto:** Leciona para 4 turmas com média de 35 alunos cada. Usa o plano de estudos semestral como guia pedagógico. Precisa saber semanalmente quem está atrasado e ajustar o ritmo das aulas.

**Objetivos:**
- Ver rapidamente quais alunos não cumpriram as atividades da semana.
- Identificar alunos com progresso baixo antes da prova.
- Entender se o plano de estudos está sendo efetivo para a turma.

**Frustrações:**
- Precisa abrir múltiplos sistemas para reunir as informações.
- Não consegue tempo para analisar dados individualmente por aluno.
- Recebe alertas de reprovação tarde demais para intervir.

**Critério de sucesso:** Consegue em menos de 2 minutos identificar quais alunos precisam de atenção e qual etapa do plano está atrasada.

---

### 2.2 Coordenador Pedagógico

**Nome fictício:** Roberto, 45 anos  
**Cargo:** Coordenador Pedagógico — Ensino Médio  
**Contexto:** Supervisiona 12 professores e 20 turmas. Precisa de dados agregados para reuniões semanais com professores e mensais com a direção.

**Objetivos:**
- Comparar o desempenho entre turmas e disciplinas.
- Identificar padrões: turmas onde o plano de estudos não está sendo seguido.
- Fundamentar decisões de alocação de aulas de reforço com dados.

**Frustrações:**
- Depende dos professores para compilar relatórios manualmente.
- Não consegue visão consolidada entre disciplinas.
- Dificuldade em rastrear o impacto das intervenções pedagógicas.

**Critério de sucesso:** Tem acesso a um painel consolidado por turma, disciplina e período sem precisar solicitar relatórios aos professores.

---

### 2.3 Diretor Escolar

**Nome fictício:** Ana Paula, 52 anos  
**Cargo:** Diretora Escolar  
**Contexto:** Responsável pelos resultados da escola perante mantenedora e reguladores. Precisa de visão estratégica, não operacional.

**Objetivos:**
- Monitorar a eficácia dos planos de estudo no resultado final dos alunos.
- Identificar turmas ou disciplinas com desempenho consistentemente abaixo.
- Apresentar dados de evolução em reuniões com a mantenedora.

**Frustrações:**
- Dados chegam a ela já atrasados e em formatos inconsistentes.
- Não consegue correlacionar investimento em planos pedagógicos com resultados.

**Critério de sucesso:** Tem acesso a relatórios executivos e séries históricas de desempenho por turma, disciplina e período sem intervenção manual.

---

## 3. Funcionalidades da Dashboard

### 3.1 Filtros Globais

**Objetivo:** Permitir que o usuário segmente os dados exibidos em toda a dashboard de forma dinâmica e persistente durante a sessão.

**Comportamento esperado:**
- Os filtros ficam fixos no topo da tela e afetam todos os componentes da dashboard simultaneamente.
- Ao alterar qualquer filtro, todos os cards, gráficos e tabelas são atualizados automaticamente sem reload de página.
- Os filtros selecionados são exibidos visivelmente para o usuário (chips ou badges de seleção ativa).
- O estado dos filtros é preservado na URL (query string) para permitir compartilhamento de visualizações.

**Filtros disponíveis:**

| Filtro | Tipo | Obrigatório | Descrição |
|---|---|---|---|
| Turma | Select (multi) | Sim | Lista de turmas às quais o professor tem acesso |
| Disciplina | Select (multi) | Sim | Filtrada pelas turmas selecionadas |
| Período | Date range | Sim | Início e fim do período letivo analisado |
| Plano de Estudo | Select | Sim | Plano de estudos ativo para a turma/disciplina |

**Regras de negócio:**
- Um professor só vê turmas e disciplinas às quais está vinculado.
- Um coordenador vê todas as turmas de sua escola.
- O filtro de disciplina é dependente da turma selecionada.
- Ao menos uma turma e uma disciplina devem estar selecionadas para que a dashboard carregue dados.
- O plano de estudos disponível muda conforme o período selecionado.

---

### 3.2 Cards de KPI (Indicadores-Chave)

**Objetivo:** Apresentar os indicadores mais críticos em destaque visual no topo da dashboard para leitura imediata.

**Comportamento esperado:**
- 5 cards dispostos em linha horizontal.
- Cada card exibe o valor principal, um indicador de variação (positivo/negativo em relação ao período anterior) e um ícone representativo.
- Cards com valores críticos (ex.: alunos com atraso) são destacados com cor de alerta (vermelho/laranja).

**Cards e dados exibidos:**

| Card | Dado Principal | Dado Secundário | Cor de Alerta |
|---|---|---|---|
| Progresso médio dos alunos | Percentual médio de conclusão do plano | Variação vs. período anterior | Vermelho se < 60% |
| Atividades realizadas | Percentual de atividades concluídas da meta total | Total de atividades previstas | Laranja se < 70% |
| Média da turma | Média aritmética das notas do período | Variação vs. período anterior | Vermelho se < 6.0 |
| Média do plano de estudo | Média das notas dos alunos que seguiram o plano | Comparação com média da turma | Indicativo se abaixo da média da turma |
| Alunos com atraso | Número absoluto de alunos em situação de atraso | Percentual sobre o total da turma | Sempre vermelho se > 0 |

**Regras de negócio:**
- Progresso médio = média aritmética do percentual de conclusão individual de cada aluno.
- Atividades realizadas = (total de atividades concluídas / total de atividades previstas no plano) × 100.
- Média da turma = média das notas de todas as avaliações do período selecionado.
- Aluno com atraso = aluno que possui atividades com prazo vencido e status "não iniciada" ou "em andamento".

---

### 3.3 Progresso do Plano de Estudos por Etapa

**Objetivo:** Mostrar o avanço da turma em cada etapa do plano de estudos, identificando quais etapas estão dentro ou fora do cronograma.

**Comportamento esperado:**
- Tabela ou lista com barra de progresso horizontal para cada etapa.
- Cada linha exibe: nome da etapa, percentual de conclusão, número de atividades concluídas vs. total, e status (no prazo / atrasado / concluído).
- Etapas atrasadas são destacadas visualmente (ícone de alerta, cor vermelha na barra).
- Clicar em uma etapa abre um painel lateral (drawer) com detalhes: lista de atividades, status individual e alunos que não concluíram.

**Dados exibidos por linha:**

| Campo | Descrição |
|---|---|
| Nome da etapa | Ex.: "1ª Etapa — Funções do 1º Grau" |
| Barra de progresso | Percentual de conclusão médio da turma |
| Percentual numérico | Ex.: "73%" |
| Atividades | Ex.: "18/25 concluídas" |
| Status | No prazo / Atrasado / Concluído |

**Regras de negócio:**
- O progresso de cada etapa é calculado como: (atividades concluídas pelos alunos / total de atividades previstas para a etapa × número de alunos) × 100.
- O status "Atrasado" é atribuído quando a data prevista de conclusão da etapa já passou e o progresso é inferior a 100%.
- O status "No prazo" é atribuído quando a data prevista ainda não chegou, independentemente do percentual.

---

### 3.4 Gráfico de Progresso x Média das Notas (Correlação)

**Objetivo:** Visualizar a correlação entre o nível de progresso no plano de estudos e o desempenho acadêmico dos alunos, comprovando (ou refutando) a eficácia do plano.

**Comportamento esperado:**
- Gráfico de dispersão (scatter plot) ou radar chart com dois eixos: eixo X representando o progresso no plano (0-100%) e eixo Y representando a média das notas (0-10).
- Cada ponto representa um aluno.
- Um coeficiente de correlação (Pearson) é exibido abaixo do gráfico (ex.: 0.68), indicando a força da correlação positiva.
- Hover sobre um ponto exibe: nome do aluno, progresso e média.
- Uma linha de tendência (regressão linear) é traçada automaticamente.

**Dados exibidos:**

| Elemento | Descrição |
|---|---|
| Pontos do gráfico | Um por aluno (progresso × média) |
| Linha de tendência | Regressão linear calculada sobre os dados |
| Coeficiente de correlação | Pearson r, exibido com interpretação textual |
| Legenda de interpretação | Ex.: "Correlação forte positiva" |

**Regras de negócio:**
- O coeficiente de Pearson é calculado no backend e enviado junto à resposta da API.
- Interpretação do coeficiente:
  - r ≥ 0.7 → "Correlação forte positiva"
  - 0.4 ≤ r < 0.7 → "Correlação moderada positiva"
  - r < 0.4 → "Correlação fraca"
  - r < 0 → "Correlação negativa"

---

### 3.5 Desempenho por Faixa de Progresso

**Objetivo:** Segmentar os alunos em faixas de progresso e exibir o desempenho médio de cada faixa, facilitando comparações entre grupos.

**Comportamento esperado:**
- Tabela com 4 ou 5 faixas de progresso definidas (ex.: 81-100%, 61-80%, 41-60%, 21-40%, 0-20%).
- Para cada faixa: número de alunos, média de notas, e número de atividades realizadas em média.
- Faixas com média abaixo do mínimo de aprovação são destacadas em vermelho.

**Dados exibidos por faixa:**

| Campo | Descrição |
|---|---|
| Faixa de progresso | Ex.: "81% - 100%" |
| Qtd. de alunos | Número de alunos nessa faixa |
| Média das notas | Média aritmética das notas dos alunos da faixa |
| Atividades realizadas | Média de atividades concluídas pelos alunos da faixa |

**Regras de negócio:**
- As faixas são fixas e configuráveis pelo administrador do sistema (padrão: 0-20%, 21-40%, 41-60%, 61-80%, 81-100%).
- Um aluno é categorizado na faixa correspondente ao seu percentual atual de progresso no plano.
- A média de notas da faixa exclui alunos sem nenhuma avaliação registrada no período.

---

### 3.6 Tabela de Alunos

**Objetivo:** Apresentar uma visão individual de cada aluno com todos os indicadores relevantes em uma única linha, permitindo ordenação e filtragem rápida.

**Comportamento esperado:**
- Tabela paginada (20 alunos por página, configurável).
- Ordenável por qualquer coluna (clique no cabeçalho).
- Barra de busca por nome do aluno acima da tabela.
- Linha com cor de fundo diferenciada para alunos em situação de atenção.
- Clicar em um aluno abre uma modal ou página de perfil com histórico completo.

**Colunas da tabela:**

| Coluna | Descrição | Ordenável |
|---|---|---|
| Aluno | Nome completo + foto/avatar | Sim (alfabético) |
| Progresso do Plano | Percentual de conclusão com mini barra visual | Sim |
| Atividades | "Concluídas / Total" | Sim |
| Avaliação do Período | Nota da avaliação mais recente | Sim |
| Média do Plano | Média das notas considerando apenas o plano de estudos | Sim |
| Média Real | Média geral de todas as avaliações do período | Sim |
| Status | Badge colorido: No prazo / Atenção / Crítico | Sim |

**Regras de negócio:**
- Status "No prazo": progresso ≥ 80% ou sem atividades atrasadas.
- Status "Atenção": progresso entre 50% e 79%, ou 1 a 2 atividades atrasadas.
- Status "Crítico": progresso < 50%, ou média < 5.0, ou 3 ou mais atividades atrasadas.
- A tabela sempre exibe primeiro os alunos em status "Crítico", depois "Atenção", depois "No prazo" (ordenação padrão).

---

### 3.7 Resumo de Atividades

**Objetivo:** Apresentar de forma visual a distribuição do status das atividades da turma no período, dando ao professor uma noção imediata do engajamento coletivo.

**Comportamento esperado:**
- Gráfico de donut (rosca) central com o total de atividades no centro.
- Segmentos coloridos representando cada status de atividade.
- Legenda lateral com o número absoluto e percentual de cada status.
- Hover sobre cada segmento exibe tooltip com detalhes.

**Dados exibidos:**

| Status | Cor | Descrição |
|---|---|---|
| Concluídas | Verde | Atividades entregues dentro do prazo |
| Em andamento | Azul | Atividades iniciadas mas não concluídas |
| Não iniciadas | Cinza | Atividades ainda não acessadas |
| Atrasadas | Vermelho | Atividades com prazo vencido e não concluídas |

**Regras de negócio:**
- O total no centro do donut = soma de todas as atividades de todos os alunos no período filtrado.
- Uma atividade muda de "Em andamento" para "Atrasada" automaticamente quando o prazo vence e o status ainda não é "Concluída".
- Uma atividade "Concluída" após o prazo é contada como "Concluída" (não como "Atrasada"), mas o atraso fica registrado no histórico do aluno.

---

### 3.8 Alunos que Precisam de Atenção

**Objetivo:** Destacar de forma proativa os alunos em situação de maior risco pedagógico, com o motivo do alerta, para facilitar a priorização da intervenção do professor.

**Comportamento esperado:**
- Lista ranqueada dos alunos em estado "Crítico" ou "Atenção", ordenada do mais crítico para o menos crítico.
- Cada item da lista exibe: nome do aluno, avatar, tag do motivo principal do alerta, e um botão de ação (ex.: "Contatar" ou "Ver perfil").
- Badges de cor indicam o nível de criticidade (vermelho = crítico, laranja = atenção).
- A lista exibe no máximo 8 alunos por padrão; botão "Ver todos" expande ou redireciona para uma lista completa.

**Dados exibidos por aluno:**

| Campo | Descrição |
|---|---|
| Nome | Nome completo do aluno |
| Motivo do alerta | Tag textual: "Progresso baixo", "Atividades atrasadas", "Nota crítica", "Sem acesso recente" |
| Indicador numérico | Ex.: "3 atividades atrasadas" ou "Média: 4.2" |
| Nível de criticidade | Badge vermelho (Crítico) ou laranja (Atenção) |

**Regras de negócio:**
- O ranking de criticidade é calculado por um score composto:
  - Cada atividade atrasada = +2 pontos de risco.
  - Média abaixo de 5.0 = +3 pontos de risco.
  - Progresso abaixo de 50% = +2 pontos de risco.
  - Sem acesso ao sistema nos últimos 7 dias = +1 ponto de risco.
- Alunos com score ≥ 5 são classificados como "Crítico"; entre 2 e 4 são "Atenção".
- O motivo exibido é o fator de maior peso no score do aluno.

---

### 3.9 Impacto do Plano de Estudos no Desempenho

**Objetivo:** Demonstrar com dados concretos o impacto do cumprimento do plano de estudos nas notas dos alunos, validando a estratégia pedagógica.

**Comportamento esperado:**
- Seção com métricas textuais e visuais comparando alunos que seguiram o plano vs. os que não seguiram.
- Exibe o percentual de melhoria nas notas para alunos que cumpriram ≥ 80% do plano.
- Comparativo visual (barra ou número em destaque) entre os dois grupos.

**Dados exibidos:**

| Dado | Descrição |
|---|---|
| % de melhoria do grupo que seguiu o plano | Ex.: "Alunos que seguiram 80% do plano obtiveram 23% de melhoria na média" |
| Média do grupo que seguiu o plano | Média aritmética das notas |
| Média do grupo que não seguiu | Média aritmética das notas |
| Diferença absoluta | Ex.: "+1.8 pontos na média" |

**Regras de negócio:**
- "Seguiu o plano" = progresso ≥ 80% no período analisado.
- "Não seguiu o plano" = progresso < 80%.
- A comparação de melhoria é calculada em relação ao período letivo anterior disponível no sistema.
- Se não houver período anterior para comparação, exibe apenas a diferença entre os dois grupos no período atual.

---

### 3.10 Insights Pedagógicos Automáticos

**Objetivo:** Gerar recomendações e observações automáticas baseadas nos dados da dashboard, reduzindo o esforço cognitivo do professor na interpretação dos dados.

**Comportamento esperado:**
- Painel lateral ou seção inferior com uma lista de insights gerados automaticamente pelo sistema.
- Cada insight é uma frase curta e acionável, com indicação de urgência (alta/média/baixa).
- Insights são atualizados a cada sincronização de dados (máximo de atraso: 24 horas).
- O professor pode marcar insights como "resolvido" ou "ignorar" para gerenciar a fila.

**Exemplos de insights:**

| Insight | Urgência | Gatilho |
|---|---|---|
| "3 alunos não acessam a plataforma há mais de 7 dias." | Alta | Sem acesso ≥ 7 dias |
| "A etapa 2 está com 40% de atraso médio na turma." | Alta | Progresso da etapa < 60% após data prevista |
| "Alunos com progresso > 80% têm média 1.5 ponto acima da turma." | Média | Correlação detectada |
| "Taxa de conclusão de atividades caiu 15% vs. semana anterior." | Alta | Queda > 10% semana a semana |
| "71% dos alunos completaram a etapa 3. Considere avançar para a etapa 4." | Média | Progresso de etapa > 70% |

**Regras de negócio:**
- Cada insight é gerado por uma regra de negócio específica (ver Seção 4).
- Insights duplicados ou já "resolvidos" não são exibidos novamente na mesma semana.
- Um máximo de 6 insights são exibidos simultaneamente (priorizados por urgência).

---

## 4. Regras de Negócio

### 4.1 Cálculo de Progresso

```
Progresso do aluno (%) = (atividades concluídas pelo aluno / total de atividades do plano) × 100

Progresso da turma (%) = média aritmética do progresso de todos os alunos da turma

Progresso por etapa (%) = (Σ atividades concluídas na etapa por todos os alunos) / 
                          (total de atividades da etapa × número de alunos) × 100
```

- Atividades "concluídas após o prazo" são contadas como concluídas para efeito de progresso, mas o atraso fica registrado no log do aluno.
- Atividades opcionais são excluídas do cálculo de progresso por padrão (configurável pelo professor).

### 4.2 Cálculo de Média

```
Média do período = soma das notas de todas as avaliações do período / número de avaliações

Média do plano = média das notas das avaliações cujo conteúdo pertence ao plano de estudos selecionado

Média da faixa = média das notas de todos os alunos dentro daquela faixa de progresso
```

- Avaliações com peso diferente são ponderadas: `Média ponderada = Σ(nota × peso) / Σ(pesos)`.
- Avaliações sem nota registrada não entram no cálculo (não são tratadas como zero).
- O sistema avisa quando um aluno tem avaliações faltantes registradas (diferente de avaliação ainda não lançada).

### 4.3 Identificação de Atrasos

Uma atividade é considerada **atrasada** quando:
- A data de entrega prevista é anterior à data atual, **E**
- O status da atividade é "Não iniciada" ou "Em andamento".

Um aluno é considerado **em atraso** quando possui uma ou mais atividades atrasadas.

O sistema verifica e atualiza os status de atraso automaticamente à meia-noite diariamente.

### 4.4 Status do Aluno

| Status | Critério |
|---|---|
| No prazo | Progresso ≥ 80% OU nenhuma atividade atrasada OU média ≥ 7.0 |
| Atenção | Progresso entre 50%-79% OU 1-2 atividades atrasadas OU média entre 5.0 e 6.9 |
| Crítico | Progresso < 50% OU ≥ 3 atividades atrasadas OU média < 5.0 |

Se múltiplos critérios se aplicam, prevalece o status de maior criticidade.

### 4.5 Geração de Insights

Os insights são gerados por um motor de regras com os seguintes gatilhos:

| Código | Condição | Insight gerado | Urgência |
|---|---|---|---|
| INS-01 | Aluno sem acesso ≥ 7 dias | "N aluno(s) sem acesso há mais de 7 dias." | Alta |
| INS-02 | Progresso da etapa < 60% após data prevista | "Etapa X com atraso médio de Y% na turma." | Alta |
| INS-03 | Queda de conclusão de atividades > 10% semana a semana | "Taxa de conclusão caiu X% vs. semana anterior." | Alta |
| INS-04 | Correlação progresso × nota > 0.6 | "Alunos com progresso > 80% têm média X pontos acima da turma." | Média |
| INS-05 | Progresso de etapa > 70% | "X% dos alunos concluíram a etapa Y. Considere avançar." | Média |
| INS-06 | Média da turma subiu > 0.5 ponto vs. período anterior | "Média da turma cresceu X pontos neste período." | Baixa |
| INS-07 | Mais de 30% dos alunos em status Crítico | "Turma com alto índice de alunos em risco. Avaliação pedagógica recomendada." | Alta |

---

## 5. Requisitos Funcionais

| ID | Descrição |
|---|---|
| RF001 | O sistema deve permitir que o professor acesse a dashboard com filtros por turma, disciplina, período e plano de estudos. |
| RF002 | O sistema deve exibir os 5 cards de KPI (progresso médio, atividades realizadas, média da turma, média do plano, alunos com atraso). |
| RF003 | O sistema deve exibir o progresso de cada etapa do plano de estudos com barras de progresso e status. |
| RF004 | O sistema deve exibir um gráfico de dispersão correlacionando progresso do plano com média das notas dos alunos. |
| RF005 | O sistema deve calcular e exibir o coeficiente de correlação de Pearson entre progresso e desempenho. |
| RF006 | O sistema deve segmentar alunos em faixas de progresso (0-20%, 21-40%, 41-60%, 61-80%, 81-100%) e exibir a média de desempenho de cada faixa. |
| RF007 | O sistema deve exibir uma tabela de alunos com as colunas: nome, progresso, atividades, avaliação do período, média do plano, média real e status. |
| RF008 | A tabela de alunos deve ser ordenável por qualquer coluna. |
| RF009 | O sistema deve exibir um gráfico de donut com a distribuição dos status das atividades (concluídas, em andamento, não iniciadas, atrasadas). |
| RF010 | O sistema deve exibir uma lista ranqueada de alunos que precisam de atenção, com o motivo principal do alerta. |
| RF011 | O sistema deve exibir um comparativo de desempenho entre alunos que seguiram e que não seguiram o plano de estudos. |
| RF012 | O sistema deve gerar e exibir insights pedagógicos automáticos baseados em regras de negócio predefinidas. |
| RF013 | O professor deve poder marcar insights como "resolvido" ou "ignorar". |
| RF014 | O sistema deve atualizar automaticamente os status de atraso diariamente à meia-noite. |
| RF015 | O sistema deve permitir exportar a dashboard e a tabela de alunos em PDF e Excel. |
| RF016 | O sistema deve exibir um perfil individual do aluno com histórico completo ao clicar em seu nome na tabela. |
| RF017 | O sistema deve suportar múltiplos papéis de acesso: professor, coordenador pedagógico e diretor. |
| RF018 | O coordenador deve poder visualizar a dashboard de qualquer professor de sua escola. |
| RF019 | O sistema deve registrar um log de auditoria de acesso e alterações sensíveis. |
| RF020 | O sistema deve enviar notificações (e-mail ou push) ao professor quando um aluno entrar em status Crítico. |
| RF021 | O sistema deve permitir configurar os limiares de status (progresso mínimo, nota mínima) por escola ou turma. |
| RF022 | O sistema deve suportar filtros simultâneos por múltiplas turmas e disciplinas. |
| RF023 | O estado dos filtros deve ser preservado na URL para permitir compartilhamento de visualizações. |
| RF024 | O sistema deve exibir o detalhamento de atividades de uma etapa ao clicar nela. |

---

## 6. Requisitos Não Funcionais

> **Nota:** Os requisitos não funcionais abaixo descrevem o sistema em sua versão futura com backend real. **Na versão atual (dados mockados), apenas os itens de Responsividade e Acessibilidade se aplicam.** Segurança, Performance e LGPD são referência para fases futuras.

### 6.1 Segurança

- Autenticação via OAuth 2.0 / OpenID Connect (integração com Google Workspace ou Microsoft 365).
- Tokens JWT com expiração de 8 horas; refresh token com rotação.
- Todas as comunicações via HTTPS/TLS 1.2+.
- Senhas armazenadas com bcrypt (fator de custo ≥ 12).
- Rate limiting nas APIs: máximo de 100 requisições por minuto por usuário autenticado.
- Controle de acesso baseado em papéis (RBAC): professor, coordenador, diretor, administrador.
- Proteção contra OWASP Top 10 (SQL Injection, XSS, CSRF, IDOR, etc.).

### 6.2 Performance

- Tempo de carregamento inicial da dashboard: ≤ 2 segundos (P95) para turmas com até 40 alunos.
- Tempo de resposta das APIs: ≤ 500ms (P95) para endpoints de listagem.
- Tempo de resposta para cálculo de correlação e insights: ≤ 3 segundos.
- Os dados da dashboard devem ser cacheados no servidor com TTL de 5 minutos, com invalidação automática ao registrar novas atividades ou notas.
- A dashboard deve suportar 500 usuários simultâneos sem degradação de performance.

### 6.3 Responsividade

- Layout responsivo para Desktop (≥ 1280px), Tablet (768px-1279px) e Mobile (< 768px).
- Em telas mobile, os cards de KPI e a tabela de alunos são prioridade; gráficos secundários colapsam em acordeão.
- Os gráficos devem ser redimensionáveis e legíveis em todas as resoluções.
- Breakpoints: 480px, 768px, 1024px, 1280px, 1440px.

### 6.4 Acessibilidade

- Conformidade com WCAG 2.1 nível AA.
- Todos os gráficos devem ter alternativas textuais (aria-label, tabela oculta com os dados).
- Contraste mínimo de 4.5:1 para texto normal e 3:1 para texto grande.
- Navegação completa por teclado.
- Suporte a leitores de tela (NVDA, VoiceOver).
- Textos de erro e alertas com descrição textual (não apenas cor).

### 6.5 LGPD

- Dados de alunos menores de 18 anos são tratados como dados sensíveis e exigem consentimento dos responsáveis.
- O sistema registra o propósito de cada coleta de dado e sua base legal.
- Funcionalidade de anonimização de dados de alunos para relatórios exportados compartilhados externamente.
- O DPO (Encarregado de Dados) da escola deve ser configurado no sistema e notificado em caso de incidente.
- Retenção de dados configurável por escola (padrão: 5 anos após encerramento do vínculo do aluno).
- Direito ao acesso, correção e exclusão de dados dos titulares sob demanda.
- Logs de auditoria de acesso a dados pessoais retidos por no mínimo 2 anos.

---

## 7. Modelagem Inicial

### 7.1 Entidades Principais

```
Usuario
├── id: UUID
├── nome: string
├── email: string (único)
├── senha_hash: string
├── papel: enum (professor, coordenador, diretor, admin)
├── escola_id: UUID (FK → Escola)
├── criado_em: datetime
└── ativo: boolean

Escola
├── id: UUID
├── nome: string
├── cnpj: string
└── configuracoes: JSON (thresholds, retenção de dados, etc.)

Turma
├── id: UUID
├── nome: string (ex.: "3º Ano A")
├── escola_id: UUID (FK → Escola)
├── ano_letivo: integer
└── turno: enum (manhã, tarde, noite, integral)

Disciplina
├── id: UUID
├── nome: string (ex.: "Matemática")
└── area_conhecimento: string

TurmaDisciplinaProfessor
├── id: UUID
├── turma_id: UUID (FK → Turma)
├── disciplina_id: UUID (FK → Disciplina)
└── professor_id: UUID (FK → Usuario)

Aluno
├── id: UUID
├── nome: string
├── data_nascimento: date
├── matricula: string (único por escola)
├── escola_id: UUID (FK → Escola)
└── ativo: boolean

AlunoTurma
├── id: UUID
├── aluno_id: UUID (FK → Aluno)
├── turma_id: UUID (FK → Turma)
├── ano_letivo: integer
└── data_matricula: date

PlanoEstudo
├── id: UUID
├── nome: string
├── turma_id: UUID (FK → Turma)
├── disciplina_id: UUID (FK → Disciplina)
├── data_inicio: date
├── data_fim: date
├── criado_por: UUID (FK → Usuario)
└── ativo: boolean

EtapaPlano
├── id: UUID
├── plano_id: UUID (FK → PlanoEstudo)
├── nome: string
├── ordem: integer
├── data_inicio_prevista: date
└── data_fim_prevista: date

Atividade
├── id: UUID
├── etapa_id: UUID (FK → EtapaPlano)
├── titulo: string
├── descricao: text
├── tipo: enum (leitura, exercício, vídeo, avaliação, projeto)
├── obrigatoria: boolean
├── data_prazo: date
└── peso: decimal

ProgressoAtividade
├── id: UUID
├── aluno_id: UUID (FK → Aluno)
├── atividade_id: UUID (FK → Atividade)
├── status: enum (nao_iniciada, em_andamento, concluida, atrasada)
├── data_conclusao: datetime (nullable)
├── atrasada: boolean
└── atualizado_em: datetime

Avaliacao
├── id: UUID
├── etapa_id: UUID (FK → EtapaPlano)
├── titulo: string
├── data_aplicacao: date
├── peso: decimal
└── nota_maxima: decimal

NotaAluno
├── id: UUID
├── avaliacao_id: UUID (FK → Avaliacao)
├── aluno_id: UUID (FK → Aluno)
├── nota: decimal (nullable)
└── registrado_por: UUID (FK → Usuario)

Insight
├── id: UUID
├── codigo: string (ex.: "INS-01")
├── plano_id: UUID (FK → PlanoEstudo)
├── turma_id: UUID (FK → Turma)
├── mensagem: text
├── urgencia: enum (alta, media, baixa)
├── status: enum (ativo, resolvido, ignorado)
├── gerado_em: datetime
└── resolvido_por: UUID (FK → Usuario, nullable)

LogAuditoria
├── id: UUID
├── usuario_id: UUID (FK → Usuario)
├── acao: string
├── recurso: string
├── recurso_id: UUID
├── ip: string
└── timestamp: datetime
```

---

## 8. APIs REST Sugeridas

### 8.1 Autenticação

```
POST   /api/v1/auth/login
POST   /api/v1/auth/logout
POST   /api/v1/auth/refresh
GET    /api/v1/auth/me
```

### 8.2 Dashboard

```
GET    /api/v1/dashboard/kpis
       Query: turma_id, disciplina_id, periodo_inicio, periodo_fim, plano_id
       Response: { progresso_medio, atividades_realizadas_pct, media_turma, media_plano, alunos_com_atraso }

GET    /api/v1/dashboard/progresso-por-etapa
       Query: plano_id, turma_id
       Response: [{ etapa_id, nome, progresso_pct, atividades_concluidas, total_atividades, status }]

GET    /api/v1/dashboard/correlacao
       Query: plano_id, turma_id, periodo_inicio, periodo_fim
       Response: { coeficiente_pearson, interpretacao, pontos: [{ aluno_id, nome, progresso, media }] }

GET    /api/v1/dashboard/desempenho-por-faixa
       Query: plano_id, turma_id, periodo_inicio, periodo_fim
       Response: [{ faixa, qtd_alunos, media_notas, media_atividades }]

GET    /api/v1/dashboard/resumo-atividades
       Query: plano_id, turma_id, periodo_inicio, periodo_fim
       Response: { total, concluidas, em_andamento, nao_iniciadas, atrasadas }

GET    /api/v1/dashboard/impacto-plano
       Query: plano_id, turma_id
       Response: { media_seguiram, media_nao_seguiram, melhoria_pct, periodo_anterior_disponivel }
```

### 8.3 Alunos

```
GET    /api/v1/turmas/:turma_id/alunos
       Query: plano_id, periodo_inicio, periodo_fim, status, busca, page, per_page, sort, order
       Response: { data: [{ aluno_id, nome, progresso, atividades, nota_periodo, media_plano, media_real, status }], total, page }

GET    /api/v1/alunos/:aluno_id/perfil
       Query: plano_id, periodo_inicio, periodo_fim
       Response: { aluno, progresso_geral, atividades, avaliacoes, historico, insights_individuais }

GET    /api/v1/dashboard/alunos-atencao
       Query: turma_id, plano_id, limit
       Response: [{ aluno_id, nome, score_risco, nivel, motivo_principal, detalhes }]
```

### 8.4 Insights

```
GET    /api/v1/insights
       Query: turma_id, plano_id, urgencia, status
       Response: [{ id, codigo, mensagem, urgencia, status, gerado_em }]

PATCH  /api/v1/insights/:id
       Body: { status: "resolvido" | "ignorado" }
       Response: { id, status, atualizado_em }
```

### 8.5 Planos de Estudo

```
GET    /api/v1/planos
       Query: turma_id, disciplina_id, ativo
       Response: [{ id, nome, data_inicio, data_fim, ativo }]

GET    /api/v1/planos/:plano_id/etapas
       Response: [{ id, nome, ordem, data_inicio_prevista, data_fim_prevista, atividades: [...] }]
```

### 8.6 Exportação

```
GET    /api/v1/exportar/dashboard/pdf
       Query: turma_id, plano_id, periodo_inicio, periodo_fim
       Response: file (application/pdf)

GET    /api/v1/exportar/alunos/excel
       Query: turma_id, plano_id, periodo_inicio, periodo_fim
       Response: file (application/vnd.openxmlformats-officedocument.spreadsheetml.sheet)
```

---

## 9. UX/UI

### 9.1 Experiência do Usuário

A interface deve seguir o princípio de **visibilidade imediata** — o professor deve conseguir responder às perguntas "Quem está em risco?" e "Qual etapa está atrasada?" em menos de 10 segundos após abrir a dashboard.

**Hierarquia visual:**
1. Filtros globais (topo, sempre visíveis).
2. Cards de KPI (destaque imediato após os filtros).
3. Lista de alunos que precisam de atenção (coluna direita, visível sem scroll).
4. Gráficos e tabela de alunos (abaixo da dobra, acessados com scroll natural).
5. Insights pedagógicos (rodapé ou painel lateral).

**Paleta de cores:**
- Verde: status positivo, metas atingidas, progresso adequado.
- Amarelo/Laranja: atenção, próximo do limiar.
- Vermelho: crítico, ação imediata necessária.
- Azul: informação neutra, em andamento.
- Cinza: inativo, não iniciado.

### 9.2 Estados de Loading

- **Skeleton screens**: ao carregar a dashboard, exibir placeholders animados no formato dos cards e tabelas (não spinners genéricos).
- **Loading parcial**: cada seção carrega de forma independente; um erro em um gráfico não bloqueia o restante da página.
- **Indicador de atualização**: quando os dados são buscados novamente (filtro alterado), um indicador sutil no topo informa que os dados estão sendo atualizados.
- **Tempo máximo de espera**: após 10 segundos sem resposta, exibir mensagem de erro com botão "Tentar novamente".

### 9.3 Feedback Visual

- **Hover nos gráficos**: tooltips com dados precisos ao passar o mouse sobre pontos, barras ou segmentos.
- **Ordenação da tabela**: ícone de seta indica a coluna e direção de ordenação ativa.
- **Status dos alunos**: badges coloridos com texto (não apenas cor) para garantir acessibilidade.
- **Confirmação de ações**: ao marcar um insight como "resolvido", exibir toast de confirmação por 3 segundos.
- **Alertas críticos**: alunos em status "Crítico" têm linha da tabela com fundo vermelho sutil e ícone de alerta.
- **Filtros ativos**: chips removíveis abaixo dos selects para mostrar quais filtros estão aplicados.

### 9.4 Responsividade

| Tela | Layout | Priorização |
|---|---|---|
| Desktop (≥ 1280px) | Grid 12 colunas, tudo visível | Todos os componentes |
| Tablet (768-1279px) | Grid 6 colunas, gráficos empilhados | KPIs + tabela de alunos |
| Mobile (< 768px) | Layout linear, uma coluna | KPIs + lista de atenção + acesso à tabela |

Em mobile, os gráficos complexos (correlação, desempenho por faixa) são substituídos por um link "Ver em desktop" para análise detalhada.

### 9.5 Acessibilidade

- Todos os gráficos têm `role="img"` e `aria-label` descritivo.
- Tabelas têm `scope` nos cabeçalhos (`<th scope="col">`).
- Botões de ação têm texto descritivo (não apenas ícone).
- Modal de perfil do aluno foca o primeiro elemento interativo ao abrir e retorna o foco ao elemento de origem ao fechar.
- Modo de alto contraste suportado via media query `prefers-contrast`.
- Animações respeitam `prefers-reduced-motion`.

---

## 10. Roadmap

### 10.1 MVP — Fase 0 (atual): Frontend com dados mockados

**Objetivo:** Construir e validar toda a interface da dashboard com dados estáticos, sem backend ou banco de dados.

> Todos os dados são servidos por arquivos de mock locais (`.ts` / `.json`). Não há autenticação real nem persistência nesta fase.

| Funcionalidade | Prioridade |
|---|---|
| Filtros globais funcionais (alteram os dados mockados exibidos) | Crítica |
| Cards de KPI (5 indicadores com dados mockados) | Crítica |
| Tabela de alunos com ordenação e busca (dados mockados) | Crítica |
| Progresso por etapa do plano de estudos (dados mockados) | Crítica |
| Lista de alunos que precisam de atenção (dados mockados) | Crítica |
| Resumo de atividades — donut chart (dados mockados) | Alta |
| Gráfico de correlação progresso × notas (dados mockados) | Alta |
| Desempenho por faixa de progresso (dados mockados) | Alta |
| Insights pedagógicos automáticos (regras aplicadas sobre mock) | Alta |
| Impacto do plano de estudos no desempenho (dados mockados) | Média |

**Critério de aceite:** A dashboard está visualmente completa, todos os componentes renderizam corretamente com os dados mockados, e os filtros alteram os valores exibidos de forma coerente.

---

### 10.2 Fase 1 — Backend e Integração Real (futuro)

**Objetivo:** Substituir os mocks por APIs reais e banco de dados.

| Funcionalidade | Prioridade |
|---|---|
| Autenticação e controle de acesso por papel | Crítica |
| APIs REST (conforme Seção 8) | Crítica |
| Banco de dados com modelagem da Seção 7 | Crítica |
| Cadastro de planos de estudos e atividades | Alta |
| Exportação em PDF e Excel | Média |
| Notificações por e-mail | Média |

**Critério de aceite do MVP real:** Um professor consegue identificar em menos de 2 minutos quais alunos estão em situação crítica e qual etapa do plano está atrasada, com dados reais.

---

### 10.2 Fase 2 — Inteligência e Coordenação (3 a 6 meses)

| Funcionalidade | Descrição |
|---|---|
| Gráfico de correlação progresso × notas | Com coeficiente de Pearson |
| Desempenho por faixa de progresso | Segmentação em grupos |
| Insights pedagógicos automáticos | Motor de regras com 7 gatilhos iniciais |
| Dashboard do coordenador | Visão consolidada entre turmas e professores |
| Impacto do plano de estudos no desempenho | Comparativo seguiram vs. não seguiram |
| Perfil individual do aluno | Histórico completo, linha do tempo de progresso |
| Notificações por e-mail | Alerta quando aluno entra em status Crítico |
| Exportação em Excel da tabela de alunos | Com todos os dados filtrados |

---

### 10.3 Fase 3 — Escala e Integração (6 a 12 meses)

| Funcionalidade | Descrição |
|---|---|
| Dashboard executiva do diretor | KPIs estratégicos por escola, série histórica |
| Integração com sistemas de gestão escolar (SIS) | API de sincronização bidirecional |
| Relatórios agendados | PDF enviado automaticamente por e-mail semanalmente |
| App mobile (PWA) | Versão mobile para consulta rápida dos professores |
| Insights com IA generativa | Análise narrativa e recomendações em linguagem natural |
| Multi-escola | Suporte a redes de ensino com múltiplas unidades |
| Benchmarking entre turmas | Comparativos anônimos entre turmas da mesma série |
| Painel de responsável | Visão simplificada do progresso para pais/responsáveis |

---

*Documento gerado como especificação inicial. Sujeito a revisão com as partes interessadas antes do início do desenvolvimento.*
