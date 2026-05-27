# STITCH-PROMPTS — Dashboard Pedagógico

> Prompts otimizados para geração de UI no Google Stitch.  
> Cada prompt descreve uma tela ou seção estática com detalhes visuais completos.  
> Estilo base: dashboard educacional moderno, minimalista e tecnológico.

**Token de estilo global (referenciar em todos os prompts):**
- Fundo da página: `#F8FAFC`
- Cards: branco `#FFFFFF`, border-radius 12px, sombra `0 1px 3px rgba(0,0,0,0.08)`
- Cor primária (azul): `#2563EB`
- Texto principal: `#0F172A`
- Texto secundário: `#64748B`
- Verde (sucesso): `#10B981`
- Amarelo (alerta): `#F59E0B`
- Vermelho (crítico): `#EF4444`
- Azul claro (em andamento): `#3B82F6`
- Cinza neutro: `#E2E8F0`
- Tipografia: Inter (Google Fonts)
- Ícones: estilo outline (Lucide ou Heroicons)
- Espaçamento base: múltiplos de 8px

---

## PROMPT 01 — Dashboard Principal (Visão Completa)

```
Design a full-page educational analytics dashboard for teachers in desktop resolution (1440x900px). 

OVERALL LAYOUT:
- Page background: #F8FAFC
- Fixed left sidebar: 64px wide, white (#FFFFFF) with subtle right border (#E2E8F0), containing 6 outline icon navigation items stacked vertically with 32px spacing. Icons: grid/home, users, clipboard, bar chart, settings, help. Active icon highlighted in #2563EB with a small left accent bar.
- Main content area: fills remaining width with 32px horizontal padding, 24px top padding.

TOP HEADER BAR (inside main content):
- Page title "Acompanhamento do Plano de Estudos" in Inter Bold 22px, color #0F172A, left aligned.
- Subtitle below it: "Visão geral do plano e desempenho dos alunos" in Inter Regular 14px, color #64748B.
- Right side: user avatar circle (32px, blue gradient), name "Prof. Carla Mendes" in Inter Medium 14px #0F172A, and a small outline bell icon for notifications.

FILTER BAR (below header, 56px height):
- White card (#FFFFFF) with border-radius 10px, shadow 0 1px 3px rgba(0,0,0,0.07), full width.
- Four filter dropdowns in a horizontal row with 16px gaps: "Turma: 3º Ano A", "Disciplina: Matemática", "Período: Nov 1 – Nov 30 2024", "Plano: Plano Nov 2024". Each dropdown has a chevron-down outline icon, 14px Inter Medium label in #0F172A, left-aligned text inside a rounded border (#E2E8F0) pill. 
- Filter row ends with a blue primary button "Exportar" (#2563EB, white text, border-radius 8px, 36px height, small download outline icon left of text).

KPI CARDS ROW (below filter bar, 24px gap):
- Five white cards in equal columns, 16px gap, border-radius 12px, shadow 0 1px 4px rgba(0,0,0,0.08).
- Card 1: top-left small icon (graduation cap outline, #2563EB on light blue #EFF6FF background circle 36px). Label "Progresso Médio" Inter Regular 13px #64748B. Value "72%" Inter Bold 32px #0F172A. Below: small green upward arrow with "+4% vs período anterior" in Inter Regular 12px #10B981.
- Card 2: icon (checkmark circle outline, #10B981 on #ECFDF5 bg). Label "Atividades Realizadas". Value "84%". Secondary text "210/250 atividades" in 12px #64748B.
- Card 3: icon (academic bar chart outline, #2563EB on #EFF6FF). Label "Média da Turma". Value "7.3". Secondary text "+0.3 vs anterior" green 12px.
- Card 4: icon (target outline, #F59E0B on #FFFBEB). Label "Média do Plano". Value "7.1". Secondary text "vs 7.3 turma" in #64748B 12px.
- Card 5: icon (alert triangle outline, #EF4444 on #FEF2F2). Label "Alunos com Atraso". Value "7" Inter Bold 32px #EF4444. Secondary text "19% da turma" in 12px #EF4444. This card has a very subtle red left border accent (3px, #EF4444).

MIDDLE SECTION (two-column layout, 24px gap):
Left column (spans 8/12 grid):
- Card "Progresso do Plano por Etapa" with list of 5 progress rows (described in Prompt 03).
- Below it: card "Acompanhamento dos Alunos" with table preview showing 5 rows.

Right column (spans 4/12 grid):
- Card "Alunos que Precisam de Atenção" showing top 4 students with colored badges.
- Below: card "Resumo de Atividades" with a donut chart.

BOTTOM SECTION (three-column layout, 24px gap):
- Card "Progresso x Média das Notas" (scatter plot correlation chart)
- Card "Desempenho por Faixa"
- Card "Insights Pedagógicos" (list of 3 insight items)

Visual style: clean, lots of white space, thin divider lines #F1F5F9, Inter font throughout, all icons outline stroke 1.5px.
```

