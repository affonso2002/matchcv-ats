# MatchCV ATS

**Compare seu currículo com uma vaga, identifique palavras-chave e prepare uma versão mais clara para leitura por sistemas ATS.**

O MatchCV ATS é uma aplicação web educacional desenvolvida para o desafio da DIO. A pessoa cola a descrição de uma vaga e o conteúdo do próprio currículo; a aplicação calcula uma estimativa de compatibilidade textual, mostra palavras-chave encontradas e não identificadas e oferece uma versão com formatação de texto padronizada para revisão e exportação.

> **Princípio do projeto:** melhorar a forma de apresentar informações verdadeiras, sem inventar experiências, competências, cursos, resultados ou datas.

## Problema que a aplicação resolve

Muitas empresas utilizam sistemas ATS (*Applicant Tracking Systems*) para organizar e fazer uma triagem inicial de currículos. Quando o currículo não apresenta com clareza termos relacionados aos requisitos da oportunidade, algumas informações relevantes podem ficar menos evidentes. O MatchCV ajuda a pessoa candidata a comparar os dois textos e perceber quais pontos merecem revisão antes de enviar a candidatura.

## Funcionalidades

- Campo para colar a descrição da vaga.
- Campo para colar o currículo.
- Cálculo de uma pontuação estimada de compatibilidade textual.
- Listagem de palavras-chave encontradas no currículo e de termos não identificados.
- Geração de uma versão de texto com espaços e quebras de linha padronizados.
- Edição manual da versão organizada antes da exportação.
- Cópia do texto, download em `.txt` e impressão ou salvamento em PDF pelo navegador.
- Exemplo preenchido para testar o fluxo.
- Interface responsiva para computador e dispositivos móveis.

## Como a análise funciona

1. A pessoa cola a descrição da vaga e o currículo.
2. O navegador normaliza os textos, desconsiderando diferenças entre letras maiúsculas e minúsculas e acentos.
3. O sistema identifica palavras relevantes na descrição da vaga, remove uma lista de termos muito comuns e seleciona até 18 palavras para comparação.
4. Cada termo é procurado no texto do currículo. A pontuação é calculada pela proporção de termos identificados em relação ao total analisado.
5. A interface separa os termos encontrados dos não identificados.
6. O currículo original passa por uma padronização conservadora de espaços e quebras de linha. A pessoa pode revisar e editar o resultado e exportá-lo.

### Limitações importantes

A pontuação é uma **heurística simples de correspondência textual**, não a pontuação de um ATS real e nem uma previsão de aprovação em processo seletivo. A versão atual não utiliza inteligência artificial generativa, não interpreta o contexto semântico e não envia os textos para uma API. O processamento é feito no navegador. Uma palavra não identificada pode estar descrita no currículo com outro termo; por isso, os resultados devem ser revisados por uma pessoa.

A ferramenta não inclui automaticamente palavras ausentes no currículo. A pessoa só deve acrescentar um termo quando ele representar uma competência ou experiência que realmente possui.

## Tecnologias utilizadas

- React 18 com componentes funcionais e hooks (`useState` e `useMemo`).
- Vite para desenvolvimento e geração da versão de produção.
- CSS responsivo, com linguagem visual inspirada no design system shadcn/ui.
- Paleta: roxo `#6656DF`, azul claro `#EAF3FF`, verde `#168B66`, fundo `#F7F8FC` e texto `#202238`.

## Como executar localmente

**Pré-requisito:** Node.js 18 ou superior e npm.

```bash
npm install
npm run dev
```

Abra no navegador o endereço local informado pelo Vite (normalmente `http://localhost:5173`).

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

Os arquivos finais serão gerados na pasta `dist/`.

## Mega prompt utilizado

O prompt completo que orientou a estrutura e as funcionalidades está em [`docs/MEGA_PROMPT.md`](docs/MEGA_PROMPT.md).

## Evolução do prompt e refinamentos

A ideia inicial solicitava apenas dois campos de texto e uma comparação de palavras-chave. Durante a definição da versão final, o escopo foi detalhado para incluir:

- Uma experiência dividida em apresentação, explicação do fluxo, entrada dos textos e resultados.
- Pontuação estimada, lista de termos encontrados e lista de termos não identificados.
- Uma etapa de revisão e exportação do currículo em texto, `.txt` e PDF via impressão do navegador.
- Um exemplo preenchido para facilitar a demonstração.
- Avisos claros sobre a natureza estimada da pontuação e a necessidade de validar termos antes de incluí-los.
- Uma regra explícita para preservar a veracidade do currículo e não fabricar qualificações.

Esses refinamentos fazem parte da especificação e do código entregue. Caso a aplicação seja novamente gerada ou modificada no Lovable, registre no README os ajustes que você efetivamente solicitar e validar na plataforma.

## Publicação

- **Aplicação publicada:** preencher depois de publicar no Lovable ou em outro serviço de hospedagem.
- **Repositório GitHub:** `https://github.com/SEU_USUARIO/matchcv-ats` (substitua `SEU_USUARIO` pelo seu usuário e confirme que o repositório foi criado).

Este pacote ainda não contém um endereço público de publicação. Não informe um link até que a aplicação esteja publicada e acessível.

## Estrutura do projeto

```text
matchcv-ats/
├── docs/
│   └── MEGA_PROMPT.md
├── src/
│   ├── App.jsx
│   ├── main.jsx
│   └── styles.css
├── .gitignore
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

## Privacidade e segurança

A análise desta versão é executada no próprio navegador e não requer cadastro, chave de API ou senha. Não há arquivo `.env` nem credenciais no projeto. Mesmo assim, evite inserir dados pessoais sensíveis em demonstrações públicas e não publique currículos reais de terceiros.

## Contexto acadêmico

Projeto desenvolvido como prática de construção de produto web com apoio de IA generativa, dentro do desafio da DIO sobre análise de currículos e compatibilidade com vagas em sistemas ATS.
