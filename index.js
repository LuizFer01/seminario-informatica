/*
 * Seminário de Informática: Inteligência Artificial (Colégio Plano)
 * Interface: navegação entre telas, assistente "End" e sorteador.
 * Os textos ficam nos arquivos de dados e a lógica de busca em busca.js.
 */

// ---------- Navegação entre telas ----------
function irPara(idTela) {
    document.querySelectorAll('.tela').forEach(t => t.classList.remove('ativa'));
    document.getElementById(idTela).classList.add('ativa');

    // O fundo muda só por classes CSS (nada de estilo escrito pelo JavaScript).
    const naInicial = idTela === 'tela-inicial';
    document.body.classList.toggle('fundo-imagem', naInicial);
    document.body.classList.toggle('fundo-grade', !naInicial);

    if (idTela === 'tela-sobre') resetarEnd();
    window.scrollTo(0, 0);
}

// ---------- Assistente End ----------
const MENSAGEM_BOAS_VINDAS = 'Olá! Sou o assistente <strong>End</strong>. Digite uma <strong>palavra chave</strong> ou uma <strong>pergunta breve</strong> sobre Inteligência Artificial, ou escolha um tema abaixo. Toda resposta mostra as fontes para você conferir.';
const MENSAGEM_NAO_ENCONTRADO = 'Não encontrei este assunto no meu banco de respostas. Eu funciono por palavras chave e só respondo o que tem fonte registrada.<br><br>Tente uma destas palavras: <strong>LGPD, deepfake, alucinação, machine learning, prompt, Gemini</strong> ou escolha um tema na lista abaixo.';
const QTD_SUGESTOES = 6;
let temaAtual = null;

const campoTexto = document.getElementById('campo-texto');
const campoFontes = document.getElementById('campo-fontes');
const inputPergunta = document.getElementById('input-pergunta');
const btnReset = document.getElementById('btn-reset');
const btnLink = document.getElementById('btn-link');

function criarElemento(tag, classe, texto) {
    const el = document.createElement(tag);
    if (classe) el.className = classe;
    if (texto) el.textContent = texto;
    return el;
}

// Monta a resposta: resumo, "Ler mais" (detalhes), aviso e fontes com link.
// Segurança: só os textos fixos dos arquivos de dados entram como HTML.
// O que o visitante digita nunca vai para innerHTML.
function mostrarResposta(item) {
    temaAtual = item.id;
    btnLink.hidden = false;
    campoTexto.classList.remove('animar');
    void campoTexto.offsetWidth; // reinicia a animação de entrada
    campoTexto.classList.add('animar');

    campoTexto.innerHTML = '';
    campoTexto.appendChild(criarElemento('div', 'resposta-titulo', item.titulo));

    const resumo = criarElemento('div', 'resposta-resumo');
    resumo.innerHTML = item.resumo;
    campoTexto.appendChild(resumo);

    if (item.detalhes) {
        const det = document.createElement('details');
        det.className = 'resposta-detalhes';
        det.appendChild(criarElemento('summary', '', 'Ler mais'));
        const corpo = criarElemento('div', 'resposta-detalhes-corpo');
        corpo.innerHTML = item.detalhes;
        det.appendChild(corpo);
        campoTexto.appendChild(det);
    }

    if (item.aviso) {
        const aviso = criarElemento('div', 'resposta-aviso');
        aviso.appendChild(criarElemento('strong', '', 'Atenção: '));
        aviso.appendChild(document.createTextNode(item.aviso));
        campoTexto.appendChild(aviso);
    }

    campoFontes.innerHTML = '';
    if (item.fontes && item.fontes.length) {
        campoFontes.appendChild(criarElemento('div', 'fontes-titulo', 'Fontes (consultadas em ' + DATA_CONSULTA + ')'));
        const lista = document.createElement('ul');
        item.fontes.forEach(f => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = f.u;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.textContent = f.t;
            li.appendChild(a);
            lista.appendChild(li);
        });
        campoFontes.appendChild(lista);
    } else if (item.fonteTexto) {
        campoFontes.appendChild(criarElemento('div', 'fontes-titulo', item.fonteTexto));
    }
}