---

## PROMPT 02 — Barra de Filtros Globais (Componente Isolado)

```
Design an isolated filter bar component for an educational dashboard. Desktop width 1200px component on #F8FAFC background.

CONTAINER:
- White card (#FFFFFF), border-radius 10px, padding 12px 20px, shadow 0 1px 3px rgba(0,0,0,0.07), full width.
- Single horizontal row with all elements aligned to center (vertically).

LABEL:
- Far left: small outline filter icon in #64748B, 16px.

FILTER DROPDOWNS (4 items, evenly spaced, each with same visual treatment):
- Each dropdown is a pill-shaped container: border 1px solid #E2E8F0, border-radius 8px, height 36px, padding 0 12px, background white.
- Left: small outline icon relevant to filter type (users icon for Turma, book icon for Disciplina, calendar icon for Período, file-text icon for Plano).
- Filter label in Inter Medium 13px #64748B: "Turma", "Disciplina", "Período", "Plano de Estudo".
- Colon separator, then selected value in Inter SemiBold 13px #0F172A: "3º Ano A", "Matemática", "01 Nov – 30 Nov 2024", "Plano Nov 2024".
- Right: chevron-down outline icon 14px #64748B.

ACTIVE CHIPS (below the dropdowns, 8px below):
- Three small removable chips showing active filters: each chip is a rounded pill (#EFF6FF background, #2563EB text, 12px Inter Medium, 28px height) with a small × close icon on the right (14px, #2563EB). Chips: "3º Ano A", "Matemática", "Nov 2024".

RIGHT ACTIONS:
- "Limpar filtros" text button in Inter Regular 13px #64748B with underline hover state.
- 16px gap.
- "Exportar PDF" button: border-radius 8px, height 36px, padding 0 16px, background #2563EB, white text Inter Medium 13px, small download outline icon 14px to the left of text.

Overall aesthetic: minimal, clean, no heavy shadows, feels like a native browser UI component.
```

---

## PROMPT 03 — Progresso do Plano de Estudos por Etapa

```
Design a white card component showing study plan progress by stage. Card width 680px on #F8FAFC page background.

CARD STRUCTURE:
- White (#FFFFFF) card, border-radius 12px, padding 24px, shadow 0 1px 4px rgba(0,0,0,0.08).
- Card header row: title "Progresso do Plano de Estudos por Etapa" Inter SemiBold 16px #0F172A left. Right: small "Ver detalhes" link in #2563EB Inter Regular 13px.
- Thin divider line #F1F5F9 below header, 16px margin.

PROGRESS LIST (5 rows, 16px vertical gap between each):
Each row has this structure:
- Full-width row, 48px height.
- LEFT: small step number badge (20px circle, #EFF6FF background, #2563EB text, Inter Bold 11px) — "1", "2", "3", "4", "5".
- 12px gap, then stage name in Inter Medium 14px #0F172A. Below name: subtitle in Inter Regular 12px #64748B "18/25 atividades concluídas".
- CENTER: horizontal progress bar (fills remaining width, height 8px, background #F1F5F9, border-radius 4px). Filled portion uses color based on status.
- RIGHT of bar: percentage text Inter SemiBold 14px, color matching status.
- FAR RIGHT: status badge pill (border-radius 20px, height 22px, 8px horizontal padding, Inter Medium 11px).

ROW DATA AND COLORS:
- Row 1 "1ª Etapa — Funções do 1º Grau" → 92% → bar filled #10B981 → badge "Concluído" background #ECFDF5 text #10B981.
- Row 2 "2ª Etapa — Equações Quadráticas" → 73% → bar filled #2563EB → badge "No prazo" background #EFF6FF text #2563EB.
- Row 3 "3ª Etapa — Geometria Plana" → 58% → bar filled #F59E0B → badge "No prazo" background #FFFBEB text #F59E0B.
- Row 4 "4ª Etapa — Trigonometria" → 31% → bar filled #EF4444 → badge "Atrasado" background #FEF2F2 text #EF4444. This row has a small alert-triangle outline icon 14px #EF4444 to the right of the stage name.
- Row 5 "5ª Etapa — Estatística" → 0% → bar empty (all #F1F5F9) → badge "Não iniciada" background #F8FAFC text #64748B.

FOOTER:
- Below the list, a thin divider #F1F5F9.
- Summary line: "3 etapas no prazo · 1 atrasada · 1 não iniciada" in Inter Regular 12px #64748B, centered.
```

