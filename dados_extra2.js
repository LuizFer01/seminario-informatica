/*
 * Banco de respostas do assistente End (parte 3: novas categorias).
 * Usa o objeto F, a lista CATEGORIAS e dadosEnd definidos em dados.js.
 * Mesmas regras: toda informação com fonte e nenhum hífen em texto visível.
 */

CATEGORIAS.push(
    { id: 'uso',   nome: 'Uso responsável' },
    { id: 'mitos', nome: 'Mitos e verdades' },
    { id: 'hist',  nome: 'Marcos e história' },
    { id: 'carr',  nome: 'Trabalho e economia' },
    { id: 'br',    nome: 'IA no Brasil' },
    { id: 'soc',   nome: 'Sociedade e cultura' },
    { id: 'glos',  nome: 'Glossário rápido' }
);

Object.assign(F, {
    ifla:      { t: 'IFLA: Como identificar notícias falsas', u: 'https://ifla.org/?p=110161' },
    ftcFamilia:{ t: 'FTC: Golpes de emergência familiar', u: 'https://consumer.ftc.gov/scams/family-emergency-scams' },
    reuters:   { t: 'Reuters Institute: Digital News Report 2025, resumo executivo', u: 'https://reutersinstitute.politics.ox.ac.uk/digital-news-report/2025/dnr-executive-summary' },
    deepBlue:  { t: 'IBM: Deep Blue', u: 'https://ibm.com/history/deep-blue' },
    alphaGo:   { t: 'Google DeepMind: AlphaGo', u: 'https://deepmind.google/research/breakthroughs/alphago/' },
    invernos:  { t: 'DataCamp: O que foi o inverno da IA', u: 'https://datacamp.com/blog/ai-winter' },
    alexnet:   { t: 'Wikipedia: AlexNet', u: 'https://en.wikipedia.org/wiki/AlexNet' },
    chatgptLanc:{ t: 'OpenAI: Apresentando o ChatGPT (30/11/2022)', u: 'https://openai.com/index/chatgpt/' },
    fmi:       { t: 'Fortune: FMI compara a IA a um tsunami no mercado de trabalho (14/05/2024)', u: 'https://fortune.com/2024/05/14/ai-tsunami-imf-chief-labor-market-job-loss/' },
    cnj:       { t: 'CNJ: Resolução nº 615/2025', u: 'https://atos.cnj.jus.br/atos/detalhar/6001' },
    copyrightOffice: { t: 'US Copyright Office: Relatório sobre IA, Parte 2 (29/01/2025)', u: 'https://copyright.gov/newsnet/2025/1060.html' },
    sagaftra:  { t: 'SAG AFTRA: IA e negociação coletiva', u: 'https://sagaftra.org/contracts-industry-resources/member-resources/artificial-intelligence/sag-aftra-ai-bargaining-and' },
    wimbledon: { t: 'ABC News: Wimbledon troca juízes de linha por tecnologia (09/10/2024)', u: 'https://abcnews.go.com/Sports/wireStory/wimbledon-tennis-tournament-ai-make-line-calls-break-114632668' },
    ibmOverfit:{ t: 'IBM: Overfitting e underfitting', u: 'https://www.ibm.com/think/topics/overfitting-vs-underfitting' },
    ibmTemp:   { t: 'IBM: O que é a temperatura de um LLM', u: 'https://www.ibm.com/think/topics/llm-temperature' },
    ibmFine:   { t: 'IBM: O que é fine tuning', u: 'https://ibm.com/think/topics/fine-tuning' },
    ibmParam:  { t: 'IBM: O que são parâmetros de LLM', u: 'https://www.ibm.com/think/topics/llm-parameters' }
});

