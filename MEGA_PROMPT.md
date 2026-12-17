# Mega prompt — MatchCV ATS

Crie uma aplicação web responsiva chamada **MatchCV ATS**, em português do Brasil, para ajudar pessoas candidatas a comparar o próprio currículo com a descrição de uma vaga e preparar uma apresentação mais clara para sistemas de triagem ATS (*Applicant Tracking Systems*).

## Objetivo e regra central

A aplicação deve permitir que a pessoa cole a descrição da vaga e o conteúdo do currículo. Em seguida, deve apresentar uma estimativa de compatibilidade, as palavras-chave encontradas, os termos que não foram identificados e uma versão organizada do currículo que possa ser revisada e exportada.

**Regra inegociável:** melhorar a apresentação das informações, mas nunca inventar experiências profissionais, resultados, competências, formações, certificações, datas, empresas ou qualquer informação que a pessoa não tenha fornecido. Termos ausentes devem ser exibidos como pontos para revisão e nunca inseridos automaticamente como se fossem competências verdadeiras.

## Público e linguagem

- Público: pessoas em busca de estágio, primeiro emprego ou recolocação profissional.
- Idioma: português do Brasil.
- Tom: acolhedor, objetivo, profissional e sem promessas de contratação.
- Não afirmar que a pontuação representa o algoritmo real de uma empresa ou garante aprovação em uma seleção.

## Design system e identidade visual

Utilize o design system **shadcn/ui** como referência para componentes, hierarquia, estados de foco, campos, botões, cards, badges e mensagens. Use uma interface limpa, contemporânea, acessível e com bastante espaço em branco.

Paleta:
- Roxo principal: `#6656DF`.
- Roxo escuro: `#5142C7`.
- Fundo: `#F7F8FC`.
- Superfície dos cards: `#FFFFFF`.
- Texto principal: `#202238`.
- Texto secundário: `#777B91`.
- Azul auxiliar: `#EAF3FF`.
- Verde de sucesso: `#168B66`.
- Laranja suave para alertas: `#C66B4F`.
- Bordas: `#E8E9F1`.

Use tipografia legível, cantos arredondados discretos, sombras suaves e estados de foco visíveis. A interface deve se adaptar a desktop, tablet e celular.

## Estrutura de telas e fluxo

### 1. Cabeçalho e apresentação

- Marca MatchCV ATS.
- Navegação para “Como funciona” e “Analisar currículo”.
- Chamada principal: “Seu currículo e a vaga. Mais alinhados.”
- Explicação breve: comparar requisitos, descobrir palavras-chave e organizar o texto.
- CTA para iniciar a análise.
- Aviso de privacidade que explique onde os textos são processados.

### 2. Como funciona

Apresentar três passos: adicionar a vaga, comparar os textos e revisar/exportar o currículo.

### 3. Área de análise

Exibir dois campos de texto grandes e identificados:
- Descrição da vaga, incluindo responsabilidades e requisitos.
- Currículo da pessoa candidata.

Os dois campos são obrigatórios. Incluir contador de caracteres, orientações, validação e botão “Analisar compatibilidade”. Incluir um exemplo demonstrativo que possa preencher os campos.

### 4. Resultado da análise

Apresentar:
- Uma pontuação percentual de compatibilidade estimada.
- Quantidade de termos analisados, encontrados e não identificados.
- Lista visual de palavras-chave encontradas.
- Lista visual de palavras-chave não identificadas.
- Texto explicativo sobre o significado e os limites da pontuação.

Se a solução usar uma heurística simples, deixar isso explícito na interface: o índice não corresponde ao resultado de um ATS real. Não apresentar precisão científica ou prometer aprovação.

### 5. Currículo organizado

Gerar uma versão de texto clara e compatível com leitura simples, preservando fielmente as informações fornecidas. Permitir edição manual antes da exportação. Disponibilizar copiar, baixar em `.txt` e imprimir/salvar como PDF pelo navegador.

Se não houver informação suficiente para uma reescrita segura, limitar-se à padronização de espaços, linhas e estrutura. Não completar lacunas com suposições. Termos ausentes devem continuar apenas como sugestões para revisão e nunca ser adicionados automaticamente ao currículo.

## Lógica funcional mínima

1. Ler os dois textos.
2. Normalizar acentos e caixa das letras para comparar termos.
3. Extrair palavras relevantes da vaga, removendo palavras comuns.
4. Comparar os termos com o conteúdo do currículo.
5. Calcular uma pontuação transparente pela proporção de termos encontrados.
6. Mostrar termos encontrados e não identificados.
7. Organizar o conteúdo do currículo sem inventar fatos.
8. Permitir revisar e exportar o resultado.

Se a primeira versão não possuir backend, realizar a análise localmente no navegador e informar isso à pessoa usuária. Não simular integração com IA ou com bancos de dados que não existam.

## Acessibilidade e experiência

- Associar rótulos aos campos.
- Permitir navegação por teclado.
- Garantir contraste adequado.
- Exibir mensagens claras de validação e retorno das ações.
- Não depender apenas de cores para diferenciar resultados.
- Exibir estados vazios e de carregamento quando aplicável.

## Critérios de aceitação

- A pessoa consegue inserir vaga e currículo.
- A análise identifica termos encontrados e não identificados.
- A pontuação é calculada a partir de uma regra documentada.
- A versão organizada pode ser revisada e exportada.
- A aplicação não inventa informações nem adiciona palavras ausentes como qualificações.
- O layout é responsivo e em português do Brasil.
- As limitações da análise são apresentadas de forma transparente.