---

## PROMPT 04 — Gráfico de Correlação Progresso × Notas (Scatter Plot)

```
Design a white card containing a scatter plot chart correlating study plan progress vs academic grades. Card width 460px on #F8FAFC background.

CARD HEADER:
- White card (#FFFFFF), border-radius 12px, padding 24px, shadow 0 1px 4px rgba(0,0,0,0.08).
- Title "Progresso x Média das Notas" Inter SemiBold 16px #0F172A.
- Subtitle below: "Correlação entre execução do plano e desempenho acadêmico" Inter Regular 13px #64748B.

CHART AREA (320px × 260px, centered):
- Chart background: pure white, no fill.
- X axis label: "Progresso no Plano (%)" Inter Regular 11px #64748B, centered below axis. Values: 0, 20, 40, 60, 80, 100.
- Y axis label: "Média das Notas" Inter Regular 11px #64748B, rotated 90° left. Values: 0, 2, 4, 6, 8, 10.
- Very light horizontal grid lines: #F1F5F9, stroke 1px dashed.
- Scatter points: 20 circular dots, radius 6px, color #2563EB with 70% opacity, thin white 1px stroke border.
- 3 dots in red (#EF4444 60% opacity) representing students with low grades (below y=5.0, between x=10 and x=45).
- 2 dots in orange (#F59E0B 60% opacity) as medium risk.
- Rest are blue.
- Trend line: thin straight line diagonal from bottom-left to top-right, stroke #2563EB, 1.5px, 60% opacity, slightly dashed.

CORRELATION BADGE (below chart, centered):
- Pill container: background #EFF6FF, border-radius 8px, padding 8px 16px.
- Left: small "~" correlation icon or a simple wave icon outline 16px #2563EB.
- Text "Coeficiente de Correlação: " Inter Regular 13px #64748B + "0.68" Inter Bold 16px #2563EB.
- Below: "Correlação moderada positiva" Inter Regular 12px #10B981 with a small checkmark icon.

FOOTER NOTE:
- "Cada ponto representa um aluno" Inter Regular 11px #94A3B8, italicized, centered below the correlation badge.
```

---

## PROMPT 05 — Desempenho por Faixa de Progresso

```
Design a white data table card showing student performance segmented by progress ranges. Card width 420px on #F8FAFC background.

CARD HEADER:
- White card (#FFFFFF), border-radius 12px, padding 20px 24px, shadow 0 1px 4px rgba(0,0,0,0.08).
- Title "Desempenho por Faixa de Progresso" Inter SemiBold 16px #0F172A.
- Small info-circle outline icon 14px #94A3B8 to the right of the title.

TABLE (full card width, no external borders):
Column headers row: background #F8FAFC, height 36px, bottom border 1px #E2E8F0.
- "Faixa" Inter Medium 12px #64748B — 35% width.
- "Alunos" Inter Medium 12px #64748B, centered — 20% width.
- "Média" Inter Medium 12px #64748B, centered — 20% width.
- "Atividades" Inter Medium 12px #64748B, centered — 25% width.

DATA ROWS (5 rows, 44px height each, bottom border 1px #F1F5F9):

Row 1 — "81% – 100%":
- Faixa: colored progress dot (10px filled circle #10B981) + "81% – 100%" Inter Medium 13px #0F172A.
- Alunos: "12" Inter Regular 14px #0F172A, centered.
- Média: "8.4" Inter SemiBold 14px #10B981, centered.
- Atividades: small green bar (80% width, 4px height, #10B981 on #ECFDF5 background), centered.

Row 2 — "61% – 80%":
- Dot #3B82F6 + "61% – 80%" Inter Medium 13px #0F172A.
- "9" alunos.
- "7.6" Inter SemiBold #3B82F6.
- Medium blue bar.

Row 3 — "41% – 60%":
- Dot #F59E0B + "41% – 60%".
- "7" alunos.
- "6.5" Inter SemiBold #F59E0B.
- Shorter yellow bar.

Row 4 — "21% – 40%":
- Dot #EF4444 + "21% – 40%".
- "4" alunos.
- "4.8" Inter SemiBold #EF4444. This cell has light red bg #FEF2F2 pill.
- Short red bar.

Row 5 — "0% – 20%":
- Dot #94A3B8 + "0% – 20%".
- "3" alunos.
- "3.2" Inter SemiBold #EF4444. Light red pill.
- Very short gray bar.

TABLE FOOTER:
- Bottom row: "Total: 35 alunos" Inter Regular 12px #64748B, left aligned. Right: "Média geral: 7.1" Inter Medium 12px #0F172A.
```