dadosEnd.push(

    // ---------------------------------------------------------------- USO RESPONSÁVEL
    {
        id: 'checar', categoria: 'uso', titulo: 'Como conferir uma informação',
        chaves: ['como conferir', 'conferir uma informacao', 'conferir informacao', 'checar informacao', 'verificar noticia', 'noticia falsa', 'checagem', 'como saber se e verdade', 'fonte confiavel', 'ifla'],
        resumo: 'Conferir antes de repetir é o hábito mais útil da era da IA. A <strong>IFLA</strong>, federação internacional de bibliotecas, publica uma infografia com <strong>oito passos simples</strong> para checar se uma notícia é verdadeira, traduzida para dezenas de idiomas. No Digital News Report 2025, <strong>58%</strong> das pessoas disseram se preocupar com a dificuldade de distinguir o verdadeiro do falso nas notícias online. Com respostas de IA, o cuidado é o mesmo: trate o texto como ponto de partida e procure a origem.',
        detalhes: '<ul><li><strong>IFLA:</strong> a infografia se baseia em um artigo da FactCheck.org de 2016 e foi traduzida para 36 idiomas.</li><li><strong>Reuters Institute (2025):</strong> marcas de notícias confiáveis continuam sendo a primeira escolha para verificar informações, mas os mais jovens recorrem mais a redes sociais e chatbots para isso.</li><li><strong>Dica do projeto:</strong> peça sempre a fonte, abra o link e compare com pelo menos uma segunda fonte independente.</li></ul>',
        aviso: 'Os oito passos da IFLA não estão listados aqui; consulte a infografia na fonte. A dica final é uma boa prática do projeto, não uma regra da IFLA.',
        fontes: [F.ifla, F.reuters]
    },
    {
        id: 'golpes', categoria: 'uso', titulo: 'Golpes com voz clonada e deepfake',
        chaves: ['golpes com voz clonada', 'golpe com voz clonada', 'voz clonada', 'clonagem de voz', 'golpe do parente', 'golpe familiar', 'sequestro falso', 'golpe por telefone', 'clone de voz'],
        resumo: 'Golpistas podem usar IA para imitar a <strong>voz de um parente</strong> e ligar pedindo dinheiro com urgência, dizendo que houve um acidente ou uma prisão. A FTC, órgão de defesa do consumidor dos Estados Unidos, tem alertas específicos sobre <strong>golpes de emergência familiar</strong>. A regra central é não agir sob pressão: desligue e <strong>ligue de volta para o número que você já conhece</strong> da pessoa.',
        detalhes: '<ul><li>O golpe depende de <strong>urgência e emoção</strong>. Pedidos de pagamento por transferência, cartões ou criptomoedas são sinais de alerta.</li><li>Combinar uma <strong>palavra de segurança</strong> em família é uma prática que ajuda a confirmar a identidade.</li><li>Verifique por outro canal antes de transferir qualquer valor.</li></ul>',
        aviso: 'A FTC é uma agência dos Estados Unidos; no Brasil, registre ocorrência na polícia e avise o banco. A palavra de segurança é sugestão do projeto.',
        fontes: [F.ftcFamilia]
    },

    // ---------------------------------------------------------------- MITOS E VERDADES
    {
        id: 'mitos', categoria: 'mitos', titulo: 'Mitos e verdades sobre IA',
        chaves: ['mito', 'mitos', 'mitos e verdades', 'verdade ou mito', 'mitos sobre ia', 'ia pensa', 'ia entende', 'ia sabe tudo', 'ia nunca erra', 'ia e neutra', 'ia vai dominar'],
        resumo: 'Quatro ideias comuns e o que as fontes dizem. <strong>“A IA é consciente.”</strong> Mito: hoje só existem IAs estreitas, que fazem tarefas específicas. <strong>“A IA nunca erra.”</strong> Mito: ela pode produzir alucinações, respostas plausíveis e falsas. <strong>“A IA é neutra.”</strong> Mito: ela pode reproduzir vieses dos dados. <strong>“Só quem trabalha com tecnologia será afetado.”</strong> Mito: o FMI estima que cerca de 40% dos empregos no mundo serão afetados.',
        detalhes: '<ul><li><strong>Estreita, não geral:</strong> a IBM afirma que a IA geral e a superinteligência ainda são teóricas.</li><li><strong>Alucinações:</strong> a TechTarget explica que o modelo gera texto provável, não necessariamente verdadeiro.</li><li><strong>Viés:</strong> a IBM mostra que dados e decisões de projeto podem gerar resultados injustos.</li><li><strong>Empregos:</strong> afetar não é o mesmo que eliminar; muitas funções serão transformadas.</li></ul>',
        aviso: 'Os números de impacto no trabalho são estimativas de exposição, não previsões de demissões.',
        fontes: [F.tipos, F.techtarget, F.vies, F.fmi]
    },

    // ---------------------------------------------------------------- MARCOS E HISTÓRIA
    {
        id: 'deepblue', categoria: 'hist', titulo: 'Deep Blue e AlphaGo: máquinas que venceram campeões',
        chaves: ['deep blue', 'kasparov', 'xadrez', 'alphago', 'lee sedol', 'go', 'jogo de go', 'campeao', 'maquina vence humano'],
        resumo: 'Em <strong>1997</strong>, o computador <strong>Deep Blue</strong>, da IBM, venceu o campeão mundial de xadrez Garry Kasparov em um match oficial. Em <strong>2016</strong>, o <strong>AlphaGo</strong>, do Google DeepMind, venceu o campeão Lee Sedol no jogo de Go, considerado muito mais complexo que o xadrez. Os dois marcos mostram caminhos diferentes: força bruta de cálculo e regras escritas por especialistas no primeiro, aprendizado por redes neurais e por jogar contra si mesmo no segundo.',
        detalhes: '<ul><li><strong>Deep Blue:</strong> foi projetado para avaliar um número enorme de posições por segundo.</li><li><strong>AlphaGo:</strong> combinou redes neurais profundas com busca, aprendendo com partidas de humanos e depois com partidas contra si mesmo. Venceu Lee Sedol por 4 a 1.</li><li>Ambos eram sistemas <strong>estreitos</strong>: excelentes no jogo, sem capacidade fora dele.</li></ul>',
        aviso: 'Os detalhes técnicos seguem as páginas das próprias empresas, que têm interesse em destacar suas conquistas.',
        fontes: [F.deepBlue, F.alphaGo]
    },
    {
        id: 'invernos', categoria: 'hist', titulo: 'Os invernos da IA',
        chaves: ['inverno da ia', 'invernos da ia', 'ai winter', 'inverno', 'bolha de ia', 'promessas exageradas', 'historia da ia'],
        resumo: 'O termo <strong>“inverno da IA”</strong> descreve períodos em que o entusiasmo e o dinheiro para pesquisas em inteligência artificial caíram, depois de promessas que a tecnologia da época não cumpriu. Ocorreram principalmente entre os anos 1970 e o início dos anos 1990. A lição da história é parecida com a de hoje: <strong>expectativas exageradas</strong> costumam ser seguidas de decepção, e o progresso real vem em ondas.',
        detalhes: '<ul><li>Faltavam computadores potentes, dados em quantidade e algoritmos melhores.</li><li>Os períodos de baixa convivem com avanços silenciosos que depois alimentaram a retomada.</li><li>Debates atuais sobre uma possível bolha de IA retomam essa comparação, sem consenso entre especialistas.</li></ul>',
        aviso: 'As datas exatas dos invernos variam entre autores.',
        fontes: [F.invernos]
    },
    {
        id: 'alexnet', categoria: 'hist', titulo: 'AlexNet (2012) e o lançamento do ChatGPT (2022)',
        chaves: ['alexnet', 'imagenet', '2012', 'chatgpt lancamento', 'lancamento do chatgpt', '30 de novembro', 'quando surgiu o chatgpt', 'marco da ia', 'deep learning explodiu'],
        resumo: 'Dois marcos recentes mudaram a percepção pública da IA. Em <strong>2012</strong>, a rede neural <strong>AlexNet</strong> venceu a competição de reconhecimento de imagens ImageNet por ampla margem, impulsionando o aprendizado profundo. Em <strong>30 de novembro de 2022</strong>, a OpenAI lançou o <strong>ChatGPT</strong>, que levou os modelos de linguagem ao grande público. Entre um e outro, vieram o Transformer, os grandes modelos e a corrida atual por assistentes.',
        detalhes: '<ul><li><strong>AlexNet:</strong> mostrou que redes profundas treinadas em GPUs podiam superar métodos tradicionais em visão computacional.</li><li><strong>ChatGPT:</strong> foi lançado como uma prévia de pesquisa, aberta a testes gratuitos.</li></ul>',
        aviso: 'A página da OpenAI é uma fonte do próprio fabricante; a Wikipedia é uma fonte aberta, útil como ponto de partida.',
        fontes: [F.alexnet, F.chatgptLanc]
    },

    // ---------------------------------------------------------------- TRABALHO E ECONOMIA
    {
        id: 'fmi', categoria: 'carr', titulo: 'FMI: quantos empregos a IA afeta?',
        chaves: ['fmi', 'quantos empregos', 'fundo monetario', 'georgieva', 'tsunami', 'empregos afetados', '40 por cento dos empregos', 'desemprego por ia', 'economia e ia'],
        resumo: 'Kristalina Georgieva, que dirige o <strong>FMI</strong>, comparou a IA a um <strong>“tsunami”</strong> no mercado de trabalho, em maio de 2024. O relatório do FMI de janeiro de 2024 estimou que cerca de <strong>40% dos empregos no mundo</strong> devem ser afetados, e perto de <strong>60% nas economias avançadas</strong>. Ela disse que a IA pode aumentar muito a produtividade, mas também a desigualdade, e que há pouco tempo para preparar pessoas e empresas.',
        detalhes: '<ul><li>A matéria nota que o trabalho de escritório tende a ser mais afetado que o manual.</li><li>“Afetado” inclui tanto <strong>substituição</strong> quanto <strong>complemento</strong> do trabalho humano.</li><li>Para o estudante, a recomendação geral é combinar conhecimento técnico, pensamento crítico e capacidade de aprender continuamente.</li></ul>',
        aviso: 'São estimativas de 2024 e podem ter sido atualizadas. A última recomendação é opinião do projeto, não do FMI.',
        fontes: [F.fmi]
    },

    // ---------------------------------------------------------------- IA NO BRASIL
    {
        id: 'cnj', categoria: 'br', titulo: 'IA no Judiciário brasileiro (CNJ)',
        chaves: ['cnj', 'judiciario', 'juiz', 'juizes', 'tribunal', 'resolucao 615', 'ia no direito', 'sentenca', 'advogado'],
        resumo: 'O <strong>Conselho Nacional de Justiça (CNJ)</strong> editou a <strong>Resolução nº 615/2025</strong>, que trata do desenvolvimento, da utilização e da governança de soluções de inteligência artificial no Poder Judiciário brasileiro. O objetivo é permitir o uso da tecnologia com <strong>transparência, segurança e supervisão humana</strong>, preservando os direitos fundamentais e a responsabilidade do magistrado pelas decisões.',
        detalhes: '<ul><li>A norma se aplica aos tribunais do país, com exceção do Supremo Tribunal Federal.</li><li>Ela trata de governança, classificação de riscos e proteção de dados nas soluções de IA do Judiciário.</li><li>Para detalhes de artigos e prazos, consulte o texto oficial na fonte.</li></ul>',
        aviso: 'Este resumo é geral e não substitui a leitura do ato oficial, que pode ser alterado por normas posteriores.',
        fontes: [F.cnj]
    },

    // ---------------------------------------------------------------- SOCIEDADE E CULTURA
    {
        id: 'arteautoral', categoria: 'soc', titulo: 'Arte feita por IA tem direito autoral?',
        chaves: ['arte feita por ia', 'arte com ia', 'arte de ia', 'obra de ia', 'imagem gerada por ia', 'artista', 'autoria', 'quem e o autor', 'copyright office'],
        resumo: 'Nos Estados Unidos, o <strong>Copyright Office</strong> concluiu, em <strong>29 de janeiro de 2025</strong>, que saídas de IA generativa só podem ser protegidas quando um <strong>autor humano</strong> determina elementos expressivos suficientes. Apenas escrever prompts não basta. Usar IA como auxílio, ou incluir material gerado por IA em uma obra maior feita por humanos, não impede a proteção da obra.',
        detalhes: '<ul><li>O Escritório afirmou que os princípios atuais do direito autoral são flexíveis o bastante e que não é preciso mudar a lei.</li><li>A conclusão considerou mais de 10 mil comentários públicos.</li><li>A Parte 3 do relatório, sobre o treinamento de modelos com obras protegidas, ainda não havia sido publicada na data da fonte.</li></ul>',
        aviso: 'Vale para os Estados Unidos. No Brasil, a Lei de Direitos Autorais tem regras próprias e o tema segue em debate.',
        fontes: [F.copyrightOffice]
    },
    {
        id: 'cinema', categoria: 'soc', titulo: 'Cinema e atores: a greve de 2023 e a IA',
        chaves: ['cinema', 'hollywood', 'ator', 'atores', 'atriz', 'sag aftra', 'greve de hollywood', 'replica digital', 'dublagem', 'filme com ia'],
        resumo: 'Em <strong>julho de 2023</strong>, atores do sindicato <strong>SAG AFTRA</strong> entraram em greve, em parte porque os estúdios não queriam oferecer proteções justas contra a IA. A greve terminou em <strong>novembro de 2023</strong> com um acordo que inclui regras inéditas sobre <strong>réplicas digitais</strong>, ratificado pelos membros em dezembro. O caso virou referência de como categorias profissionais negociam o uso da IA.',
        detalhes: '<ul><li>Em março de 2023, o sindicato já havia declarado o tema como assunto obrigatório de negociação.</li><li>A página consultada não detalha cláusulas de consentimento e compensação; para isso, é preciso ler o contrato.</li></ul>',
        aviso: 'Os detalhes do contrato não foram verificados aqui. O resumo cobre apenas datas e o fato do acordo.',
        fontes: [F.sagaftra]
    },
    {
        id: 'esporte', categoria: 'soc', titulo: 'Esporte: IA nas linhas de Wimbledon',
        chaves: ['esporte', 'esportes', 'tenis', 'wimbledon', 'juiz de linha', 'arbitragem', 'var', 'futebol', 'hawk eye'],
        resumo: 'O torneio de tênis de <strong>Wimbledon</strong> anunciou, em <strong>9 de outubro de 2024</strong>, que a partir de <strong>2025</strong> os juízes de linha deixariam de marcar “out” e “falta”, e essas decisões passariam a ser feitas por sistema eletrônico. A tecnologia se apoia no rastreamento da bola e na marcação eletrônica de linhas, já usados no torneio há muitos anos. A CEO do All England Club defendeu que a tecnologia é confiável e busca máxima precisão.',
        detalhes: '<ul><li>O clube testou o sistema durante o torneio de 2024.</li><li>A mudança abriu o debate entre <strong>precisão</strong> e <strong>tradição</strong>, e sobre o papel das pessoas na arbitragem.</li></ul>',
        aviso: 'A fonte é uma matéria de agência de notícias de 2024; regras de torneios mudam com frequência.',
        fontes: [F.wimbledon]
    },
    {
        id: 'jornalismo', categoria: 'soc', titulo: 'Jornalismo e chatbots de IA',
        chaves: ['jornalismo', 'jornal', 'noticias', 'noticia', 'imprensa', 'reuters institute', 'chatbot para noticias', 'jornalista'],
        resumo: 'Segundo o <strong>Digital News Report 2025</strong>, do Reuters Institute, em média <strong>7%</strong> das pessoas usam chatbots de IA para notícias toda semana, e <strong>15%</strong> entre os menores de 25 anos. O ChatGPT é o mais usado para isso (4%). Os entrevistados esperam notícias mais baratas e atualizadas, mas também <strong>menos confiáveis</strong>, e preferem cenários em que humanos supervisionem o conteúdo.',
        detalhes: '<ul><li>Na Índia, 18% usam chatbots semanalmente para notícias; no Reino Unido, 3%.</li><li>A desconfiança em relação à IA nas notícias é maior na Europa do que nos Estados Unidos.</li></ul>',
        aviso: 'Pesquisa de 2025 com percentuais médios entre países; o quadro muda rápido.',
        fontes: [F.reuters]
    },

    // ---------------------------------------------------------------- GLOSSÁRIO
    {
        id: 'overfitting', categoria: 'glos', titulo: 'Glossário: overfitting e underfitting',
        chaves: ['overfitting', 'underfitting', 'sobreajuste', 'memorizar', 'generalizar', 'generalizacao', 'regularizacao', 'dropout', 'early stopping'],
        resumo: '<strong>Overfitting</strong> acontece quando o modelo é complexo demais e <strong>memoriza os dados de treino</strong>, inclusive o ruído: vai bem no treino e mal em dados novos. <strong>Underfitting</strong> é o oposto: o modelo é simples demais e vai mal até no treino. O objetivo do treinamento é achar o equilíbrio para que o modelo <strong>generalize</strong>.',
        detalhes: '<ul><li><strong>Sinal de overfitting:</strong> erro baixo no treino e alto no teste.</li><li><strong>Como evitar:</strong> regularização, aumento de dados, simplificar o modelo, validação cruzada e parada antecipada (early stopping).</li><li><strong>Como evitar underfitting:</strong> aumentar a complexidade, treinar por mais tempo e melhorar os dados.</li></ul>',
        fontes: [F.ibmOverfit]
    },
    {
        id: 'temperatura', categoria: 'glos', titulo: 'Glossário: temperatura de um modelo',
        chaves: ['temperatura', 'temperature', 'aleatoriedade', 'criatividade da ia', 'top p', 'top k', 'respostas diferentes', 'por que a resposta muda'],
        resumo: '<strong>Temperatura</strong> é um parâmetro que controla a <strong>aleatoriedade</strong> do texto gerado. Valores baixos favorecem os tokens mais prováveis e geram respostas mais coerentes e consistentes. Valores altos aumentam a variedade. É por isso que o mesmo pedido pode render respostas diferentes.',
        detalhes: '<ul><li><strong>Baixa:</strong> indicada para precisão, como documentação técnica e atendimento.</li><li><strong>Alta:</strong> indicada para escrita criativa e geração de ideias.</li><li>A IBM ressalva que temperatura nem sempre equivale a criatividade: o efeito é mais bem descrito como saídas menos determinadas pelos dados de treino.</li></ul>',
        fontes: [F.ibmTemp]
    },
    {
        id: 'finetuning', categoria: 'glos', titulo: 'Glossário: fine tuning',
        chaves: ['fine tuning', 'finetuning', 'ajuste fino', 'lora', 'peft', 'transfer learning', 'personalizar modelo', 'treinar com meus dados'],
        resumo: '<strong>Fine tuning</strong> é adaptar um modelo já treinado a uma tarefa ou área específica, com treinamento adicional em um conjunto de dados menor. Serve para ajustar estilo, incluir conhecimento de domínio, como jurídico ou médico, e incorporar dados próprios. Custa muito menos que treinar do zero, mas não é gratuito.',
        detalhes: '<ul><li><strong>Riscos:</strong> esquecimento catastrófico, custo computacional, necessidade de várias rodadas de ajuste e overfitting com poucos dados.</li><li><strong>Métodos eficientes (PEFT):</strong> alteram só parte dos parâmetros; exemplos são adaptadores e LoRA.</li></ul>',
        aviso: 'A fonte não compara com RAG; veja o tema sobre RAG neste assistente.',
        fontes: [F.ibmFine]
    },
    {
        id: 'parametros', categoria: 'glos', titulo: 'Glossário: parâmetros de um modelo',
        chaves: ['parametro', 'parametros', 'pesos', 'hiperparametro', 'hiperparametros', 'bilhoes de parametros', 'tamanho do modelo', 'peso do modelo', 'viés e pesos'],
        resumo: 'Os <strong>parâmetros</strong> de um modelo são os valores que ele ajusta durante o treinamento: <strong>pesos</strong>, que indicam a importância de cada entrada, e <strong>vieses</strong> (bias), valores constantes somados ao sinal. Modelos grandes podem ter bilhões deles. Já os <strong>hiperparâmetros</strong>, como temperatura e taxa de aprendizado, são definidos de fora e orientam o aprendizado.',
        detalhes: '<ul><li>Pesos e vieses são ajustados por retropropagação (backpropagation).</li><li>Modelos menores exigem menos computação, mas captam padrões complexos com menos capacidade.</li><li>Número de camadas também é um hiperparâmetro: camadas demais podem causar overfitting.</li></ul>',
        aviso: 'Mais parâmetros não significam, sozinhos, um modelo melhor.',
        fontes: [F.ibmParam]
    }
);
