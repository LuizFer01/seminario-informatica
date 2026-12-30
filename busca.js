/*
 * Busca do assistente End.
 * Não é um modelo de IA: compara as palavras da pergunta com as palavras chave de
 * cada tema (dados.js, dados_extra.js e dados_extra2.js) e devolve o tema com mais pontos.
 * Estas funções não mexem na página, por isso podem ser testadas fora do navegador
 * (veja testes/testar_busca.js).
 */

// Remove acentos, pontuação e maiúsculas para comparar "É", "e" e "?" sem diferença.
// ̀ a ͯ é o intervalo Unicode dos acentos que o normalize('NFD') separa da letra.
function normalizar(texto) {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/[̀-ͯ]/g, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim();
}

// Escapa caracteres especiais de regex. Hoje normalizar() já remove todos,
// mas isso protege a função se alguém mudar a normalização no futuro.
function escaparRegex(texto) {
    return texto.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// Chaves curtas (até 4 letras) precisam ser a palavra inteira ("pro" não casa com "problema").
// Chaves longas casam pelo início da palavra, o que aceita plural e variações
// ("alucinação" casa com "alucinações"). Palavras terminadas em "ção" (normalizadas
// para "cao") também aceitam o plural "ções" ("coes").
function criarRegex(chave) {
    const c = escaparRegex(chave);
    if (chave.length < 5) return new RegExp('(^| )' + c + '( |$)');
    if (chave.endsWith('cao')) return new RegExp('(^| )' + c.slice(0, -3) + '(cao|coes)');
    return new RegExp('(^| )' + c);
}

// Prepara as chaves uma única vez, ao carregar a página.
const indiceEnd = dadosEnd.map(item => {
    const chaves = [...new Set(item.chaves.map(normalizar).filter(Boolean))];
    return { item, chaves: chaves.map(chave => ({ chave, regex: criarRegex(chave) })) };
});

// Escolhe o tema com mais pontos. Cada chave encontrada vale o seu número de letras,
// então chaves específicas ("github copilot") vencem chaves genéricas ("copilot").
// Em caso de empate, vence o tema que aparece primeiro nos arquivos de dados.
function encontrarResposta(pergunta) {
    const q = normalizar(pergunta);
    if (!q) return null;

    let melhor = null;
    let melhorPontos = 0;
    for (const { item, chaves } of indiceEnd) {
        let pontos = 0;
        for (const { chave, regex } of chaves) {
            if (regex.test(q)) pontos += chave.length;
        }
        if (pontos > melhorPontos) {
            melhorPontos = pontos;
            melhor = item;
        }
    }
    return melhor;
}

// Embaralhamento de Fisher e Yates: cada ordem possível tem a mesma chance.
// O atalho sort(() => Math.random() - 0.5) parece funcionar, mas favorece algumas ordens.
function embaralhar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
}
