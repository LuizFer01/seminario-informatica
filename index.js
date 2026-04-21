function irPara(idTela) {
    const corpo = document.body;
    document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
    document.getElementById(idTela).classList.add('ativa');

    // Lógica para alternar o fundo dinamicamente
    if (idTela === 'tela-inicial') {
        corpo.style.backgroundImage = "url('background.webp')";
        corpo.style.backgroundSize = "cover";
        corpo.style.backgroundPosition = "center";
        corpo.classList.remove('fundo-grade');
    } else {
        corpo.style.backgroundImage = "none";
        corpo.classList.add('fundo-grade');
        if(idTela === 'tela-sobre') resetarEnd();
    }
}

// Garante que o fundo da tela inicial carregue ao abrir o site
window.onload = () => irPara('tela-inicial');

const dadosEnd = [
    {
        chaves: ['seminario', 'seminário', 'projeto', 'apresentação', 'trabalho', 'evento', 'informática', 'informatica'],
        texto: "O <strong>Seminário de Informática</strong> é um projeto pedagógico central do <strong>Curso Técnico em Informática do Colégio Plano</strong>. <br><br>Neste projeto, os alunos são desafiados a explorar os diversos universos da tecnologia. Para esta edição, o tema escolhido foi a <strong>Inteligência Artificial</strong>, visando aprofundar o conhecimento sobre as ferramentas que estão moldando o futuro digital.",
        fontes: "Fonte: Coordenação Técnica / Equipe docente de informática - Colégio Plano",
    },
    {
        chaves: ['quem é você', 'quem é o end', 'o que você faz', 'end', 'quem criou', 'equipe', 'seu nome', 'propósito', 'ajuda'],
        texto: "Eu sou o <strong>End</strong>, um assistente virtual exclusivo desenvolvido pela <strong>equipe pedagógica de informática do Colégio Plano</strong> para auxiliar diretamente neste seminário. <br><br>Meu propósito é fornecer suporte técnico e informações precisas sobre IA para os alunos. No momento, meu 'banco de dados' é focado inteiramente neste projeto, por isso ainda não posso realizar outras tarefas fora deste contexto. <br><br><i>Curiosidade:</i> Minha meta de evolução é um dia me tornar tão eficiente quanto o <strong>J.A.R.V.I.S.</strong> (<i>Just A Rather Very Intelligent System</i>), a famosa inteligência artificial criada por Tony Stark no universo Marvel!",
        fontes: "Fontes: Documentação Interna / Wikipédia",
    },
    {
        chaves: ['ia?', 'ia', 'o que é', 'historia', 'surgiu', 'quem criou', 'alan', 'turing', 'origem', 'dartmouth', '1950', '1956', 'antigamente', 'quem é alan', 'inventor', 'inicio', 'começo', 'quem inventou', 'redes neurais', 'computação', 'maquinas pensam'],
        texto: "A Inteligência Artificial (IA) é o campo da ciência da computação dedicado a simular a inteligência humana. Hoje, ela é impulsionada pelas <strong>Redes Neurais Profundas</strong> (Deep Neural Networks), que são sistemas inspirados na arquitetura do cérebro humano.<br><br><strong>Marcos Históricos Técnicos:</strong><br>1. <strong>1950 (Turing)</strong>: Proposta do Teste de Turing, questionando se máquinas poderiam simular comportamento inteligente.<br>2. <strong>1956 (Nascimento)</strong>: Conferência de Dartmouth, onde a IA foi definida como campo de estudo oficial.<br>3. <strong>Atualidade</strong>: Vivemos a era das Redes Neurais Profundas, onde múltiplas camadas de processamento permitem que a IA reconheça padrões complexos em segundos.",
        fontes: "Fontes: IBM / Britannica / Alan Turing Institute",
    },
    {
        chaves: ['boa', 'positiva', 'melhor', 'vantagem', 'ajuda', 'e boa', 'é boa', 'ia é boa', 'beneficio', 'servir', 'utilidade', 'produtividade', 'facilita', 'porque usar', 'ajuda no trabalho', 'vanguarda'],
        texto: "A IA atua como um catalisador de produtividade. Graças às <strong>Redes Neurais Profundas</strong>, ela consegue processar informações que levariam anos para humanos em meros segundos.<br><br><strong>Vantagens Estratégicas:</strong><br>• <strong>Eficiência Operacional</strong>: Redução drástica de erros em tarefas repetitivas.<br>• <strong>Análise Preditiva</strong>: Capacidade de antecipar problemas antes que eles ocorram baseando-se em dados históricos.<br>• <strong>Acessibilidade</strong>: Tradução em tempo real e ferramentas de apoio para pessoas com deficiência.<br>Em suma, a IA não é uma substituta, mas uma extensão da inteligência humana.",
        fontes: "Fontes: Gartner / Microsoft / MIT Technology Review"
    },
    {
        chaves: ['lgpd', 'lei', 'privacidade', 'dados pessoais', 'proteção de dados', 'consentimento', 'anpd', 'vazamento', 'direito digital'],
        texto: "A <strong>Lei Geral de Proteção de Dados (Lei 13.709/2018)</strong> é o marco legal que protege a privacidade dos brasileiros. <br><br>No contexto da IA, a LGPD impõe limites rigorosos: <br>• <strong>Transparência:</strong> O usuário deve saber se seus dados estão sendo usados para treinar modelos de IA.<br>• <strong>Tratamento:</strong> Empresas só podem coletar o mínimo necessário (Minimização).<br>• <strong>Responsabilidade:</strong> En caso de vazamentos ou decisões automatizadas discriminatórias, as instituições respondem legalmente perante a ANPD (Autoridade Nacional de Proteção de Dados).",
        fontes: "Fontes: Governo Digital Brasil / Cartilha de IA e Ética / Lei 13.709",
    },
    {
        chaves: ['hardware', 'gpu', 'placa de vídeo', 'nvidia', 'processamento', 'onde roda', 'cpu'],
        texto: "O treinamento e execução de IAs exigem uma arquitetura de hardware específica. Enquanto a <strong>CPU</strong> é o 'cérebro' multitarefa, as <strong>GPUs (Unidades de Processamento Gráfico)</strong> são as verdadeiras estrelas aqui. <br><br>Empresas como a <strong>NVIDIA</strong> lideram o mercado pois suas placas possuem milhares de 'Cores' que realizam cálculos matemáticos simples de forma simultânea (processamento paralelo). Isso é essencial para as operações de matrizes que sustentam as redes neurais artificiais modernas.",
        fontes: "Fontes: NVIDIA AI Architecture / TechCrunch Hardware Review",
    },
    {
        chaves: ['deepfake', 'rosto', 'trocar voz', 'perigo', 'fraude', 'segurança digital'],
        texto: "<strong>Deepfake</strong> é uma técnica que utiliza Redes Adversárias Generativas (GANs) para sobrepor rostos ou vozes em vídeos/áudios com realismo assustador. <br><br>Embora tenha aplicações no cinema, representa um grande risco à <strong>Segurança Digital</strong>, podendo ser usado para fraudes bancárias, extorsão e desinformação (Fake News). O combate a essa tecnologia envolve a 'Criptografia de Mídia' e o desenvolvimento de IAs que detectam padrões artificiais imperceptíveis ao olho humano.",
        fontes: "Fontes: MIT Media Lab / Kaspersky Lab Security Report",
    },
    {
        chaves: ['machine learning', 'deep learning', 'aprendizado de máquina', 'diferença'],
        texto: "Embora pareçam iguais, existe uma hierarquia técnica:<br>• <strong>Machine Learning (ML):</strong> É a prática de usar algoritmos para analisar dados, aprender com eles e fazer previsões (ex: filtro de spam).<br>• <strong>Deep Learning (DL):</strong> É uma subcategoria do ML que utiliza redes neurais profundas com muitas camadas. Ele não precisa que um humano diga quais características procurar; o próprio sistema aprende a identificar padrões complexos, como um rosto em uma multidão ou o sentido de uma frase.",
        fontes: "Fontes: Oracle AI / IBM Data Science Guide",
    },
    {
        chaves: ['prompt', 'comando', 'escrever', 'instrução', 'o que é prompt', 'entrada', 'interação', 'falar com a ia', 'pedir', 'como usar', 'ajuste', 'melhorar resposta', 'comando de voz', 'engenharia de prompt'],
        texto: "Um <strong>Prompt</strong> é o ponto de contato entre a consciência humana e a lógica da máquina. É a instrução textual que guia a IA para gerar um resultado específico.<br><br><strong>Como otimizar seu Prompt:</strong><br>• <strong>Especificidade</strong>: Quanto mais detalhes você der, melhor será a resposta.<br>• <strong>Persona</strong>: Peça para a IA agir como um especialista (Ex: 'Aja como um Engenheiro de Software').<br>• <strong>Critérios de Saída</strong>: Defina se quer a resposta em tópicos, código ou um texto formal. Um prompt ruim gera 'ruído'; um prompt bom gera 'inteligência'.",
        fontes: "Fontes: OpenAI Prompt Guide / Alura Tech",
    },
    {
        chaves: ['A ia e segura?', 'A ia é segura', 'a ia e segura?', 'A IA é Segura?', 'A ia e segura?', 'confiavel', 'verdade', 'seguro', 'mentira', 'fake', 'alucinação', 'erro', 'errado', 'perigo', 'perigoso', 'mentir', 'fake news', 'real', 'é real', 'segurança', 'privacidade', 'vazamento', 'verdadeiro ou falso'],
        texto: "A confiabilidade da IA é um dos temas mais críticos da atualidade. O fenômeno técnico chamado <strong>Alucinação</strong> ocorre porque modelos de linguagem são probabilísticos, não factuais: eles prevêem a 'próxima palavra mais provável', mesmo que não seja verdade.<br><br><strong>Protocolo de Segurança:</strong><br>1. <strong>Validação Cruzada</strong>: Nunca use um dado da IA sem conferir em uma fonte oficial.<br>2. <strong>Sentido Crítico</strong>: Se a resposta parecer estranha, questione. A IA não entende o 'mundo real', ela entende padrões de texto.<br>3. <strong>Privacidade</strong>: Evite inserir dados pessoais sensíveis em chats de IA.",
        fontes: "Fontes: Google Safety Center / Microsoft AI Research",
    },
   {
        chaves: ['generativa', 'imagem', 'imagens', 'foto', 'fotos', 'criar', 'midjourney', 'dall-e', 'chatgpt', 'texto', 'video', 'musica', 'arte', 'gerar', 'desenho', 'ilustração'],
        texto: "A <strong>IA Generativa</strong> é um salto tecnológico onde a máquina passa de 'leitora' para 'autora'. Utilizando arquiteturas avançadas, ela 'imagina' novos conteúdos baseada no conhecimento prévio.<br><br>Exemplos como o <strong>ChatGPT</strong> para textos e <strong>Midjourney/DALL-E</strong> para imagens mostram o poder criativo dessas ferramentas. O diferencial é que ela não faz apenas uma colagem de coisas existentes, mas sim uma síntese original de trilhões de conexões neurais digitais para criar algo inédito a partir de um prompt.",
        fontes: "Fontes: NVIDIA / Adobe Firefly / OpenAI"
    },
    {
        chaves: ['futuro', 'emprego', 'vai substituir', 'evolução', 'amanhã', 'vagas', 'trabalho', 'profissão', 'carreira', 'estudo', 'novo mercado', 'habilidades', 'lifelong learning'],
        texto: "O futuro do trabalho será definido pela simbiose entre o homem e as máquinas. Profissões que dominarem as <strong>Redes Neurais Profundas</strong> estarão na vanguarda do mercado.<br><br><strong>O que esperar:</strong><br>• <strong>Novas Funções</strong>: Surgimento de cargos como 'Curador de IA' e 'Analista de Ética Algorítmica'.<br>• <strong>Evolução de Habilidades</strong>: O foco sairá do operacional e irá para o estratégico. No futuro, saber <strong>operar</strong> a IA será tão fundamental quanto saber ler e escrever hoje.",
        fontes: "Fontes: World Economic Forum / MIT Tech Review"
    },

    {
        chaves: ['etica', 'moral', 'vies', 'justiça', 'preconceito', 'responsabilidade', 'humano', 'algoritmo', 'direitos', 'privacidade', 'dados', 'viés', 'consciencia', 'leis de ia'],
        texto: "A ética é o pilar que sustenta o uso seguro da tecnologia. Como as <strong>Redes Neurais Profundas</strong> aprendem com a internet, elas podem acabar absorvendo e replicando preconceitos humanos (Vieses).<br><br><strong>Pontos Críticos:</strong><br>• <strong>Neutralidade</strong>: Lutar para que os algoritmos não discriminem grupos sociais.<br>• <strong>Transparência</strong>: O direito de saber por que uma IA tomou determinada decisão.<br>• <strong>Uso Responsável</strong>: Garantir que a tecnologia beneficie a humanidade sem comprometer a privacidade individual.",
        fontes: "Fontes: UNESCO AI Ethics / Microsoft Responsible AI"
    }
];

