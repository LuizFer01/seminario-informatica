/*
 * Banco de respostas do assistente End (parte 1: temas base).
 * A parte 2 fica em dados_extra.js e entra na mesma lista.
 *
 * Como editar:
 *  chaves:   palavras que ativam a resposta (sem acento e em minúsculas).
 *  resumo:   texto inicial, mostrado sempre.
 *  detalhes: texto extra, mostrado ao clicar em "Ler mais" (HTML permitido).
 *  aviso:    (opcional) cuidado ao interpretar a resposta.
 *  fontes:   links usados. Toda informação precisa de fonte.
 *
 * Regra do projeto: nenhum texto visível usa o símbolo de hífen.
 * Dados e projeções mudam: confira sempre a fonte.
 */

const DATA_CONSULTA = '12/2026';

const CATEGORIAS = [
    { id: 'sobre', nome: 'O projeto' },
    { id: 'base',  nome: 'Fundamentos' },
    { id: 'leis',  nome: 'Leis, ética e regulação' },
    { id: 'seg',   nome: 'Segurança e riscos' },
    { id: 'tec',   nome: 'Tecnologia por trás' },
    { id: 'apl',   nome: 'Aplicações e impactos' },
    { id: 'ferr',  nome: 'Ferramentas de IA' }
];

// Reserva de sugestões: a cada vez, o End mostra apenas algumas, escolhidas ao acaso.
const SUGESTOES = ['O que é IA?', 'LGPD', 'Deepfake', 'Machine Learning', 'Prompt', 'Alucinação', 'Gemini', 'Llama', 'Copilot',
    'Claude', 'Qual a melhor IA?', 'AI Act', 'DeepSeek', 'Tokens', 'Viés algorítmico', 'Prompt injection', 'Carros autônomos',
    'Consumo de energia', 'ECA Digital', 'Transformers', 'AlphaFold', 'Futuro do trabalho',
    'Mitos sobre IA', 'Golpe de voz clonada', 'Deep Blue', 'Arte e autoria', 'Wimbledon', 'Temperatura', 'Fine tuning', 'IA no Judiciário'];