---

## PROMPT 06 — Tabela de Alunos

```
Design a white card with a comprehensive student data table for a teacher dashboard. Full content width, 1100px on #F8FAFC background.

CARD HEADER:
- White card (#FFFFFF), border-radius 12px, padding 20px 24px 0, shadow 0 1px 4px rgba(0,0,0,0.08).
- Left: title "Acompanhamento dos Alunos" Inter SemiBold 16px #0F172A. Subtitle: "35 alunos · 3º Ano A · Matemática" Inter Regular 13px #64748B.
- Right: search input field (border 1px #E2E8F0, border-radius 8px, height 36px, width 220px, small search outline icon 14px #94A3B8 inside left, placeholder "Buscar aluno..." Inter Regular 13px #94A3B8) + "Filtrar" outline button (border 1px #E2E8F0, border-radius 8px, height 36px, small sliders outline icon).

TABLE COLUMN HEADERS (background #F8FAFC, height 40px, top border 1px #F1F5F9 below the header section):
- "Aluno" — 25% width, Inter Medium 12px #64748B uppercase, with small sort arrows outline icon.
- "Progresso" — 15%, centered.
- "Atividades" — 12%, centered.
- "Avaliação" — 12%, centered.
- "Média Plano" — 12%, centered.
- "Média Real" — 12%, centered.
- "Status" — 12%, centered.

DATA ROWS (6 rows visible, 52px height each, bottom border 1px #F1F5F9, hover state: very subtle #F8FAFC bg tint):

ROW 1 — CRITICAL (subtle #FEF2F2 background, 3px left red border accent):
- Aluno: avatar circle 32px (red initials bg), "Pedro Almeida" Inter Medium 14px #0F172A, subtitle "Matrícula #2031" 11px #94A3B8.
- Progresso: mini horizontal bar (full width 80px, 6px height, #F1F5F9 bg, 28px filled #EF4444) + "35%" Inter Medium 13px #EF4444.
- Atividades: "8/25" Inter Regular 13px #0F172A.
- Avaliação: "4.2" Inter SemiBold 14px #EF4444.
- Média Plano: "4.5" Inter SemiBold 14px #EF4444.
- Média Real: "4.3" Inter SemiBold 14px #EF4444.
- Status: pill badge background #FEF2F2, text #EF4444 Inter Medium 12px "Crítico", with small alert-circle icon 12px.

ROW 2 — ATTENTION (very subtle #FFFBEB bg left side, no border):
- Avatar yellow bg, "Lucas Ferreira". Progress: 52% #F59E0B bar. Atividades: "13/25". Avaliação: "5.8". Médias: ~5.9.
- Status badge: #FFFBEB background, #F59E0B text "Atenção".

ROW 3 — ON TRACK:
- Avatar blue bg, "Maria Oliveira". Progress: 88% #10B981 bar. Atividades: "22/25". Avaliação: "8.5". Médias: ~8.2.
- Status: #ECFDF5 bg, #10B981 text "No prazo".

ROW 4 — ON TRACK:
- "Ana Santos". Progress: 79% #3B82F6. Atividades: "20/25". Avaliação: "7.9". Status "No prazo" green.

ROW 5 — ATTENTION:
- "João Pereira". Progress: 61% yellow bar. Status "Atenção" amber.

ROW 6 — ON TRACK:
- "Laura Alves". Progress: 95% green. Avaliação: "9.1". Status "No prazo".

TABLE FOOTER:
- 16px padding, light #F8FAFC bg, thin top border #F1F5F9.
- Left: "Exibindo 1–6 de 35 alunos" Inter Regular 12px #64748B.
- Right: pagination: "< Anterior" disabled gray, page pills "1" (filled blue #2563EB white text 28px circle), "2", "3", "..." "6" in outline, "> Próxima" active blue text.
```