function verificarEnter(event) {
    if (event.key === 'Enter') processarPergunta();
}

function processarPergunta() {
    const input = document.getElementById('input-pergunta');
    const pergunta = input.value.toLowerCase().trim();
    const campoTexto = document.getElementById('campo-texto');
    const campoFontes = document.getElementById('campo-fontes');
    const btnReset = document.getElementById('btn-reset');

    if (pergunta === "") return;

    let respostaEncontrada = null;
    for (let item of dadosEnd) {
        if (item.chaves.some(chave => pergunta.includes(chave))) {
            respostaEncontrada = item;
            break;
        }
    }

    if (respostaEncontrada) {
        let htmlImagem = respostaEncontrada.imagem ? `<img src="${respostaEncontrada.imagem}" style="width:100%; border-radius:10px; margin-bottom:15px; border: 1px solid rgba(0,123,255,0.2)">` : "";
        campoTexto.innerHTML = htmlImagem + respostaEncontrada.texto;
        campoFontes.innerText = respostaEncontrada.fontes;
    } else {
        campoTexto.innerHTML = "Lamento, mas este tópico específico ainda não foi indexado no meu banco de dados técnico. <br><br>Para uma melhor experiência, tente consultar sobre: <strong>LGPD, Hardware (GPUs), Deepfake, Ética</strong> ou <strong>Machine Learning</strong>.";
        campoFontes.innerText = "";
    }

    btnReset.style.display = "block";
    input.value = "";
}