function processarPergunta() {
    const pergunta = inputPergunta.value.trim();
    if (pergunta === '') return;

    const resposta = encontrarResposta(pergunta);
    if (resposta) {
        mostrarResposta(resposta);
    } else {
        temaAtual = null;
        campoTexto.innerHTML = MENSAGEM_NAO_ENCONTRADO;
        campoFontes.innerHTML = '';
        btnLink.hidden = true;
    }

    btnReset.hidden = false;
    inputPergunta.value = '';
}

// Usado pelos botões de sugestão: preenche a pergunta e envia.
function perguntar(texto) {
    inputPergunta.value = texto;
    processarPergunta();
}

function abrirTema(id) {
    const item = dadosEnd.find(d => d.id === id);
    if (!item) return;
    mostrarResposta(item);
    btnReset.hidden = false;
    campoTexto.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// Sorteia um tema diferente do atual.
function temaAleatorio() {
    const outros = dadosEnd.filter(d => d.id !== temaAtual && d.categoria !== 'sobre');
    abrirTema(outros[Math.floor(Math.random() * outros.length)].id);
}

// Link direto para o tema atual (ex.: index.html#lgpd), para compartilhar.
function copiarLink() {
    if (!temaAtual) return;
    const url = location.href.split('#')[0] + '#' + temaAtual;
    const avisar = texto => {
        btnLink.textContent = texto;
        setTimeout(() => { btnLink.textContent = 'Copiar link deste tema'; }, 2000);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(() => avisar('Link copiado'), () => avisar(url));
    } else {
        avisar(url);
    }
}

function resetarEnd() {
    temaAtual = null;
    campoTexto.innerHTML = MENSAGEM_BOAS_VINDAS;
    campoFontes.innerHTML = '';
    btnReset.hidden = true;
    btnLink.hidden = true;
    inputPergunta.focus();
}

// Mostra poucas sugestões, sorteadas da reserva (SUGESTOES fica em dados.js).
function criarSugestoes() {
    const area = document.getElementById('sugestoes');
    area.innerHTML = '';
    embaralhar(SUGESTOES).slice(0, QTD_SUGESTOES).forEach(texto => {
        const botao = criarElemento('button', 'chip', texto);
        botao.type = 'button';
        botao.addEventListener('click', () => perguntar(texto));
        area.appendChild(botao);
    });
}

// Lista de todos os temas, agrupados por categoria.
function criarTemas() {
    const area = document.getElementById('temas');
    CATEGORIAS.forEach(cat => {
        const itens = dadosEnd.filter(d => d.categoria === cat.id);
        if (!itens.length) return;
        const grupo = criarElemento('div', 'tema-grupo');
        grupo.appendChild(criarElemento('div', 'tema-grupo-nome', cat.nome));
        const chips = criarElemento('div', 'tema-chips');
        itens.forEach(item => {
            const b = criarElemento('button', 'chip', item.titulo);
            b.type = 'button';
            b.addEventListener('click', () => abrirTema(item.id));
            chips.appendChild(b);
        });
        grupo.appendChild(chips);
        area.appendChild(grupo);
    });
}

// Números animados da tela inicial (calculados a partir do próprio banco de respostas).
function animarNumeros() {
    const fontes = new Set();
    dadosEnd.forEach(d => d.fontes.forEach(f => fontes.add(f.u)));
    const alvos = { 'stat-temas': dadosEnd.length, 'stat-cats': CATEGORIAS.length, 'stat-fontes': fontes.size };
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    Object.entries(alvos).forEach(([id, alvo]) => {
        const el = document.getElementById(id);
        if (reduzir) { el.textContent = alvo; return; }
        const inicio = performance.now(), duracao = 1400;
        const passo = agora => {
            const t = Math.min((agora - inicio) / duracao, 1);
            el.textContent = Math.round(alvo * (1 - Math.pow(1 - t, 3)));
            if (t < 1) requestAnimationFrame(passo);
        };
        requestAnimationFrame(passo);
    });
}

// Link direto: index.html#lgpd abre o End já no tema pedido.
// Funciona ao abrir a página e também quando o endereço muda com ela aberta.
function abrirTemaDoEndereco() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && dadosEnd.some(d => d.id === id)) {
        irPara('tela-sobre');
        abrirTema(id);
    }
}

// ---------- Sorteador ----------
const SORTEIO = {
    total: 200,          // sorteia números de 1 até este valor
    duracaoMs: 9000,     // tempo da "contagem" antes do resultado
    intervaloMs: 50      // velocidade com que os números trocam na tela
};