---

## PROMPT 07 — Resumo de Atividades (Donut Chart)

```
Design a white card with a donut chart showing activity status distribution. Card 340px × 340px on #F8FAFC background.

CARD STRUCTURE:
- White (#FFFFFF), border-radius 12px, padding 20px 24px, shadow 0 1px 4px rgba(0,0,0,0.08).
- Header: "Resumo de Atividades" Inter SemiBold 16px #0F172A. Right: small period label "Nov 2024" Inter Regular 12px #64748B in a #F1F5F9 pill.

DONUT CHART (centered, 160px diameter, 28px stroke width):
- Outer ring divided into 4 arcs:
  - Concluídas: 58% of the ring, fill color #10B981.
  - Em andamento: 18% of ring, fill color #3B82F6.
  - Não iniciadas: 12% of ring, fill color #CBD5E1.
  - Atrasadas: 12% of ring, fill color #EF4444.
- Gap of 3px between each arc segment.
- Center of donut: "350" Inter Bold 28px #0F172A (total activities). Below the number: "atividades" Inter Regular 12px #64748B.

LEGEND (below chart, 2-column grid, 8px gap):
Each legend item: 
- Colored square 10px × 10px, border-radius 2px (matching arc color).
- 8px gap.
- Label text Inter Regular 13px #0F172A.
- Right-aligned count: Inter SemiBold 13px #0F172A + percentage Inter Regular 11px #64748B in parentheses.

Legend items:
- Green square "Concluídas" — "203 (58%)"
- Blue square "Em andamento" — "63 (18%)"
- Gray square "Não iniciadas" — "42 (12%)"
- Red square "Atrasadas" — "42 (12%)"

MINI PROGRESS BAR (full width, 6px height, border-radius 3px):
- Below legend, 12px margin-top.
- Segmented bar mirroring donut proportions: green 58%, blue 18%, gray 12%, red 12%.
- Label below bar: "84% das atividades concluídas ou em andamento" Inter Regular 11px #64748B centered.
```

---

## PROMPT 08 — Alunos que Precisam de Atenção

```
Design a white card showing a ranked list of students needing attention. Card 360px width on #F8FAFC background.

CARD HEADER:
- White (#FFFFFF), border-radius 12px, padding 20px 24px, shadow 0 1px 4px rgba(0,0,0,0.08).
- Title row: small alert-triangle outline icon 18px #EF4444, "Alunos que Precisam de Atenção" Inter SemiBold 16px #0F172A.
- Right: counter badge: "#7 alunos" in pill (#FEF2F2 bg, #EF4444 text, Inter Medium 12px, border-radius 20px, 24px height, 10px padding).

STUDENT LIST (5 items, 12px gap between each):
Each item is a row (56px height, border-bottom 1px #F1F5F9) with:
- LEFT: student avatar circle 36px. Initials in white Inter Bold 14px. Background color: #EF4444 for critical, #F59E0B for attention.
- CENTER BLOCK (flex column):
  - Name: Inter SemiBold 14px #0F172A.
  - Alert reason tag: small pill (height 20px, border-radius 10px, 8px padding, Inter Medium 11px). Colors depend on type.
  - Numeric detail: Inter Regular 12px #64748B (e.g., "3 atividades atrasadas").
- RIGHT: criticality badge pill (height 24px Inter Medium 12px): "Crítico" on #FEF2F2/#EF4444, "Atenção" on #FFFBEB/#F59E0B.

STUDENT DATA:
1. "Pedro Almeida" — avatar red — tag "Nota crítica" (#FEF2F2 bg, #EF4444 text) — "Média: 4.2" — badge "Crítico" red.
2. "Lucas Ferreira" — avatar amber — tag "Atividades atrasadas" (#FFFBEB, #F59E0B) — "3 atividades" — badge "Crítico" red.
3. "Carlos Mendes" — avatar red — tag "Progresso baixo" (#FEF2F2, #EF4444) — "Progresso: 28%" — badge "Crítico" red.
4. "Beatriz Ramos" — avatar amber — tag "Sem acesso recente" (#F8FAFC, #64748B) — "7 dias sem acesso" — badge "Atenção" amber.
5. "Rafael Costa" — avatar amber — tag "Atividades atrasadas" (#FFFBEB, #F59E0B) — "2 atividades" — badge "Atenção" amber.

FOOTER:
- Thin divider #F1F5F9.
- Full-width text button "Ver todos os alunos em risco →" Inter Medium 13px #2563EB, centered, 16px padding.
```