function resetarEnd() {
    document.getElementById('campo-texto').innerHTML = "Olá! Sou o assistente <strong>End</strong>. Para iniciarmos, digite uma <strong>palavra-chave</strong> ou uma <strong>pergunta breve</strong> sobre os temas do nosso seminário.";
    document.getElementById('campo-fontes').innerText = "";
    document.getElementById('btn-reset').style.display = "none";
    document.getElementById('input-pergunta').focus();
}

let emExecucao = false;
function reiniciarSorteio() {
    if (emExecucao) return;
    const display = document.getElementById('display');
    display.innerText = "000";
    display.style.color = "white";
    document.getElementById('status-msg').innerText = "Todos com o número em mãos";
}

function sortear() {
    if (emExecucao) return;
    emExecucao = true;
    const display = document.getElementById('display');
    const status = document.getElementById('status-msg');
    const total = 260;
    status.innerText = "Processando as Redes Neurais...";
    display.style.color = "white";

    const intervalo = setInterval(() => {
        const randomNum = Math.floor(Math.random() * total) + 1;
        display.innerText = randomNum.toString().padStart(3, '0');
    }, 50);

    setTimeout(() => {
        clearInterval(intervalo);
        const ganhador = Math.floor(Math.random() * total) + 1;
        display.innerText = ganhador.toString().padStart(3, '0');
        display.style.color = "#007bff"; 
        status.innerText = "Parabéns ao vencedor!";
        emExecucao = false;
    }, 9000); 
}