const display = document.getElementById('display');
const statusMsg = document.getElementById('status-msg');
const btnSortear = document.getElementById('btn-sortear');
const btnReiniciar = document.getElementById('btn-reiniciar');

let emExecucao = false;
const jaSorteados = new Set();  // Set: consulta rápida e sem repetição

function numeroAleatorio(maximo) {
    return Math.floor(Math.random() * maximo) + 1;
}

function formatarNumero(n) {
    return n.toString().padStart(3, '0');
}

function atualizarHistorico() {
    const lista = [...jaSorteados].map(formatarNumero).join(' | ');
    document.getElementById('historico').textContent = lista ? 'Já sorteados: ' + lista : '';
}

function definirBotoes(desabilitado) {
    btnSortear.disabled = desabilitado;
    btnReiniciar.disabled = desabilitado;
}

// Mapa com uma célula por número: mostra por onde o sorteio "varre" e quais já saíram.
function criarMapa() {
    const mapa = document.getElementById('mapa');
    for (let n = 1; n <= SORTEIO.total; n++) mapa.appendChild(document.createElement('i'));
}

function celula(n) {
    return document.getElementById('mapa').children[n - 1];
}

function limparDestaques() {
    document.querySelectorAll('#mapa .destaque, #mapa .varrendo').forEach(c => c.classList.remove('destaque', 'varrendo'));
}

function reiniciarSorteio() {
    if (emExecucao) return;
    document.querySelectorAll('#mapa i').forEach(c => { c.className = ''; });
    display.textContent = '000';
    display.classList.remove('vencedor', 'pop');
    statusMsg.textContent = 'Todos com o número em mãos';
    jaSorteados.clear();
    atualizarHistorico();
}

function sortear() {
    if (emExecucao) return;

    if (jaSorteados.size >= SORTEIO.total) {
        statusMsg.textContent = 'Todos os números já foram sorteados. Clique em Reiniciar.';
        return;
    }

    // Só entram no sorteio os números que ainda não saíram.
    const restantes = [];
    for (let n = 1; n <= SORTEIO.total; n++) {
        if (!jaSorteados.has(n)) restantes.push(n);
    }
    const ganhador = restantes[Math.floor(Math.random() * restantes.length)];

    emExecucao = true;
    definirBotoes(true);
    statusMsg.textContent = 'Sorteando...';
    display.classList.remove('vencedor', 'pop');
    limparDestaques();

    // A troca rápida de números é só efeito visual: o ganhador já foi escolhido acima.
    let anterior = null;
    const intervalo = setInterval(() => {
        const n = numeroAleatorio(SORTEIO.total);
        display.textContent = formatarNumero(n);
        if (anterior) anterior.classList.remove('varrendo');
        anterior = celula(n);
        anterior.classList.add('varrendo');
    }, SORTEIO.intervaloMs);

    setTimeout(() => {
        clearInterval(intervalo);
        if (anterior) anterior.classList.remove('varrendo');
        celula(ganhador).classList.add('sorteado', 'destaque');
        void display.offsetWidth; // reinicia a animação "pop"
        display.classList.add('pop', 'vencedor');
        display.textContent = formatarNumero(ganhador);
        statusMsg.textContent = 'Parabéns ao vencedor!';
        jaSorteados.add(ganhador);
        atualizarHistorico();
        emExecucao = false;
        definirBotoes(false);
    }, SORTEIO.duracaoMs);
}

// ---------- Inicialização ----------
// Todos os eventos são ligados aqui (nada de onclick no HTML).
document.querySelectorAll('[data-ir]').forEach(botao => {
    botao.addEventListener('click', () => irPara(botao.dataset.ir));
});
document.getElementById('form-pergunta').addEventListener('submit', evento => {
    evento.preventDefault();   // impede o recarregamento da página
    processarPergunta();
});
btnReset.addEventListener('click', resetarEnd);
btnLink.addEventListener('click', copiarLink);
document.getElementById('btn-outras').addEventListener('click', criarSugestoes);
document.getElementById('btn-surpresa').addEventListener('click', temaAleatorio);
btnSortear.addEventListener('click', sortear);
btnReiniciar.addEventListener('click', reiniciarSorteio);
window.addEventListener('hashchange', abrirTemaDoEndereco);

criarSugestoes();
criarTemas();
criarMapa();
irPara('tela-inicial');
animarNumeros();
abrirTemaDoEndereco();