---

## PROMPT 09 — Impacto do Plano de Estudos no Desempenho

```
Design a white card showing the measurable impact of the study plan on student performance. Card 680px wide on #F8FAFC background.

CARD HEADER:
- White (#FFFFFF), border-radius 12px, padding 24px, shadow 0 1px 4px rgba(0,0,0,0.08).
- Title: "Impacto do Plano de Estudos no Desempenho" Inter SemiBold 16px #0F172A.
- Subtitle: "Alunos que seguiram ≥80% do plano vs. os que não seguiram" Inter Regular 13px #64748B.

HIGHLIGHT METRIC (full width, centered, 24px margin):
- Large stat box: background linear gradient left-to-right from #EFF6FF to #ECFDF5, border-radius 12px, padding 20px 32px.
- Left side: bold number "+23%" Inter Black 48px #10B981.
- Below the number: "de melhoria na média" Inter Regular 15px #0F172A.
- Below that: "nos alunos que seguiram 80% do plano" Inter Regular 13px #64748B.
- Right side: vertical divider #E2E8F0 1px.
- Right block with two comparison stats stacked:
  - "Seguiram o plano" label Inter Medium 12px #64748B. Value "8.1" Inter Bold 28px #10B981.
  - 12px gap.
  - "Não seguiram" label Inter Medium 12px #64748B. Value "6.3" Inter Bold 28px #EF4444.

COMPARISON BAR (below highlight):
- Label row: "Diferença de desempenho" Inter Medium 13px #0F172A left. "+1.8 pontos na média" Inter SemiBold 13px #10B981 right.
- Horizontal dual bar (full width, 12px height, border-radius 6px):
  - First segment: 81% width, fill #10B981 (represents 8.1 out of 10). Label inside: "Seguiram · 8.1".
  - Second segment below: separate bar, 63% width, fill #EF4444. Label: "Não seguiram · 6.3".
  - Both bars on #F1F5F9 background track.

FOOTNOTE:
- "Baseado em 21 alunos que seguiram ≥80% do plano neste período" Inter Regular 11px #94A3B8, italic, left aligned.
- Small lightbulb outline icon 12px #F59E0B preceding the text.
```

---

## PROMPT 10 — Painel de Insights Pedagógicos

```
Design a white card showing a list of automated pedagogical insights. Card 360px wide on #F8FAFC background.

CARD HEADER:
- White (#FFFFFF), border-radius 12px, padding 20px 24px, shadow 0 1px 4px rgba(0,0,0,0.08).
- Left: small lightbulb outline icon 18px #F59E0B. Title "Insights Pedagógicos" Inter SemiBold 16px #0F172A.
- Right: "Gerado agora" Inter Regular 11px #94A3B8 with a small clock outline icon 12px.

INSIGHT ITEMS (5 items, each with visual treatment):
Each item block (border-radius 8px, padding 12px 14px, margin-bottom 10px):

ITEM 1 — Alta urgência:
- Background: #FEF2F2. Left accent bar: 3px solid #EF4444, border-radius 2px, full height.
- Top row: "Alta" badge (pill 20px height, #EF4444 bg, white text Inter Medium 10px) + "INS-01" Inter Regular 10px #94A3B8 right.
- Insight text: "3 alunos não acessam a plataforma há mais de 7 dias." Inter Regular 13px #0F172A.
- Bottom row: small user-x outline icon 12px #EF4444 + action link "Ver alunos" Inter Medium 12px #2563EB right-aligned.

ITEM 2 — Alta urgência:
- Background: #FEF2F2. Red accent bar.
- "Alta" badge. Text: "A etapa 4 está com 40% de atraso médio na turma." 
- Icon: clock outline #EF4444. Link "Ver etapa".

ITEM 3 — Média urgência:
- Background: #FFFBEB. Left accent: 3px solid #F59E0B.
- "Média" badge (#F59E0B bg white text). Text: "Alunos com progresso >80% têm média 1.5 ponto acima da turma."
- Icon: trending-up outline #F59E0B. Link "Ver correlação".

ITEM 4 — Média urgência:
- Background: #FFFBEB. Amber accent bar.
- Text: "Taxa de conclusão caiu 15% vs. semana anterior."
- Link "Analisar".

ITEM 5 — Baixa urgência:
- Background: #F0FDF4. Left accent: 3px solid #10B981.
- "Baixa" badge (#10B981 bg white text). Text: "71% dos alunos concluíram a etapa 3. Considere avançar para etapa 4."
- Icon: check-circle outline #10B981. Link "Ver etapas".

FOOTER:
- Thin divider #F1F5F9. 
- Full-width text button "Ver todos os insights" Inter Medium 13px #2563EB, centered, 14px top padding.
- Small counter "6 insights ativos" Inter Regular 11px #64748B, right of button.
```