// Fontes reutilizadas em mais de uma resposta.
const F = {
    britannica:  { t: 'Britannica: História da inteligência artificial', u: 'https://www.britannica.com/science/history-of-artificial-intelligence' },
    dartmouth:   { t: 'Dartmouth: A expressão “inteligência artificial” nasce em 1956', u: 'https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth' },
    ibmAiMl:     { t: 'IBM: IA, machine learning, deep learning e redes neurais', u: 'https://ibm.com/think/topics/ai-vs-machine-learning-vs-deep-learning-vs-neural-networks' },
    ibmGen:      { t: 'IBM: O que é IA generativa (atualizado em out/2026)', u: 'https://www.ibm.com/think/topics/generative-ai' },
    promptDocs:  { t: 'Anthropic: Boas práticas de prompt (documentação)', u: 'https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/be-clear-and-direct' },
    techtarget:  { t: 'TechTarget: O que são alucinações de IA e por que são um problema (out/2024)', u: 'https://www.techtarget.com/WhatIs/definition/AI-hallucination' },
    stack:       { t: 'Stack Overflow: Pesquisa com desenvolvedores 2025 (seção de IA)', u: 'https://survey.stackoverflow.co/2025/ai' },
    unescoEtica: { t: 'UNESCO: Recomendação sobre a Ética da Inteligência Artificial', u: 'https://www.unesco.org/en/artificial-intelligence/recommendation-ethics' },
    lgpd:        { t: 'Planalto: Lei nº 13.709/2018 (LGPD)', u: 'https://planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13709.htm' },
    pl2338:      { t: 'Congresso Nacional: PL 2338/2023', u: 'https://www.congressonacional.leg.br/materias/materias-bicamerais/-/ver/pl-2338-2023' },
    mobiletime:  { t: 'Mobile Time: Marco da IA ganha força para ser votado no fim do ano (24/08/2026)', u: 'https://www.mobiletime.com.br/noticias/24/08/2026/marco-ia-voto-fim-do-ano/' },
    opovo:       { t: 'O Povo: IA nas Eleições 2026, o que é proibido, prazos e multas (25/07/2026)', u: 'https://www.opovo.com.br/noticias/politica/eleicoes/2026/07/25/ia-nas-eleicoes-2026-saiba-o-que-e-proibido-prazos-e-multas.html' },
    ibmBreach:   { t: 'IBM: Relatório Cost of a Data Breach 2026', u: 'https://www.ibm.com/reports/data-breach' },
    aiSafety:    { t: 'Governo da Austrália: Relatório Internacional de Segurança da IA 2026', u: 'https://www.industry.gov.au/publications/international-ai-safety-report-2026' },
    cais:        { t: 'Center for AI Safety: Declaração sobre o risco da IA (30/05/2023)', u: 'https://www.safe.ai/work/press-release-ai-risk' },
    nvidia:      { t: 'NVIDIA: Por que as GPUs são ótimas para IA (dez/2023)', u: 'https://blogs.nvidia.com/blog/why-gpus-are-great-for-ai' },
    gcloud:      { t: 'Google Cloud: O que é computação em nuvem', u: 'https://cloud.google.com/learn/what-is-cloud-computing' },
    ibmEdge:     { t: 'IBM: O que é Edge AI (atualizado em abr/2026)', u: 'https://ibm.com/think/topics/edge-ai' },
    ibmVision:   { t: 'IBM: O que é visão computacional (set/2025)', u: 'https://www.ibm.com/think/topics/computer-vision' },
    ibmOcr:      { t: 'IBM: O que é reconhecimento óptico de caracteres, OCR (abr/2024)', u: 'https://www.ibm.com/topics/optical-character-recognition' },
    iea:         { t: 'IEA: Energia e IA, demanda de energia da IA', u: 'https://iea.org/reports/energy-and-ai/energy-demand-from-ai' },
    agua:        { t: 'Li, Yang, Islam e Ren: Tornando a IA menos “sedenta” (arXiv, rev. mar/2025)', u: 'https://arxiv.org/abs/2304.03271' },
    getty:       { t: 'DLA Piper: Getty Images contra Stability AI, a decisão da Alta Corte do Reino Unido (nov/2025)', u: 'https://www.dlapiper.com/en-ae/insights/publications/2025/11/getty-images-v-stability-ai-the-uk-high-court-decision-offers-guidance-but-critical-questions-on-ai' },
    tcLlama:     { t: 'TechCrunch: Meta Llama, tudo o que você precisa saber (out/2025)', u: 'https://techcrunch.com/2025/10/06/meta-llama-everything-you-need-to-know-about-the-open-generative-ai-model/' },
    ibmAgent:    { t: 'IBM: O que é IA agêntica (fev/2025)', u: 'https://www.ibm.com/think/topics/agentic-ai' },
    ibmRag:      { t: 'IBM: O que é RAG, geração aumentada por recuperação (atualizado em out/2026)', u: 'https://www.ibm.com/topics/retrieval-augmented-generation' },
    unEducacao:  { t: 'ONU News: UNESCO e a IA generativa na educação (07/09/2023)', u: 'https://news.un.org/en/story/2023/09/1140477' },
    oms:         { t: 'OMS: Orientações sobre grandes modelos multimodais na saúde (18/01/2024)', u: 'https://www.who.int/news/item/18-01-2024-who-releases-ai-ethics-and-governance-guidance-for-large-multi-modal-models' },
    wef:         { t: 'Fórum Econômico Mundial: Relatório Future of Jobs 2025 (jan/2025)', u: 'https://www.weforum.org/press/2025/01/future-of-jobs-report-2025-78-million-new-job-opportunities-by-2030-but-urgent-upskilling-needed-to-prepare-workforces/' },
    itu:         { t: 'ITU: Cidades inteligentes e sustentáveis (atualizado em out/2026)', u: 'https://www.itu.int/en/mediacentre/backgrounders/Pages/smart-sustainable-cities.aspx' },
    gdc:         { t: 'GDC: Estado da indústria de jogos 2026', u: 'https://gdconf.com/article/gdc-2026-state-of-the-game-industry-reveals-impact-of-layoffs-generative-ai-and-more/' },
    ibmManut:    { t: 'IBM: O que é manutenção preditiva (atualizado em jun/2026)', u: 'https://www.ibm.com/think/topics/predictive-maintenance' },
    gemini:      { t: 'Google: Uma nova era de inteligência com o Gemini 3 (18/11/2025)', u: 'https://blog.google/products/gemini/gemini-3/' },
    msCopilot:   { t: 'Microsoft Learn: Visão geral do Microsoft 365 Copilot (atualizado em out/2026)', u: 'https://learn.microsoft.com/microsoft-365/copilot/microsoft-365-copilot-overview' },
    nbcGpt5:     { t: 'NBC News: OpenAI lança o ChatGPT 5', u: 'https://www.nbcnews.com/tech/tech-news/openai-releases-chatgpt-5-rcna223265' },
    claudeDocs:  { t: 'Anthropic: Visão geral dos modelos (documentação)', u: 'https://platform.claude.com/docs/en/about-claude/models/overview' },
    ibmClaude:   { t: 'IBM: O que é o Claude AI (atualizado em abr/2026)', u: 'https://www.ibm.com/topics/claude-ai' },

    // Novas fontes (parte 2)
    euAct:       { t: 'Comissão Europeia: Quadro regulatório da IA (AI Act)', u: 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai' },
    oecd:        { t: 'OCDE: Princípios de IA', u: 'https://oecd.ai/en/principles' },
    oecd24:      { t: 'OCDE: Atualização dos Princípios de IA (maio/2024)', u: 'https://www.oecd.org/en/about/news/press-releases/2024/05/oecd-updates-ai-principles-to-stay-abreast-of-rapid-technological-developments.html' },
    coe:         { t: 'Conselho da Europa: Convenção Quadro sobre Inteligência Artificial', u: 'https://www.coe.int/en/web/artificial-intelligence/the-framework-convention-on-artificial-intelligence' },
    china:       { t: 'CMS: China publica regras de rotulagem de conteúdo de IA (17/03/2025)', u: 'https://cms.law/en/chn/legal-updates/china-releases-ai-content-labeling-rules' },
    usEo:        { t: 'DLA Piper: Nova ordem executiva dos EUA busca limitar leis estaduais de IA (15/12/2025)', u: 'https://www.dlapiper.com/en-us/insights/publications/2025/12/new-executive-order-aims-to-preempt-state-ai-regulation' },
    eca:         { t: 'Agência Senado: ECA Digital entra em vigor (17/03/2026)', u: 'https://www12.senado.leg.br/noticias/materias/2026/03/17/eca-digital-para-protecao-on-line-de-criancas-e-adolescentes-entra-em-vigor' },
    pbia:        { t: 'Olhar Digital: Brasil anuncia plano de IA com investimento de R$ 23 bilhões (30/07/2024)', u: 'https://olhardigital.com.br/2024/07/30/pro/brasil-anuncia-plano-de-ia-com-investimento-de-r-23-bilhoes/' },
    inject:      { t: 'IBM: O que é um ataque de prompt injection', u: 'https://www.ibm.com/think/topics/prompt-injection' },
    vies:        { t: 'IBM: O que é viés algorítmico', u: 'https://ibm.com/think/topics/algorithmic-bias' },
    poison:      { t: 'IBM: O que é data poisoning', u: 'https://www.ibm.com/topics/data-poisoning' },
    privacidade: { t: 'IBM: Questões de privacidade na era da IA', u: 'https://www.ibm.com/think/topics/ai-privacy' },
    tipos:       { t: 'IBM: Os diferentes tipos de inteligência artificial', u: 'https://ibm.com/think/topics/artificial-intelligence-types' },
    contexto:    { t: 'IBM: O que é uma janela de contexto', u: 'https://www.ibm.com/think/topics/context-window' },
    inferencia:  { t: 'IBM: O que é inferência de IA', u: 'https://www.ibm.com/think/topics/ai-inference' },
    pln:         { t: 'IBM: O que é PLN, processamento de linguagem natural', u: 'https://www.ibm.com/think/topics/natural-language-processing?tp=1' },
    difusao:     { t: 'IBM: O que são modelos de difusão', u: 'https://www.ibm.com/think/topics/diffusion-models' },
    transformer: { t: 'IBM: O que é um modelo transformer', u: 'https://ibm.com/think/topics/transformer-model' },
    fisica:      { t: 'IBM: O que é IA física', u: 'https://www.ibm.com/topics/physical-ai' },
    alphafold:   { t: 'EMBL EBI: AlphaFold vence o Nobel de Química 2024', u: 'https://www.ebi.ac.uk/about/news/alphafold-wins-nobel-prize-chemistry-2024/' },
    sae:         { t: 'ANSI Blog: Níveis de automação de direção SAE J3016', u: 'https://blog.ansi.org/sae-levels-driving-automation-j-3016-2021/' },
    fao:         { t: 'FAO: Agricultura digital e IA', u: 'https://www.fao.org/innovation/digital-agriculture-and-ai-innovation/en' },
    fraude:      { t: 'IBM: IA na detecção de fraudes em bancos', u: 'https://ibm.com/think/topics/ai-fraud-detection-in-banking' },
    ecmwf:       { t: 'ECMWF: Previsões por IA se tornam operacionais (25/02/2025)', u: 'https://www.ecmwf.int/node/29308' },
    ieee:        { t: 'IEEE Spectrum: DeepSeek (31/01/2025)', u: 'https://spectrum.ieee.org/deepseek' },
    perplexity:  { t: 'Perplexity: Central de ajuda, o que é o Perplexity', u: 'https://perplexity.ai/help-center/en/articles/10352155-what-is-perplexity.html' },
    notebooklm:  { t: 'Google: Apresentando o NotebookLM (12/07/2023)', u: 'https://blog.google/technology/ai/notebooklm-google-ai/' },
    mistral:     { t: 'IBM: O que é a Mistral AI', u: 'https://www.ibm.com/think/topics/mistral-ai' },
    hf:          { t: 'IBM: O que é a Hugging Face', u: 'https://www.ibm.com/think/topics/hugging-face' },
    gradio:      { t: 'Hugging Face: O Gradio passa a fazer parte da Hugging Face (21/12/2021)', u: 'https://huggingface.co/blog/gradio-joins-hf' }
};

const dadosEnd = [

    // ---------------------------------------------------------------- O PROJETO
    {
        id: 'seminario', categoria: 'sobre', titulo: 'O Seminário',
        chaves: ['seminario', 'projeto', 'apresentacao', 'evento', 'informatica', 'colegio plano', 'colegio', 'sobre o site'],
        resumo: 'O <strong>I Seminário de Informática</strong> do <strong>Colégio Plano</strong> tem como tema a <strong>Inteligência Artificial</strong>. Este site foi idealizado e desenvolvido pelo professor <strong>Luiz Fernando Vieira Souza</strong> e aprovado pela direção do colégio. A ideia é mostrar, de forma simples e com fontes que qualquer pessoa pode conferir, como a IA funciona, onde ela já está presente e quais cuidados ela exige.',
        detalhes: '<ul><li>O site reúne o assistente <strong>End</strong>, para consultar temas de IA, e um <strong>sorteador</strong> de números para a dinâmica do evento.</li><li>Cada resposta do End traz as fontes usadas e o mês da consulta, para você poder conferir a informação por conta própria.</li><li>Os temas vão dos fundamentos (o que é IA, machine learning, tokens) até leis, segurança, tecnologia, aplicações e ferramentas.</li><li>Sempre que um dado pode mudar com o tempo (leis, versões de modelos, projeções), a resposta mostra um aviso de atenção.</li></ul>',
        fontes: [],
        fonteTexto: 'Informação do autor do projeto.'
    },
    {
        id: 'end', categoria: 'sobre', titulo: 'Quem é o End',
        chaves: ['quem e voce', 'quem e o end', 'o que voce faz', 'end', 'quem criou o end', 'quem criou voce', 'quem fez o end', 'seu nome', 'proposito', 'ajuda', 'como funciona'],
        resumo: 'Sou o <strong>End</strong>, um assistente de consulta criado para dar <strong>fim</strong> às dúvidas sobre Inteligência Artificial. Eu funciono por <strong>palavras chave</strong>: procuro no meu banco de respostas o tema mais parecido com a sua pergunta e mostro um resumo, um “Ler mais” e as fontes. Se o assunto não estiver no meu banco, eu aviso, em vez de inventar uma resposta.',
        detalhes: '<ul><li>Eu <strong>não sou um modelo de IA</strong> e não converso livremente. Tudo o que digo foi escrito antes, a partir de fontes que você pode abrir.</li><li>Você pode digitar uma pergunta curta, clicar nas sugestões ou abrir a lista com todos os temas, separados por categoria.</li><li>Quando há incerteza (dado de empresa sobre o próprio produto, projeção, lei em discussão), mostro um aviso de atenção.</li><li><i>Curiosidade:</i> minha meta de evolução é um dia ser tão eficiente quanto o J.A.R.V.I.S., a inteligência artificial fictícia do universo Marvel.</li></ul>',
        fontes: [],
        fonteTexto: 'Informação do autor do projeto.'
    },

    // ---------------------------------------------------------------- FUNDAMENTOS
    {
        id: 'ia', categoria: 'base', titulo: 'O que é Inteligência Artificial',
        chaves: ['ia', 'o que e ia', 'o que e inteligencia artificial', 'inteligencia artificial', 'quem criou', 'quem criou a ia', 'historia', 'surgiu', 'origem', 'turing', 'teste de turing', 'alan turing', 'dartmouth', '1950', '1956', 'inventor', 'quem inventou', 'inicio', 'comeco', 'mccarthy'],
        resumo: 'Inteligência Artificial é o campo da computação que busca fazer máquinas executarem tarefas que exigem raciocínio e aprendizado parecidos com os humanos, como reconhecer voz e rostos, traduzir textos ou recomendar conteúdo. O ponto de partida costuma ser associado ao <strong>teste de Turing (1950)</strong>, uma proposta prática para medir se uma máquina “pensa”, e à <strong>oficina de Dartmouth (1956)</strong>, quando a área ganhou nome e começou a ser tratada como pesquisa científica.',
        detalhes: '<ul><li><strong>1950:</strong> Alan Turing propôs um teste prático de inteligência para computadores: um interrogador humano tenta descobrir, só por perguntas escritas, se está falando com uma máquina ou com uma pessoa.</li><li><strong>1956:</strong> a oficina <i>Dartmouth Summer Research Project on Artificial Intelligence</i>, organizada por John McCarthy, é vista como o nascimento da IA como área de pesquisa. A proposta defendia que qualquer aspecto do aprendizado ou da inteligência poderia, em princípio, ser descrito com precisão suficiente para uma máquina simular esse aspecto.</li><li>Segundo a Britannica (página sem data), nenhum programa de IA havia passado por uma versão sem diluição do teste de Turing.</li><li>Dentro da IA existem camadas: o <strong>machine learning</strong> aprende com dados, e o <strong>deep learning</strong> usa redes neurais profundas (veja o tema sobre Machine Learning).</li></ul>',
        fontes: [F.britannica, F.dartmouth, F.ibmAiMl]
    },
    {
        id: 'ml', categoria: 'base', titulo: 'Machine Learning e Deep Learning',
        chaves: ['machine learning', 'deep learning', 'aprendizado de maquina', 'aprendizado profundo', 'rede neural', 'redes neurais', 'neural', 'diferenca', 'supervisionado'],
        resumo: 'São camadas dentro da IA. O <strong>machine learning</strong> é um subconjunto da IA em que sistemas aprendem com dados, em vez de seguir apenas regras escritas por pessoas. O <strong>deep learning</strong> é uma parte do machine learning que usa <strong>redes neurais</strong> com várias camadas e funciona muito bem com dados não estruturados, como imagens, áudio e texto.',
        detalhes: '<ul><li>Segundo a IBM, uma rede neural é considerada “profunda” quando tem mais de três camadas, contando entrada e saída.</li><li><strong>Exemplo de ML:</strong> a Amazon recomendar produtos com base no que você já viu e comprou.</li><li><strong>Exemplo de deep learning:</strong> assistentes virtuais e detecção de fraudes. Ele automatiza grande parte da extração de características.</li><li><strong>Aprendizado supervisionado:</strong> o modelo aprende com dados rotulados, como fotos de pizza, hambúrguer e taco já identificadas.</li></ul>',
        fontes: [F.ibmAiMl]
    },
    {
        id: 'generativa', categoria: 'base', titulo: 'IA Generativa e LLMs',
        chaves: ['generativa', 'ia generativa', 'llm', 'modelo de linguagem', 'grandes modelos', 'foundation model', 'modelo de fundacao', 'criar', 'gerar', 'texto', 'imagem', 'imagens', 'video', 'musica', 'arte', 'desenho'],
        resumo: 'IA generativa é a IA que <strong>cria conteúdo novo</strong>, como texto, imagens, vídeo, áudio ou código, a partir de um comando (prompt). Ela usa modelos de deep learning que aprendem padrões em grandes volumes de dados. Os <strong>LLMs</strong> (grandes modelos de linguagem) são os mais comuns para texto e estão por trás de chatbots como ChatGPT, Gemini, Copilot e Claude.',
        detalhes: '<ul><li><strong>Modelos de fundação</strong> são grandes modelos treinados com enormes volumes de dados não rotulados e servem de base para várias aplicações.</li><li>Eles podem ser ajustados (ajuste fino, aprendizado por reforço com feedback humano) e complementados com <strong>RAG</strong>.</li><li><strong>Usos:</strong> atendimento ao cliente, geração de código, redação de documentos, pesquisa científica, criação de imagens e música.</li><li><strong>Riscos citados pela IBM:</strong> alucinações, respostas diferentes para a mesma pergunta, vieses, falta de explicabilidade, problemas de segurança, privacidade e propriedade intelectual, e deepfakes.</li></ul>',
        fontes: [F.ibmGen]
    },
    {
        id: 'prompt', categoria: 'base', titulo: 'Prompt: como pedir melhor para a IA',
        chaves: ['prompt', 'comando', 'instrucao', 'engenharia de prompt', 'como usar', 'melhorar resposta', 'pedir', 'falar com a ia', 'escrever'],
        resumo: 'O <strong>prompt</strong> é a instrução que você escreve para a IA, e a qualidade dele influencia diretamente a qualidade da resposta. Quanto mais <strong>claro, específico e com contexto</strong>, melhor tende a ser o resultado. Pense em explicar a tarefa a um colega capaz, mas que não conhece a sua situação: diga o objetivo, o formato esperado e para quem é o texto.',
        detalhes: '<ul><li><strong>Seja explícito</strong> sobre o resultado que quer.</li><li><strong>Explique o motivo</strong> de uma regra: isso ajuda o modelo a generalizar melhor do que uma ordem seca.</li><li><strong>Peça a ação diretamente:</strong> “altere esta função para ficar mais rápida” costuma render mais do que “você poderia sugerir mudanças?”.</li><li><strong>Diga o que fazer</strong>, e não apenas o que evitar.</li><li>Use <strong>3 a 5 exemplos</strong> variados do resultado desejado e organize pedidos longos com marcações.</li><li><strong>Defina um papel</strong> em uma frase, como “Você é um assistente especialista em Python”.</li><li>Cuidado com o outro lado: textos escondidos em páginas e arquivos também podem funcionar como instruções (veja o tema Prompt injection).</li></ul>',
        aviso: 'Estas dicas vêm da documentação da Anthropic. Outras ferramentas podem ter orientações diferentes: teste e confira.',
        fontes: [F.promptDocs]
    },

    // ---------------------------------------------------------------- LEIS E ÉTICA
    {
        id: 'etica', categoria: 'leis', titulo: 'Ética e viés na IA',
        chaves: ['etica', 'moral', 'justica', 'discriminacao', 'transparencia', 'unesco', 'responsabilidade', 'direitos humanos', 'supervisao humana'],
        resumo: 'A <strong>Recomendação da UNESCO sobre a Ética da IA</strong>, adotada em <strong>novembro de 2021</strong> pelos 193 países membros, é descrita como o primeiro padrão global sobre o tema. Ela parte de quatro valores (dignidade humana, sociedades justas, diversidade e inclusão, e proteção do meio ambiente) e alerta que a IA pode reproduzir e ampliar vieses presentes nos dados.',
        detalhes: '<p><strong>Dez princípios:</strong></p><ol><li>Proporcionalidade e não causar dano</li><li>Segurança</li><li>Privacidade e proteção de dados</li><li>Governança adaptativa e com várias partes interessadas</li><li>Responsabilidade e prestação de contas</li><li>Transparência e explicabilidade</li><li>Supervisão e decisão humanas</li><li>Sustentabilidade</li><li>Conscientização e alfabetização</li><li>Justiça e não discriminação</li></ol><p>Para ver como o viés acontece na prática, abra o tema <strong>Viés algorítmico</strong>.</p>',
        fontes: [F.unescoEtica]
    },
    {
        id: 'lgpd', categoria: 'leis', titulo: 'LGPD (Lei 13.709/2018)',
        chaves: ['lgpd', 'lei geral de protecao de dados', 'dados pessoais', 'protecao de dados', 'consentimento', 'anpd', 'direito digital', 'decisoes automatizadas', 'revisao'],
        resumo: 'A <strong>LGPD</strong> protege a liberdade e a privacidade no tratamento de dados pessoais, inclusive nos meios digitais. Como vale para qualquer tratamento desses dados, ela também se aplica quando um sistema de IA os utiliza. Entre os direitos do titular estão acessar, corrigir e eliminar seus dados e pedir a revisão de decisões tomadas apenas por sistemas automatizados.',
        detalhes: '<ul><li><strong>Princípios (art. 6º):</strong> finalidade, adequação, necessidade, livre acesso, qualidade dos dados, transparência, segurança, prevenção, não discriminação e responsabilização.</li><li><strong>Direitos do titular (art. 18):</strong> confirmar se há tratamento, acessar, corrigir, anonimizar ou eliminar dados, pedir portabilidade, saber com quem os dados foram compartilhados e revogar o consentimento.</li><li><strong>Decisões automatizadas (art. 20):</strong> o titular pode pedir a revisão de decisões tomadas apenas por tratamento automatizado que afetem seus interesses, e o controlador deve informar os critérios usados, respeitados os segredos comercial e industrial.</li><li><strong>ANPD:</strong> a Agência Nacional de Proteção de Dados é um órgão público de natureza especial, vinculado, na redação consultada, ao Ministério da Justiça e Segurança Pública.</li></ul>',
        fontes: [F.lgpd]
    },
    {
        id: 'marco', categoria: 'leis', titulo: 'Marco legal da IA no Brasil (PL 2338/2023)',
        chaves: ['pl 2338', 'marco legal', 'regulamentacao', 'regulacao', 'lei da ia', 'projeto de lei', 'congresso', 'senado', 'camara', 'regular a ia'],
        resumo: 'O <strong>PL 2338/2023</strong>, de autoria do senador Rodrigo Pacheco, propõe regras para o uso da IA no Brasil. Foi apresentado ao Senado em maio de 2023 e enviado à Câmara dos Deputados, onde, em agosto de 2026, ainda aguardava votação. Ou seja: ainda <strong>não é lei</strong>, mas é o principal texto em discussão no país.',
        detalhes: '<ul><li>Em 05/12/2024, a comissão temporária de IA do Senado aprovou o texto substitutivo.</li><li>Em 24/08/2026, o relator na Câmara, deputado Aguinaldo Ribeiro, disse que a votação deve ficar para o fim do ano, depois das eleições de outubro.</li><li>O principal ponto pendente, segundo a reportagem, é o de <strong>direitos autorais</strong>. Se a Câmara alterar o texto, o projeto volta ao Senado.</li></ul>',
        aviso: 'Projetos de lei mudam rápido. A situação pode ter mudado desde agosto de 2026: confira no site do Congresso Nacional.',
        fontes: [F.pl2338, F.mobiletime]
    },

    // ---------------------------------------------------------------- SEGURANÇA E RISCOS
    {
        id: 'confiavel', categoria: 'seg', titulo: 'A IA é confiável? Alucinações',
        chaves: ['a ia e segura', 'a ia e confiavel', 'confiavel', 'verdade', 'mentira', 'fake', 'alucinacao', 'erro', 'errado', 'mentir', 'fake news', 'verdadeiro ou falso', 'seguro', 'hallucination'],
        resumo: 'Nem sempre. Modelos de IA podem gerar respostas <strong>falsas, mas escritas de forma convincente</strong>: as chamadas <strong>alucinações</strong>. Isso acontece porque o modelo gera o texto mais provável, e não consulta uma base de fatos verificados. Por isso, informações importantes (saúde, leis, números, citações) devem ser conferidas em fontes confiáveis.',
        detalhes: '<ul><li><strong>Causas:</strong> dados de treinamento com erros ou lacunas, o próprio modo de geração do texto e comandos vagos ou contraditórios.</li><li><strong>Casos reais:</strong> em 2023, o chatbot do Google (então Bard) afirmou erroneamente que o telescópio James Webb tirou a primeira imagem de um exoplaneta, mas ela foi feita em 2004 por outro telescópio. Em 2022, a Meta retirou do ar a demonstração do Galactica três dias após o lançamento, após relatos de citações inventadas.</li><li><strong>Como reduzir:</strong> conferir os resultados, escrever comandos claros, fornecer fontes confiáveis e pedir que o modelo indique o quanto está seguro.</li><li><strong>Entre desenvolvedores</strong> (Stack Overflow 2025): cerca de 33% confiam na precisão das respostas da IA e cerca de 46% desconfiam. A maior frustração, citada por 66%, é a solução “quase certa, mas não exatamente”.</li></ul>',
        fontes: [F.techtarget, F.ibmGen, F.stack]
    },
    {
        id: 'deepfake', categoria: 'seg', titulo: 'Deepfake',
        chaves: ['deepfake', 'deep fake', 'trocar voz', 'rosto', 'clonar voz', 'fraude com ia', 'desinformacao', 'tse', 'eleicoes', 'eleicao'],
        resumo: '<strong>Deepfake</strong> é conteúdo falso (imagem, vídeo ou áudio) criado ou alterado por IA para parecer real. Pode ser usado em fraudes, golpes de falsa identidade e desinformação. No Brasil, as regras do TSE para as eleições de 2026 exigem aviso claro quando a IA é usada em material de campanha e proíbem deepfake para beneficiar ou prejudicar candidaturas.',
        detalhes: '<ul><li><strong>Eleições 2026 (reportagem):</strong> nas 72 horas antes da eleição e nas 24 horas depois, é vedado publicar novo conteúdo de IA com voz ou imagem de figuras políticas, mesmo rotulado.</li><li><strong>Penalidades citadas:</strong> cassação do registro ou do mandato e multa de R$ 5 mil a R$ 30 mil.</li><li><strong>Fraude:</strong> o relatório de 2026 da IBM aponta alta de 56% em ataques com IA, puxada por falsificações de identidade com deepfake e malwares com IA.</li><li>A IBM lista os deepfakes entre os riscos da IA generativa.</li></ul>',
        aviso: 'As regras eleitorais acima foram descritas por uma reportagem (jul/2026). A fonte oficial é o TSE.',
        fontes: [F.ibmGen, F.opovo, F.ibmBreach]
    },
    {
        id: 'ciber', categoria: 'seg', titulo: 'IA e cibersegurança',
        chaves: ['ciberseguranca', 'seguranca digital', 'seguranca', 'ataque', 'hacker', 'invasao', 'phishing', 'malware', 'vazamento', 'defesa', 'firewall', 'vulnerabilidade'],
        resumo: 'A IA é usada tanto para <strong>atacar</strong> quanto para <strong>defender</strong>. O relatório <i>Cost of a Data Breach 2026</i>, da IBM, aponta alta de <strong>56% em ataques com IA</strong>, liderados por deepfakes e malwares com IA. Ao mesmo tempo, organizações que usam IA e automação de forma extensa na segurança tiveram custos menores com incidentes.',
        detalhes: '<ul><li>O custo médio global de uma violação de dados foi de <strong>US$ 4,99 milhões</strong>, um recorde e 12% acima do ano anterior.</li><li>Ataques de “inversão de modelo” contra sistemas de IA custaram, em média, US$ 6 milhões.</li><li>Organizações que usam IA e automação de forma extensa na segurança economizaram <strong>US$ 1,93 milhão</strong> em relação às que não usam.</li><li>A IBM também lista phishing e exposição de dados entre os riscos da IA generativa, e o Relatório Internacional de Segurança da IA 2026 cita o uso de IA em ciberataques como exemplo de uso malicioso.</li><li>Veja também os temas <strong>Prompt injection</strong>, <strong>Data poisoning</strong> e <strong>Privacidade e IA</strong>.</li></ul>',
        aviso: 'Os números vêm de um relatório da IBM, empresa que atua no setor de segurança.',
        fontes: [F.ibmBreach, F.ibmGen, F.aiSafety]
    },
    {
        id: 'riscos', categoria: 'seg', titulo: 'Riscos e segurança da IA',
        chaves: ['risco', 'riscos', 'perigo', 'perigos', 'perigoso', 'extincao', 'existencial', 'seguranca da ia', 'dependencia', 'vicio', 'cientistas', 'hinton', 'bengio', 'relatorio de seguranca'],
        resumo: 'O <strong>Relatório Internacional de Segurança da IA 2026</strong> agrupa os riscos em três tipos: <strong>uso malicioso</strong> (como ciberataques), <strong>falhas de funcionamento</strong> (como informação enganosa) e <strong>riscos sistêmicos</strong> (como o impacto no mercado de trabalho). O documento foi feito por especialistas independentes e não faz recomendações de política: ele descreve o que a ciência sabe sobre o assunto.',
        detalhes: '<ul><li>Para 2030, o relatório considera que o progresso pode desacelerar, manter o ritmo atual ou acelerar muito.</li><li>Em 30/05/2023, o Center for AI Safety divulgou uma declaração dizendo que reduzir o risco de extinção humana por IA deveria ser prioridade global, ao lado de pandemias e guerra nuclear. Entre os signatários estão Geoffrey Hinton, Yoshua Bengio, Sam Altman, Demis Hassabis e Dario Amodei. Os líderes da Meta não assinaram, e a própria nota diz que danos atuais, como uso malicioso e desinformação, também precisam ser tratados.</li><li><strong>Dependência:</strong> na pesquisa do Stack Overflow 2025, 20% dos desenvolvedores disseram estar menos confiantes na própria capacidade de resolver problemas.</li></ul>',
        aviso: 'Há debate entre especialistas sobre a gravidade e o prazo desses riscos.',
        fontes: [F.aiSafety, F.cais, F.stack]
    },

    // ---------------------------------------------------------------- TECNOLOGIA POR TRÁS
    {
        id: 'hardware', categoria: 'tec', titulo: 'Hardware: GPUs e NVIDIA',
        chaves: ['hardware', 'gpu', 'placa de video', 'nvidia', 'processamento', 'onde roda', 'cpu', 'rtx', 'h100', 'chip', 'tensor'],
        resumo: 'Modelos de IA são, no fundo, <strong>pilhas de cálculos de álgebra linear</strong>. As <strong>GPUs</strong> têm milhares de pequenos núcleos que fazem esses cálculos ao mesmo tempo, e por isso são a base do treinamento de IA. As GPUs mais recentes da NVIDIA incluem os <strong>Tensor Cores</strong>, voltados à matemática de matrizes usada pelas redes neurais.',
        detalhes: '<ul><li>Tecnologias de rede como NVLink e InfiniBand permitem juntar muitas GPUs em sistemas do porte de supercomputadores.</li><li>A NVIDIA também destaca o software ao redor do hardware (CUDA e bibliotecas) e afirma que o desempenho das GPUs cresceu cerca de 7.000 vezes desde 2003, citando o Stanford AI Index.</li><li>Existem outros chips para IA (TPU, NPU, FPGA, ASIC): veja o tema <strong>Treinamento e inferência</strong>.</li></ul>',
        aviso: 'A fonte é o blog da NVIDIA, fabricante de GPUs, publicado em dezembro de 2023.',
        fontes: [F.nvidia]
    },
    {
        id: 'nuvem', categoria: 'tec', titulo: 'Computação em nuvem',
        chaves: ['nuvem', 'cloud', 'aws', 'azure', 'google cloud', 'servidor', 'data center', 'hospedagem', 'iaas', 'paas', 'saas'],
        resumo: '<strong>Computação em nuvem</strong> é a oferta de recursos de computação, como armazenamento e infraestrutura, como serviço pela internet, pagando apenas pelo que se usa, sem gerenciar equipamentos físicos. Para a IA ela é essencial: segundo a IBM, o treinamento dos modelos costuma acontecer em data centers ou na nuvem, que oferecem mais processamento e armazenamento para modelos grandes.',
        detalhes: '<ul><li><strong>IaaS:</strong> infraestrutura sob demanda (processamento, armazenamento, rede). <strong>PaaS:</strong> plataforma para desenvolver e publicar aplicativos. <strong>SaaS:</strong> aplicativos prontos, mantidos pelo provedor.</li><li><strong>Nuvem pública, privada ou híbrida</strong>, conforme quem opera a infraestrutura.</li><li>Quando o modelo roda no próprio dispositivo em vez da nuvem, fala se em <strong>Edge AI</strong> (tema próprio).</li></ul>',
        aviso: 'A definição vem da Google Cloud, uma empresa que vende esse serviço.',
        fontes: [F.gcloud, F.ibmEdge]
    },
    {
        id: 'edge', categoria: 'tec', titulo: 'IoT e Edge AI',
        chaves: ['iot', 'internet das coisas', 'casa inteligente', 'sensores', 'automacao residencial', 'dispositivos', 'smart', 'arduino', 'raspberry', 'edge', 'borda', 'aiot', 'esp32', 'tinyml'],
        resumo: '<strong>Edge AI</strong> roda modelos de IA direto em dispositivos locais, como sensores, câmeras inteligentes e aparelhos de IoT, em vez de depender sempre da nuvem. O modelo costuma ser treinado em data centers e depois passa a funcionar no próprio aparelho. O ganho é resposta mais rápida, menos dados trafegando pela rede e mais privacidade.',
        detalhes: '<ul><li><strong>Vantagens:</strong> menor latência, funcionamento mesmo com falhas de conexão e menos exposição de dados.</li><li><strong>Exemplos citados pela IBM:</strong> dispositivos de casa inteligente, monitores de saúde vestíveis e sensores de fábrica que preveem falhas de equipamentos.</li><li>Ao escalar para muitos locais, surgem desafios como a limitação de recursos dos aparelhos.</li></ul>',
        fontes: [F.ibmEdge]
    },
    {
        id: 'visao', categoria: 'tec', titulo: 'Visão computacional e OCR',
        chaves: ['visao computacional', 'cnn', 'reconhecimento de imagem', 'reconhecimento facial', 'biometria', 'ocr', 'ler texto', 'digitalizar', 'digitalizacao', 'leitura de placa', 'reconhecimento de objetos'],
        resumo: '<strong>Visão computacional</strong> é a área da IA que permite às máquinas processar, analisar e interpretar <strong>imagens e vídeos</strong>. Ela detecta objetos, classifica imagens e separa regiões pixel a pixel. O <strong>OCR</strong> é uma aplicação próxima: converte imagens de texto (notas fiscais, formulários, páginas escaneadas) em texto editável e pesquisável.',
        detalhes: '<ul><li><strong>Modelos:</strong> as redes neurais convolucionais (CNNs) seguem como principal escolha, e os <i>vision transformers</i> muitas vezes igualam ou superam as CNNs em classificação.</li><li><strong>Aplicações:</strong> agricultura, carros autônomos, imagens médicas, controle de defeitos na indústria e varejo. A IBM lembra que um modelo só é tão bom quanto os dados usados no seu treinamento.</li><li><strong>OCR:</strong> captura da imagem, preparação (limpeza e ajuste), reconhecimento de caracteres, identificação do layout e revisão final do texto. Serve também para dar acesso a materiais impressos a pessoas cegas ou com baixa visão.</li></ul>',
        fontes: [F.ibmVision, F.ibmOcr]
    },
    {
        id: 'agentes', categoria: 'tec', titulo: 'Agentes de IA',
        chaves: ['agentes', 'agente', 'autonomo', 'agentic', 'ia agentica', 'multiagente', 'agentes de ia'],
        resumo: '<strong>IA agêntica</strong> é um sistema que persegue um objetivo com <strong>pouca supervisão humana</strong>, formado por agentes que imitam a tomada de decisão para resolver problemas em tempo real. Diferente de um LLM sozinho, um agente pode pesquisar na web, chamar APIs e consultar bancos de dados, e então agir com base no que encontrou.',
        detalhes: '<ul><li><strong>Ciclo típico:</strong> perceber, raciocinar, definir objetivos, decidir, executar, aprender com o resultado e orquestrar vários agentes.</li><li><strong>Exemplos:</strong> robôs de negociação, carros autônomos, agentes de monitoramento em saúde e em cibersegurança.</li><li><strong>Riscos:</strong> objetivos mal especificados, falhas em cascata entre agentes e dificuldade de medir resultados e de garantir transparência.</li><li><strong>Uso real:</strong> segundo o Stack Overflow 2025, 14,1% dos respondentes usam agentes diariamente no trabalho e 37,9% não planejam usar.</li></ul>',
        fontes: [F.ibmAgent, F.stack]
    },
    {
        id: 'rag', categoria: 'tec', titulo: 'RAG (geração aumentada por recuperação)',
        chaves: ['rag', 'retrieval', 'geracao aumentada', 'banco vetorial', 'vetor', 'embeddings', 'embedding'],
        resumo: '<strong>RAG</strong> conecta um modelo de IA a fontes externas de conhecimento, permitindo que ele use informações atuais ou específicas <strong>sem ser retreinado</strong>. Na prática, o sistema busca os trechos mais relevantes em uma base de documentos e entrega ao modelo junto com a pergunta, o que também permite citar as fontes e tende a reduzir alucinações.',
        detalhes: '<ul><li><strong>Como funciona:</strong> 1) a pergunta vira um vetor numérico (embedding) e busca trechos parecidos em uma base de conhecimento; 2) o trecho encontrado é somado à pergunta; 3) o modelo gera a resposta, podendo citar as fontes.</li><li><strong>Vantagens:</strong> evita o custo de retreinar o modelo e dá acesso a dados atuais e privados.</li><li><strong>Limites:</strong> o RAG reduz, mas não elimina erros; a base precisa de atualização constante; e bancos vetoriais invadidos podem permitir recuperar os dados originais.</li></ul>',
        fontes: [F.ibmRag]
    },
    {
        id: 'energia', categoria: 'tec', titulo: 'IA e consumo de energia',
        chaves: ['energia', 'consumo eletrico', 'eletricidade', 'carbono', 'sustentabilidade', 'meio ambiente', 'green ai', 'iea', 'gasto de energia'],
        resumo: 'Segundo a <strong>Agência Internacional de Energia (IEA)</strong>, os data centers consumiram cerca de <strong>415 TWh em 2024</strong> (aproximadamente 1,5% da eletricidade mundial), e o consumo pode chegar a cerca de <strong>945 TWh em 2030</strong> (pouco menos de 3%) no cenário base. Os servidores voltados à IA são os que mais crescem e respondem por quase metade do aumento.',
        detalhes: '<ul><li>O crescimento projetado é de cerca de 15% ao ano entre 2024 e 2030, contra cerca de 12% ao ano nos cinco anos anteriores.</li><li>Os servidores acelerados, voltados à IA, crescem cerca de 30% ao ano.</li><li>Estados Unidos e China concentram quase 80% do crescimento até 2030: cerca de +240 TWh nos EUA, +175 TWh na China e mais de +45 TWh na Europa.</li></ul>',
        aviso: 'São projeções (cenário base), e não medições futuras.',
        fontes: [F.iea]
    },
    {
        id: 'agua', categoria: 'tec', titulo: 'IA e consumo de água',
        chaves: ['agua', 'gasto de agua', 'pegada hidrica', 'refrigeracao', 'resfriamento', 'seca', 'consumo de agua'],
        resumo: 'Pesquisadores estimam que o <strong>treinamento do GPT 3</strong> em data centers da Microsoft nos EUA evaporou diretamente cerca de <strong>700 mil litros de água doce</strong>, usada na refrigeração. O estudo também projeta que a demanda global de IA pode exigir de <strong>4,2 a 6,6 bilhões de m³</strong> de retirada de água em 2027.',
        detalhes: '<ul><li>Esse volume projetado seria mais do que a retirada anual da Dinamarca (4 a 6 vezes) ou cerca de metade da do Reino Unido.</li><li>Os autores defendem que a pegada hídrica da IA seja medida e reduzida junto com a de carbono.</li><li>O artigo (Pengfei Li, Jianyi Yang, Mohammad A. Islam e Shaolei Ren) foi aceito pela revista <i>Communications of the ACM</i>.</li></ul>',
        aviso: 'São estimativas e projeções de pesquisadores, e não medições divulgadas pelas empresas.',
        fontes: [F.agua]
    },

    // ---------------------------------------------------------------- APLICAÇÕES E IMPACTOS
    {
        id: 'beneficios', categoria: 'apl', titulo: 'Benefícios da IA',
        chaves: ['beneficio', 'beneficios', 'vantagem', 'vantagens', 'positiva', 'boa', 'ia e boa', 'utilidade', 'produtividade', 'facilita', 'ajuda no trabalho', 'melhor'],
        resumo: 'As fontes consultadas apontam benefícios em <strong>atendimento, programação, manutenção de máquinas, saúde, agricultura, ciência e planejamento de cidades</strong>. Em geral, a IA ajuda a analisar grandes volumes de dados, automatizar tarefas repetitivas e antecipar problemas. Os benefícios vêm sempre acompanhados de cuidados sobre erros, vieses e privacidade.',
        detalhes: '<ul><li><strong>Geração de conteúdo e código:</strong> usos listados pela IBM em atendimento, desenvolvimento de software e documentos.</li><li><strong>Indústria:</strong> prever falhas antes que elas aconteçam reduz paradas e custos de manutenção.</li><li><strong>Saúde:</strong> a OMS lista cinco grandes aplicações, como apoio ao diagnóstico, tarefas administrativas e pesquisa de medicamentos.</li><li><strong>Cidades:</strong> a ITU cita a análise de dados para melhorar serviços urbanos.</li><li><strong>Cuidado:</strong> veja também os temas sobre alucinações, riscos e ética.</li></ul>',
        fontes: [F.ibmGen, F.ibmManut, F.oms, F.itu]
    },
    {
        id: 'trabalho', categoria: 'apl', titulo: 'Futuro do trabalho',
        chaves: ['futuro', 'emprego', 'empregos', 'vai substituir', 'substituir', 'vagas', 'profissao', 'carreira', 'mercado de trabalho', 'habilidades', 'desemprego', 'trabalho'],
        resumo: 'O <strong>Fórum Econômico Mundial</strong> projeta que, até 2030, serão criados <strong>170 milhões de empregos</strong> e eliminados <strong>92 milhões</strong>, com saldo positivo de <strong>78 milhões</strong>. Cerca de 22% dos empregos devem passar por mudanças profundas, e cerca de 40% das habilidades exigidas devem mudar. Ou seja: a IA tende a transformar as profissões, e a requalificação ganha peso.',
        detalhes: '<ul><li><strong>Habilidades em alta:</strong> IA, big data, redes e cibersegurança, junto com pensamento analítico, resiliência, liderança e colaboração.</li><li><strong>Funções em queda:</strong> caixas, assistentes administrativos e designers gráficos.</li><li>41% dos empregadores planejam reduzir o quadro com a automação de tarefas por IA, e 77% pretendem requalificar funcionários.</li><li>A pesquisa ouviu mais de 1.000 empresas, em 22 setores e 55 economias.</li></ul>',
        aviso: 'São projeções baseadas em pesquisa com empregadores, divulgada em janeiro de 2025.',
        fontes: [F.wef]
    },
    {
        id: 'programar', categoria: 'apl', titulo: 'Programar com IA',
        chaves: ['programar com ia', 'github', 'github copilot', 'vibe coding', 'debug', 'refatoracao', 'ide', 'vscode', 'codigo', 'desenvolvedor', 'programacao', 'stack overflow'],
        resumo: 'Na pesquisa <strong>Stack Overflow 2025</strong>, <strong>84%</strong> dos desenvolvedores disseram usar ou planejar usar ferramentas de IA, e cerca de metade dos profissionais as usa <strong>todos os dias</strong>. Ao mesmo tempo, a confiança é dividida: cerca de 33% confiam na precisão das respostas e cerca de 46% desconfiam.',
        detalhes: '<ul><li><strong>Frustrações:</strong> 66% citam respostas “quase certas, mas não exatamente”, e 45,2% dizem que depurar código gerado por IA toma mais tempo.</li><li>20% afirmam estar menos confiantes na própria capacidade de resolver problemas.</li><li><strong>Ferramentas mais citadas</strong> entre quem usa agentes de IA: ChatGPT (81,7%), GitHub Copilot (67,9%), Google Gemini (47,4%) e Claude Code (40,8%).</li></ul>',
        aviso: 'Dados de uma pesquisa com quem respondeu ao questionário em 2025.',
        fontes: [F.stack]
    },
    {
        id: 'educacao', categoria: 'apl', titulo: 'IA na educação',
        chaves: ['educacao', 'escola', 'aluno', 'alunos', 'professor', 'estudar', 'estudos', 'ensino', 'sala de aula', 'ia na educacao', 'tutoria'],
        resumo: 'Em setembro de 2023, a <strong>UNESCO</strong> divulgou a primeira orientação global sobre <strong>IA generativa na educação</strong>, defendendo uma abordagem centrada no ser humano. O documento pede que os governos regulem o uso, protejam a privacidade dos estudantes e exijam validação das ferramentas antes de chegarem às salas de aula.',
        detalhes: '<ul><li>A UNESCO sugeriu considerar o <strong>limite de idade de 13 anos</strong> para o uso em sala de aula.</li><li>Escolas e instituições devem <strong>validar</strong> os sistemas antes de os alunos os usarem.</li><li>A Recomendação sobre a Ética da IA também inclui o princípio de “conscientização e alfabetização” em IA.</li></ul>',
        aviso: 'A matéria é de setembro de 2023. Podem existir orientações mais recentes.',
        fontes: [F.unEducacao, F.unescoEtica]
    },
    {
        id: 'saude', categoria: 'apl', titulo: 'IA na saúde',
        chaves: ['saude', 'medico', 'medicina', 'hospital', 'diagnostico', 'oms', 'paciente', 'clinica'],
        resumo: 'Em janeiro de 2024, a <strong>OMS</strong> publicou orientações éticas e de governança para o uso de <strong>grandes modelos multimodais</strong> (que processam texto, imagem e outros dados) na saúde. O documento reconhece o potencial em diagnóstico, apoio ao paciente e pesquisa, mas alerta para respostas falsas ou enviesadas e para o risco de os erros passarem despercebidos.',
        detalhes: '<ul><li><strong>Cinco aplicações:</strong> diagnóstico e cuidado clínico; uso pelo próprio paciente; tarefas administrativas; educação médica e de enfermagem; pesquisa científica e desenvolvimento de medicamentos.</li><li><strong>Riscos:</strong> respostas falsas, imprecisas ou enviesadas; dados de treino de baixa qualidade; “viés de automação”, quando erros passam despercebidos; ameaças à cibersegurança; e acesso desigual aos melhores modelos.</li><li><strong>Para os governos:</strong> regulamentar, designar um órgão para avaliar e aprovar esses modelos e exigir auditorias independentes após o lançamento. <strong>Para os desenvolvedores:</strong> envolver profissionais de saúde e pacientes desde o início do projeto.</li></ul>',
        fontes: [F.oms]
    },
    {
        id: 'direitos', categoria: 'apl', titulo: 'Direitos autorais e IA',
        chaves: ['direito autoral', 'direitos autorais', 'copyright', 'getty', 'stability', 'stable diffusion', 'plagio', 'artistas', 'geracao de imagem', 'geracao de video', 'processo'],
        resumo: 'Se é legal treinar IA com obras protegidas ainda é uma <strong>pergunta em aberto</strong>. No Reino Unido, em 4 de novembro de 2025, a Alta Corte decidiu que o modelo da Stability AI não era uma “cópia infratora” das imagens da Getty. Nos EUA, um juiz federal considerou o treinamento do Llama com livros como uso justo, e no Brasil direitos autorais é o principal ponto pendente do PL 2338.',
        detalhes: '<ul><li>A Getty acusava a Stability de usar milhões de imagens para treinar o Stable Diffusion. Durante o julgamento, a Getty <strong>desistiu</strong> das acusações sobre o treinamento no Reino Unido e sobre as imagens geradas.</li><li>Na parte analisada, o tribunal concluiu que o modelo não armazena nem reproduz as obras da Getty. A Getty venceu apenas em parte, em questões de marca, para um conjunto limitado de imagens antigas.</li><li>A questão central (treinar IA com obras de terceiros infringe direitos autorais?) segue sem resposta no Reino Unido.</li><li><strong>EUA:</strong> segundo a TechCrunch, a decisão foi em ação de 13 autores, mas a reprodução de trechos ainda pode gerar responsabilidade.</li></ul>',
        aviso: 'Resumo de comentário de escritório de advocacia e de reportagens. Não é aconselhamento jurídico, e as decisões variam por país e por caso.',
        fontes: [F.getty, F.tcLlama, F.mobiletime]
    },
    {
        id: 'cidades', categoria: 'apl', titulo: 'Cidades inteligentes',
        chaves: ['cidades inteligentes', 'smart cities', 'smart city', 'cidade inteligente', 'urbano', 'transito', 'itu'],
        resumo: 'Para a <strong>ITU</strong> (agência da ONU para telecomunicações), uma cidade inteligente e sustentável usa tecnologias de informação e comunicação para melhorar a qualidade de vida, otimizar serviços urbanos e atender às necessidades atuais e futuras. A <strong>IoT</strong> conecta sistemas como trânsito, energia e segurança pública, e a <strong>IA</strong> analisa os dados para apoiar decisões.',
        detalhes: '<ul><li>Os <strong>gêmeos digitais</strong> permitem testar mudanças na cidade sem risco.</li><li>Mais de 200 cidades adotaram os indicadores de desempenho da iniciativa U4SSC, entre elas Quito, Anyang e Kyebi.</li><li>As cidades ocupam cerca de 1,7% da superfície da Terra, abrigam 57% da população mundial e respondem por 70% a 80% da poluição do ar de origem humana, segundo a ITU.</li></ul>',
        fontes: [F.itu]
    },
    {
        id: 'jogos', categoria: 'apl', titulo: 'IA nos jogos',
        chaves: ['jogos', 'jogo', 'games', 'game', 'videogame', 'gdc', 'desenvolvedores de jogos'],
        resumo: 'Na pesquisa <strong>GDC 2026</strong>, com mais de 2.300 profissionais, <strong>36%</strong> disseram usar IA generativa no trabalho e <strong>52%</strong> acham que ela tem impacto negativo na indústria, contra 30% e 18% nos dois anos anteriores. Ou seja: o uso cresce, mas a desconfiança cresce junto.',
        detalhes: '<ul><li><strong>Usos:</strong> pesquisa e brainstorming (81%), tarefas do dia a dia como emails (47%), apoio ao código (47%) e prototipagem (35%).</li><li><strong>Ferramentas:</strong> ChatGPT (74%), Google Gemini (37%) e Microsoft Copilot (22%).</li><li>Os mais críticos são os profissionais de arte visual e técnica (64%), design e narrativa (63%) e programação (59%).</li></ul>',
        aviso: 'A pesquisa trata do uso de IA generativa na produção dos jogos, e não de personagens controlados por IA dentro deles.',
        fontes: [F.gdc]
    },
    {
        id: 'industria', categoria: 'apl', titulo: 'IA na indústria: manutenção preditiva',
        chaves: ['fabricacao', 'fabrica', 'industria', 'manufatura', 'manutencao preditiva', 'manutencao', 'industria 4.0', 'producao'],
        resumo: '<strong>Manutenção preditiva</strong> usa dados de operação e monitoramento em tempo real para prever quando um equipamento tende a falhar, permitindo agir antes da quebra. Sensores medem temperatura, pressão e vibração, e algoritmos de machine learning detectam desvios em relação ao funcionamento saudável.',
        detalhes: '<ul><li><strong>Exemplo:</strong> um sensor de vibração em uma bomba indica valores acima do normal, o sistema gera uma ordem de serviço e a peça é trocada em uma parada planejada.</li><li><strong>Benefícios:</strong> menos paradas não planejadas, custos menores (a IBM cita, a partir de um relatório, redução de 18% a 31% nos custos de manutenção) e maior vida útil dos equipamentos.</li><li><strong>Limites:</strong> exige investimento inicial, dados de sensores confiáveis e pode gerar alarmes falsos.</li></ul>',
        fontes: [F.ibmManut]
    },

    // ---------------------------------------------------------------- FERRAMENTAS DE IA
    {
        id: 'chatgpt', categoria: 'ferr', titulo: 'ChatGPT (OpenAI)',
        chaves: ['chatgpt', 'openai', 'gpt', 'gpt 5', 'chat gpt'],
        resumo: 'O <strong>GPT 5</strong>, modelo por trás do ChatGPT, foi lançado pela OpenAI no início de <strong>agosto de 2025</strong>. A empresa o descreve como seu modelo mais inteligente e rápido até então. Ele é gratuito para todos, e os planos pagos têm mais limites de uso e acesso ao GPT 5 Pro.',
        detalhes: '<ul><li><strong>Promessas da OpenAI:</strong> respostas mais precisas, menos alucinações e menos “bajulação” (concordar demais com o usuário). A reportagem destaca que essas afirmações vêm da própria empresa e não foram verificadas de forma independente.</li><li><strong>Limites reconhecidos:</strong> a empresa admitiu limitações em memória persistente, autonomia e adaptação entre tarefas, e Sam Altman disse que o GPT 5 ainda não é AGI, pois não aprende continuamente sem ser retreinado.</li><li>Na pesquisa Stack Overflow 2025, o ChatGPT foi a ferramenta mais citada entre quem usa agentes de IA (81,7%).</li></ul>',
        aviso: 'Podem existir modelos e versões mais novos. Confira no site da OpenAI. Esta resposta descreve o que as fontes consultadas informavam.',
        fontes: [F.nbcGpt5, F.stack]
    },
    {
        id: 'gemini', categoria: 'ferr', titulo: 'Google Gemini',
        chaves: ['gemini', 'google gemini', 'bard', 'google assistente', 'assistente do google', 'ia do google', 'multimodal', 'multimodalidade'],
        resumo: 'O <strong>Gemini 3 Pro</strong> foi lançado pelo Google em prévia em <strong>18 de novembro de 2025</strong>. Ele lida com texto, imagens, vídeo, áudio e código, com janela de contexto de 1 milhão de tokens. Está no aplicativo Gemini, no modo IA da Busca do Google e em plataformas para desenvolvedores e empresas.',
        detalhes: '<ul><li><strong>Onde está:</strong> aplicativo Gemini, modo IA da Busca do Google, API para desenvolvedores (AI Studio) e plataformas empresariais como Vertex AI.</li><li>O Google afirma que o Gemini 3 liderou o ranking LMArena, com 1501 de Elo, e que reduziu a “bajulação”. São <strong>afirmações da própria empresa</strong>.</li><li><strong>Histórico de erros:</strong> em 2023, o chatbot do Google (então Bard) errou ao afirmar que o telescópio James Webb tirou a primeira imagem de um exoplaneta.</li></ul>',
        aviso: 'Podem existir versões mais novas desde novembro de 2025. Confira o site oficial do Google.',
        fontes: [F.gemini, F.techtarget]
    },
    {
        id: 'llama', categoria: 'ferr', titulo: 'Meta Llama',
        chaves: ['llama', 'lhama', 'llama 4', 'meta ia', 'meta', 'open source', 'codigo aberto', 'pesos abertos', 'ollama', 'whatsapp'],
        resumo: 'O <strong>Llama</strong> é a família de modelos da Meta de <strong>pesos abertos</strong>: desenvolvedores podem baixar e usar esses modelos dentro dos limites da licença. Segundo a TechCrunch, ele não é totalmente open source. O Llama 4, lançado em abril de 2025, tem as versões Scout e Maverick, e pode ser encontrado em Llama.com, na Hugging Face e em nuvens como AWS, Google Cloud e Microsoft Azure.',
        detalhes: '<ul><li><strong>Llama 4 (abril de 2025):</strong> Scout (17 bi de parâmetros ativos, 109 bi no total, contexto de 10 milhões de tokens) e Maverick (17 bi ativos, 400 bi no total, contexto de 1 milhão). O Behemoth, maior, ainda não havia sido lançado na data do artigo.</li><li><strong>Licença:</strong> empresas com mais de 700 milhões de usuários mensais precisam pedir uma licença especial à Meta.</li><li><strong>Controvérsias e limites:</strong> uso de posts do Instagram e do Facebook no treinamento, com difícil recusa pelos usuários; acusações de resultados inflados em testes (negadas por um executivo); e desempenho inferior em código: o Maverick marcou 40% no LiveCodeBench, contra 85% do GPT 5 (alto).</li></ul>',
        aviso: 'Artigo de outubro de 2025. A Meta pode ter lançado novos modelos desde então.',
        fontes: [F.tcLlama]
    },
    {
        id: 'copilot', categoria: 'ferr', titulo: 'Microsoft Copilot',
        chaves: ['copilot', 'microsoft copilot', 'copiloto', 'office 365', 'microsoft 365', 'word', 'excel', 'powerpoint', 'outlook', 'teams', 'desativar copilot', 'remover copilot'],
        resumo: 'O <strong>Microsoft Copilot</strong> é um assistente de IA para o trabalho, presente nos aplicativos do <strong>Microsoft 365</strong> (Word, Excel, PowerPoint, OneNote, Teams e Outlook) e em aplicativos próprios para web, computador e celular. Ele usa modelos de linguagem somados a dados da web e/ou da organização, sempre respeitando as permissões do usuário.',
        detalhes: '<ul><li><strong>Como funciona:</strong> acessa dados pelo <i>Microsoft Graph</i> e respeita as permissões do usuário.</li><li><strong>Níveis:</strong> o Copilot Chat básico vem com licenças elegíveis do Microsoft 365, e a experiência completa exige uma licença adicional.</li><li><strong>Dados corporativos:</strong> com contas de trabalho, os prompts e as respostas têm a mesma proteção contratual de emails e arquivos da empresa.</li><li><strong>Controle:</strong> administradores gerenciam os recursos no centro de administração, inclusive removendo o acesso ao Copilot Chat.</li><li>GitHub Copilot, Security Copilot e Copilot Studio são produtos separados, com licenças próprias.</li></ul>',
        aviso: 'Para desativar ou remover o Copilot no Windows, siga o suporte oficial da Microsoft: as instruções mudam com as atualizações do sistema.',
        fontes: [F.msCopilot, F.stack]
    },
    {
        id: 'claude', categoria: 'ferr', titulo: 'Claude (Anthropic)',
        chaves: ['claude', 'anthropic', 'claude code', 'claude ai', 'constitutional ai'],
        resumo: '<strong>Claude</strong> é uma família de modelos de linguagem da <strong>Anthropic</strong>, empresa fundada em 2021 por antigos funcionários da OpenAI e constituída como corporação de benefício público, segundo a IBM. Os modelos se dividem em Haiku (rápido e de baixo custo), Sonnet (equilíbrio) e Opus (o mais capaz), e estão disponíveis no Claude.ai, em aplicativos e por API. O <strong>Claude Code</strong> é uma ferramenta de linha de comando que lê e edita arquivos, roda comandos e testes e pesquisa na web.',
        detalhes: '<ul><li><strong>Modelos:</strong> na documentação da Anthropic consultada em dez/2026, os modelos atuais são Claude Fable 5.2, Opus 5.5, Sonnet 5.5 e Haiku 5.5, com janela de 1 milhão de tokens e conhecimento até junho de 2026.</li><li><strong>Segurança:</strong> a Anthropic usa a abordagem <i>Constitutional AI</i>, baseada em um documento público (a “constituição” do Claude) que orienta o comportamento do modelo.</li><li><strong>Limitações apontadas pela IBM (abr/2026):</strong> foco em texto, sem geração de imagens nem processamento nativo de áudio e vídeo como Gemini e ChatGPT; modelos fechados, só acessíveis pelos produtos e pela API da Anthropic; limites de uso do plano gratuito bem menores e variáveis; nomes de modelos inconsistentes, o que o próprio CEO reconheceu; Opus é o modelo mais caro; e o criador do Claude Code reconheceu problemas persistentes de qualidade de código.</li><li>Como qualquer modelo de linguagem, o Claude <strong>pode errar e inventar informações</strong>. Confira dados importantes (veja o tema sobre alucinações).</li></ul>',
        aviso: 'Leia com atenção crítica e confira as fontes independentes, principalmente a da IBM.',
        fontes: [F.ibmClaude, F.claudeDocs, F.techtarget]
    },
    {
        id: 'comparar', categoria: 'ferr', titulo: 'Comparação entre as IAs',
        chaves: ['comparacao', 'comparar', 'qual a melhor', 'a melhor ia', 'melhor ia', 'principais ias', 'as principais ias', 'diferenca entre ias', 'concorrentes', 'versus', 'vs', 'chatgpt vs gemini', 'ia mais usada', 'outras ias', 'quais ias existem'],
        resumo: 'Não existe uma IA “melhor” para tudo: a escolha depende do que você precisa fazer. O ChatGPT é o mais citado entre desenvolvedores, o Gemini é forte em multimodalidade e na integração com o Google, o Copilot vive dentro do Microsoft 365, o Llama e o Mistral oferecem pesos abertos e o Perplexity prioriza respostas com citações. <strong>Teste com a sua própria tarefa</strong> e sempre confira as respostas importantes.',
        detalhes: '<ul><li><strong>ChatGPT (OpenAI):</strong> lançou o GPT 5 em agosto de 2025, gratuito para todos, com limites maiores nos planos pagos.</li><li><strong>Gemini (Google):</strong> multimodal (texto, imagem, vídeo, áudio e código) e integrado à Busca e aos produtos do Google.</li><li><strong>Copilot (Microsoft):</strong> integrado ao Word, Excel, PowerPoint, Teams e Outlook, com acesso aos dados da organização respeitando permissões.</li><li><strong>Llama (Meta) e Mistral:</strong> modelos de pesos abertos que podem ser baixados e hospedados por desenvolvedores, com restrições de licença em alguns casos.</li><li><strong>DeepSeek:</strong> modelos abertos de origem chinesa, que chamaram atenção pelo custo declarado.</li><li><strong>Perplexity:</strong> buscador com IA que cita as fontes de cada resposta.</li><li><strong>NotebookLM:</strong> assistente que responde apenas com base nos documentos que você envia.</li><li><strong>Claude (Anthropic):</strong> modelos proprietários, fortes em texto e código segundo a IBM, mas sem geração de imagens.</li><li><strong>Uso entre desenvolvedores</strong> (entre quem usa agentes de IA): ChatGPT 81,7%, GitHub Copilot 67,9%, Gemini 47,4% e Claude Code 40,8%.</li></ul>',
        aviso: 'Esta comparação reúne descrições das próprias fontes, e não um teste de desempenho feito pelo projeto.',
        fontes: [F.nbcGpt5, F.gemini, F.msCopilot, F.tcLlama, F.ibmClaude, F.mistral, F.ieee, F.perplexity, F.notebooklm, F.stack]
    }
];
