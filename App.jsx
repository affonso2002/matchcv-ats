import { useMemo, useState } from 'react';

const STOPWORDS = new Set(`
  a as o os um uma uns umas de da do das dos em no na nos nas por para com sem sob sobre
  e ou mas que se sua seu suas seus ao aos à às como mais menos muito muita muitos muitas
  ser estar ter tem tendo foi são será serão pode podem poderá deverá devem experiência
  conhecimento conhecimentos habilidade habilidades capacidade perfil profissional profissionais
  atividades atividade responsabilidades responsabilidade requisitos requisito desejável desejáveis
  diferencial diferenciais vaga oportunidade empresa equipe time trabalho trabalhar atuação atuar
  anos ano ensino superior completo cursando necessário necessária necessário aqui buscamos busca
  pessoa candidato candidata área setor foco forte boa bom excelente principais entre através
  além desde durante conforme incluindo conhecimento em
`.trim().split(/\s+/));

const SAMPLE_JOB = `Vaga: Analista de Dados Júnior\n\nResponsabilidades:\n- Criar relatórios e dashboards para apoiar decisões do negócio.\n- Realizar análise de dados e consultas em bancos de dados.\n- Trabalhar com SQL, Excel e Power BI.\n- Apoiar a equipe em projetos de melhoria de processos.\n\nRequisitos:\n- Conhecimento em SQL e Excel.\n- Noções de Power BI e visualização de dados.\n- Boa comunicação e pensamento analítico.\n- Capacidade de organização e trabalho em equipe.`;

const SAMPLE_RESUME = `MARIA OLIVEIRA\nAnalista em formação\n\nOBJETIVO\nAtuar na área de análise de dados, contribuindo com organização de informações e elaboração de relatórios.\n\nFORMAÇÃO\nTecnologia em Análise e Desenvolvimento de Sistemas — cursando\n\nPROJETOS ACADÊMICOS\n- Desenvolvimento de relatórios utilizando Excel.\n- Projeto acadêmico com consultas SQL em banco de dados.\n- Organização e análise de informações para apresentação de resultados.\n\nCOMPETÊNCIAS\nExcel, SQL básico, comunicação, organização e trabalho em equipe.`;