---

## PROMPT 11 — Modal de Perfil do Aluno

```
Design a modal overlay showing a student's complete academic profile. Modal 720px wide, centered on a dimmed #0F172A/40% overlay on the dashboard.

MODAL STRUCTURE:
- White (#FFFFFF) container, border-radius 16px, shadow 0 20px 60px rgba(0,0,0,0.18), padding 0.
- Top close button: × outline icon 20px #64748B, absolute top-right 20px, hover state: #0F172A.

MODAL HEADER SECTION (background linear gradient #EFF6FF to #F0FDF4, border-radius 16px 16px 0 0, padding 28px 32px):
- Left: large avatar circle 56px (#2563EB bg, white initials "MA" Inter Bold 20px).
- Right of avatar (16px gap):
  - Student name: "Maria Oliveira" Inter Bold 22px #0F172A.
  - Row: "Matrícula #2019" Inter Regular 13px #64748B · "3º Ano A" · "Matemática" (dot separators #CBD5E1).
  - Row of 3 stat pills (border 1px #E2E8F0, border-radius 20px, bg white, padding 4px 12px):
    - Green pill: "Progresso: 88%".
    - Blue pill: "Média: 8.2".
    - Green pill "Status: No prazo" with small check-circle icon.

MODAL BODY (padding 24px 32px, 2-column layout, 24px gap):

LEFT COLUMN (55% width):
- Section title "Histórico de Atividades" Inter SemiBold 14px #0F172A. 
- List of 5 activity rows (each 44px height, border-bottom 1px #F1F5F9):
  - Activity icon (circle outline 20px matching type), activity name Inter Regular 13px #0F172A, date Inter Regular 11px #64748B right, status badge (pill) far right.
  - Example rows: "Exercício Cap. 3" – "12 Nov" – "Concluída" green pill; "Vídeo Aula 4" – "15 Nov" – "Concluída"; "Prova Parcial" – "20 Nov" – "Atrasada" red; "Leitura Extra" – "22 Nov" – "Em andamento" blue; "Exercício Cap. 5" – "25 Nov" – "Não iniciada" gray.

RIGHT COLUMN (45% width):
- Section title "Desempenho por Avaliação" Inter SemiBold 14px #0F172A.
- Small bar chart: 4 vertical bars representing 4 evaluations. Bars color #2563EB, width 40px, rounded top 4px, on white bg. Above each bar: grade number Inter SemiBold 12px. Below: evaluation label Inter Regular 10px #64748B ("Prova 1", "Prova 2", "Trab.", "Prova 3"). A dashed horizontal red line at y=6.0 labeled "Mínimo" Inter Regular 10px #EF4444.
- Below chart: "Média geral: 8.2" Inter Medium 13px #0F172A + small trophy outline icon #F59E0B.

MODAL FOOTER (border-top 1px #F1F5F9, padding 16px 32px):
- Left: "Ver perfil completo" outline button (border 1px #2563EB, color #2563EB, border-radius 8px, height 36px, Inter Medium 13px).
- Right: "Fechar" filled button (#2563EB bg, white text, border-radius 8px, height 36px, Inter Medium 13px).
```

---

## PROMPT 12 — Tela de Login / Acesso

```
Design a clean split-screen login page for an educational platform called "EduDash" (subtitle: "Acompanhamento Pedagógico"). Desktop 1440px wide.

LEFT PANEL (50% width):
- Solid background: #2563EB.
- Centered vertically with flex column layout.
- Top: app logo — white square with rounded corners 48px, containing a small graduation cap icon in #2563EB, followed by "EduDash" Inter Bold 28px white, and "Acompanhamento Pedagógico" Inter Regular 14px #BFDBFE (blue-200) below.
- Large illustration below the logo: abstract minimalist art of geometric shapes (circles, lines) in #3B82F6 and #BFDBFE suggesting data visualization and education, centered, 280px × 280px.
- Below illustration: quote block "Dados claros, decisões melhores, alunos mais engajados." Inter Italic 18px white, max-width 320px, centered, line-height 1.6.
- Three small feature pills at the bottom (each: white/10% opacity bg, white text Inter Regular 12px, 28px height, 12px padding, border-radius 20px), with small icons: "📊 Dashboard em tempo real", "🎯 Insights automáticos", "👨‍🎓 Foco no aluno".

RIGHT PANEL (50% width):
- Background: #F8FAFC.
- Centered white card: 420px wide, border-radius 16px, padding 40px 48px, shadow 0 4px 24px rgba(0,0,0,0.08).
- Title: "Bem-vindo de volta" Inter Bold 26px #0F172A.
- Subtitle: "Acesse sua conta para continuar" Inter Regular 14px #64748B, margin-bottom 32px.

- Label "E-mail institucional" Inter Medium 13px #0F172A, margin-bottom 6px.
- Input field: full-width, height 44px, border 1px #E2E8F0, border-radius 8px, padding 0 14px, Inter Regular 14px placeholder "seu@email.edu.br" in #94A3B8. Left inside: small mail outline icon 16px #94A3B8.

- Label "Senha" Inter Medium 13px #0F172A, margin-bottom 6px (20px margin-top).
- Input: height 44px, border 1px #E2E8F0, border-radius 8px, dots password placeholder. Right inside: eye-off outline icon 16px #94A3B8 (toggle visibility).

- Row: small checkbox (unchecked) + "Lembrar de mim" Inter Regular 13px #64748B. Right-aligned: "Esqueci minha senha" Inter Regular 13px #2563EB (underline).

- Submit button: full-width, height 48px, background #2563EB, border-radius 10px, "Entrar" Inter SemiBold 16px white, small arrow-right icon 18px white right of text. Shadow: 0 4px 12px rgba(37,99,235,0.3).

- Divider: thin #E2E8F0 line with "ou" Inter Regular 12px #94A3B8 centered over it.

- Google SSO button: full-width, height 44px, border 1.5px #E2E8F0, border-radius 10px, white bg, centered content: Google color icon 20px + "Entrar com Google" Inter Medium 14px #0F172A.

- Footer: "Precisa de acesso? " Inter Regular 13px #64748B + "Fale com a coordenação" Inter Medium 13px #2563EB.
```

---

## Como usar estes prompts no Google Stitch

1. Acesse o Google Stitch em [stitch.withgoogle.com](https://stitch.withgoogle.com).
2. Clique em **"New design"** ou **"Generate UI"**.
3. Cole o conteúdo do bloco de código de um dos prompts acima no campo de entrada.
4. Itere com prompts de refinamento como:
   - `"Adjust the color of the KPI card for delayed students to be more prominent"`
   - `"Make the sidebar narrower and the main content wider"`
   - `"Change the table row height to feel more compact"`

## Ordem sugerida de geração

| Ordem | Prompt | Motivo |
|---|---|---|
| 1º | PROMPT 01 | Valida o layout geral antes de detalhar seções |
| 2º | PROMPT 06 | Tabela de alunos é o componente mais crítico |
| 3º | PROMPT 08 | Alunos em atenção — segundo componente mais usado |
| 4º | PROMPT 03 | Progresso por etapa — completa a visão da dobra |
| 5º | PROMPT 07 | Donut chart de atividades |
| 6º | PROMPT 04 | Gráfico de correlação |
| 7º | PROMPT 10 | Insights — valida a seção analítica |
| 8º | PROMPT 11 | Modal de perfil |
| 9º | PROMPT 12 | Tela de login |
| 10º | PROMPT 02, 05, 09 | Componentes de apoio |