function normalize(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractKeywords(jobText) {
  const words = normalize(jobText).match(/[a-z0-9+#.]{2,}/g) || [];
  const frequency = new Map();

  words.forEach((word) => {
    if (STOPWORDS.has(word) || (word.length < 3 && !['sql', 'ux', 'rh', 'ia', 'bi'].includes(word))) return;
    frequency.set(word, (frequency.get(word) || 0) + 1);
  });

  return [...frequency.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], 'pt-BR'))
    .slice(0, 18)
    .map(([word]) => word);
}

function analyzeTexts(jobText, resumeText) {
  const keywords = extractKeywords(jobText);
  const normalizedResume = ` ${normalize(resumeText)} `;
  const found = keywords.filter((word) => normalizedResume.includes(` ${word} `));
  const missing = keywords.filter((word) => !normalizedResume.includes(word));
  const score = keywords.length ? Math.round((found.length / keywords.length) * 100) : 0;

  return { keywords, found, missing, score };
}

function makeAtsVersion(text) {
  // A limpeza é deliberadamente conservadora: preserva as informações e não cria conteúdo.
  return text
    .normalize('NFC')
    .replace(/\r\n?/g, '\n')
    .replace(/[\t ]+/g, ' ')
    .split('\n')
    .map((line) => line.trim())
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function prettyKeyword(word) {
  const acronyms = new Set(['sql', 'ux', 'rh', 'ia', 'api', 'bi', 'excel']);
  return acronyms.has(word) ? word.toUpperCase() : word.charAt(0).toUpperCase() + word.slice(1);
}

function App() {
  const [jobText, setJobText] = useState('');
  const [resumeText, setResumeText] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [atsResume, setAtsResume] = useState('');
  const [notice, setNotice] = useState('');

  const readyToAnalyze = jobText.trim().length >= 30 && resumeText.trim().length >= 30;
  const metrics = useMemo(() => {
    if (!analysis) return null;
    return [
      { label: 'Palavras analisadas', value: analysis.keywords.length },
      { label: 'Encontradas', value: analysis.found.length },
      { label: 'Ainda não identificadas', value: analysis.missing.length },
    ];
  }, [analysis]);

  function runAnalysis() {
    if (!readyToAnalyze) {
      setNotice('Cole a descrição da vaga e o currículo (com pelo menos 30 caracteres em cada campo).');
      return;
    }
    const result = analyzeTexts(jobText, resumeText);
    setAnalysis(result);
    setAtsResume(makeAtsVersion(resumeText));
    setNotice('Análise concluída. Revise os resultados antes de usar a versão ajustada.');
    window.setTimeout(() => setNotice(''), 5000);
  }

  function loadExample() {
    setJobText(SAMPLE_JOB);
    setResumeText(SAMPLE_RESUME);
    setAnalysis(null);
    setAtsResume('');
    setNotice('Exemplo carregado. Clique em “Analisar compatibilidade” para testar.');
  }

  async function copyResume() {
    try {
      await navigator.clipboard.writeText(atsResume);
      setNotice('Versão do currículo copiada.');
    } catch {
      setNotice('Não foi possível copiar automaticamente. Selecione o texto e copie manualmente.');
    }
  }

  function downloadResume() {
    const blob = new Blob([atsResume], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'curriculo-ats-friendly.txt';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
    setNotice('Arquivo .txt gerado.');
  }

  function printResume() {
    window.print();
  }

  return (
    <div className="app-shell">
      <header className="topbar no-print">
        <a className="brand" href="#inicio" aria-label="MatchCV ATS início">
          <span className="brand-mark">M</span>
          <span>match<span className="brand-accent">cv</span></span>
          <span className="brand-tag">ATS</span>
        </a>
        <nav className="top-links" aria-label="Navegação principal">
          <a href="#como-funciona">Como funciona</a>
          <a href="#analise">Analisar currículo</a>
        </nav>
        <a className="top-cta" href="#analise">Começar análise <span aria-hidden="true">↗</span></a>
      </header>

      <main id="inicio">
        <section className="hero no-print">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> PREPARE-SE PARA A PRÓXIMA OPORTUNIDADE</div>
            <h1>Seu currículo e a vaga.<br /><span>Mais alinhados.</span></h1>
            <p className="hero-description">Compare requisitos, descubra palavras-chave importantes e organize seu currículo para uma leitura mais clara pelos sistemas ATS.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#analise">Analisar meu currículo <span aria-hidden="true">→</span></a>
              <a className="text-link" href="#como-funciona">Entenda como funciona</a>
            </div>
            <div className="trust-note"><span className="shield">✓</span> Seus textos são analisados localmente neste navegador.</div>
          </div>
          <div className="hero-visual" aria-label="Ilustração de análise de compatibilidade">
            <div className="visual-glow" />
            <div className="floating-label label-top"><span className="label-icon">✳</span> Análise de compatibilidade</div>
            <div className="match-card">
              <div className="match-card-top"><span>RESULTADO DA ANÁLISE</span><span className="live-dot" /></div>
              <div className="match-score"><strong>82</strong><span>%</span></div>
              <div className="match-caption">Compatibilidade estimada</div>
              <div className="progress-track"><span style={{ width: '82%' }} /></div>
              <div className="match-divider" />
              <div className="keyword-line"><span className="keyword-check">✓</span><span>Palavras-chave encontradas</span><strong>12</strong></div>
              <div className="keyword-line"><span className="keyword-miss">+</span><span>Termos para revisar</span><strong>3</strong></div>
            </div>
            <div className="floating-label label-bottom"><span className="sparkle">✦</span> Mais clareza. Mais estratégia.</div>
            <div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" />
          </div>
        </section>

        <section className="steps-section no-print" id="como-funciona">
          <div className="section-heading">
            <span className="section-kicker">SIMPLES E DIRETO</span>
            <h2>Da descrição da vaga a um currículo mais preparado.</h2>
          </div>
          <div className="steps-grid">
            <article className="step-card"><span className="step-number">01</span><div className="step-icon icon-violet">▤</div><h3>Adicione a vaga</h3><p>Cole a descrição da oportunidade e identifique os requisitos que merecem atenção.</p></article>
            <article className="step-card"><span className="step-number">02</span><div className="step-icon icon-blue">⌕</div><h3>Compare os textos</h3><p>Veja uma estimativa de compatibilidade e as palavras-chave encontradas ou ausentes.</p></article>
            <article className="step-card"><span className="step-number">03</span><div className="step-icon icon-green">↗</div><h3>Revise e exporte</h3><p>Organize seu currículo em texto limpo e exporte para revisar antes de se candidatar.</p></article>
          </div>
        </section>

        <section className="workspace-section no-print" id="analise">
          <div className="workspace-heading">
            <div><span className="section-kicker">FERRAMENTA DE ANÁLISE</span><h2>Vamos comparar?</h2><p>Preencha os dois campos para começar. Não precisa enviar arquivos.</p></div>
            <button className="button button-ghost" onClick={loadExample} type="button"><span>✦</span> Carregar exemplo</button>
          </div>

          <div className="input-grid">
            <div className="input-card">
              <div className="input-title"><span className="input-icon vacancy-icon">▤</span><div><h3>Descrição da vaga</h3><p>O que a empresa está procurando?</p></div><span className="required-pill">OBRIGATÓRIO</span></div>
              <textarea value={jobText} onChange={(event) => setJobText(event.target.value)} placeholder="Cole aqui a descrição completa da vaga, incluindo responsabilidades e requisitos..." aria-label="Descrição da vaga" />
              <div className="field-footer"><span>Inclua requisitos e qualificações.</span><span>{jobText.length} caracteres</span></div>
            </div>
            <div className="input-card">
              <div className="input-title"><span className="input-icon resume-icon">▧</span><div><h3>Seu currículo</h3><p>Conte sua trajetória profissional.</p></div><span className="required-pill">OBRIGATÓRIO</span></div>
              <textarea value={resumeText} onChange={(event) => setResumeText(event.target.value)} placeholder="Cole aqui o conteúdo do seu currículo, com experiências, formação e competências..." aria-label="Conteúdo do currículo" />
              <div className="field-footer"><span>Use o conteúdo atual do seu currículo.</span><span>{resumeText.length} caracteres</span></div>
            </div>
          </div>
          <div className="analyze-row"><div className="privacy-copy"><span className="privacy-lock">◈</span> Seus dados não são enviados para um servidor.</div><button className="button button-primary analyze-button" onClick={runAnalysis} disabled={!readyToAnalyze} type="button">Analisar compatibilidade <span aria-hidden="true">→</span></button></div>
          {notice && <div className="notice" role="status">{notice}</div>}
        </section>

        {analysis && (
          <section className="results-section" id="resultados">
            <div className="results-heading"><div><span className="section-kicker">RESULTADO</span><h2>Sua análise de compatibilidade</h2><p>Uma leitura inicial baseada na presença de termos da vaga no texto do currículo.</p></div><button type="button" className="button button-ghost no-print" onClick={() => { setAnalysis(null); setAtsResume(''); }}>Nova análise</button></div>
            <div className="results-grid">
              <div className="score-card">
                <div className="score-title">ÍNDICE DE COMPATIBILIDADE <span className="info-dot" title="Estimativa lexical, não representa a pontuação de um ATS real.">i</span></div>
                <div className="score-number">{analysis.score}<span>%</span></div>
                <div className="score-track"><span style={{ width: `${analysis.score}%` }} /></div>
                <p>{analysis.score >= 75 ? 'Boa correspondência de termos. Revise os pontos que faltam.' : analysis.score >= 45 ? 'Há pontos em comum e oportunidades de melhorar a apresentação.' : 'Poucos termos coincidem. Confira os requisitos e o conteúdo do currículo.'}</p>
                <div className="score-foot">Estimativa calculada a partir das palavras-chave identificadas.</div>
              </div>
              <div className="metrics-card">
                {metrics.map((metric) => <div className="metric" key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}
              </div>
            </div>
            <div className="keywords-grid">
              <div className="keyword-card found-card"><div className="keyword-card-heading"><span className="status-symbol found-symbol">✓</span><div><h3>Encontradas no currículo</h3><p>Termos identificados nos textos.</p></div><span className="count-pill found-count">{analysis.found.length}</span></div><div className="chips">{analysis.found.length ? analysis.found.map((word) => <span className="chip chip-found" key={word}>{prettyKeyword(word)}</span>) : <span className="empty-copy">Nenhuma palavra-chave identificada.</span>}</div></div>
              <div className="keyword-card missing-card"><div className="keyword-card-heading"><span className="status-symbol missing-symbol">+</span><div><h3>Não identificadas</h3><p>Confira se fazem parte da sua experiência.</p></div><span className="count-pill missing-count">{analysis.missing.length}</span></div><div className="chips">{analysis.missing.length ? analysis.missing.map((word) => <span className="chip chip-missing" key={word}>{prettyKeyword(word)}</span>) : <span className="empty-copy">Todos os termos analisados apareceram no currículo.</span>}</div></div>
            </div>
            <div className="honesty-note"><span>!</span><p><strong>Importante:</strong> uma palavra ausente não significa que você não tenha aquela competência. Inclua-a no currículo somente se ela representar uma habilidade ou experiência verdadeira. O MatchCV não inventa qualificações.</p></div>

            <div className="resume-output-card" id="curriculo-ajustado">
              <div className="output-heading"><div><span className="section-kicker">PRÓXIMO PASSO</span><h2>Versão organizada do currículo</h2><p>O texto original foi preservado e recebeu apenas ajustes de espaçamento e quebras de linha.</p></div><span className="ready-tag"><span /> PRONTO PARA REVISÃO</span></div>
              <textarea className="output-textarea" value={atsResume} onChange={(event) => setAtsResume(event.target.value)} aria-label="Versão organizada do currículo" />
              <div className="output-actions no-print"><div className="output-assurance">✓ Nenhuma experiência, habilidade ou formação foi adicionada.</div><div className="button-group"><button className="button button-ghost" type="button" onClick={copyResume}>Copiar texto</button><button className="button button-ghost" type="button" onClick={downloadResume}>Baixar .txt</button><button className="button button-primary" type="button" onClick={printResume}>Exportar / PDF <span aria-hidden="true">↓</span></button></div></div>
              <div className="print-only print-title">{atsResume}</div>
            </div>
          </section>
        )}
      </main>

      <footer className="footer no-print"><div className="footer-brand"><span className="brand-mark">M</span><span>match<span className="brand-accent">cv</span></span></div><p>Uma apresentação mais clara começa com informações verdadeiras.</p><span className="footer-copy">© 2026 MatchCV ATS · Projeto educacional</span></footer>
    </div>
  );
}

export default App;
