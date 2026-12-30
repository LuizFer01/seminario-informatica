/*
 * Testes do assistente End. Rode na pasta do projeto com:
 *     node testes/testar_busca.js
 * (precisa do Node.js instalado: https://nodejs.org)
 *
 * O script carrega os arquivos de dados e a busca sem navegador e confere:
 *  1. temas com id repetido ou fonte inexistente (erro de digitação em F.algo);
 *  2. palavras chave repetidas em dois temas (causam empate);
 *  3. se cada título de tema, digitado, leva ao próprio tema;
 *  4. se cada sugestão leva a algum tema;
 *  5. perguntas conhecidas;
 *  6. a regra do projeto: nenhum hífen em texto visível, nem palavras
 *     quebradas no lugar onde a gramática pediria um (ex.: "treiná lo").
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..');
const ler = arquivo => fs.readFileSync(path.join(raiz, arquivo), 'utf8');
const contexto = {};
vm.createContext(contexto);
vm.runInContext(
    ['dados.js', 'dados_extra.js', 'dados_extra2.js', 'busca.js'].map(ler).join('\n') +
    '\nthis.R = { dadosEnd, CATEGORIAS, SUGESTOES, F, encontrarResposta, normalizar };',
    contexto
);
const { dadosEnd, CATEGORIAS, SUGESTOES, F, encontrarResposta, normalizar } = contexto.R;

let falhas = 0;
function falha(texto) { console.log('ERRO: ' + texto); falhas++; }

// 1. ids e fontes
const ids = new Set();
dadosEnd.forEach(t => {
    if (ids.has(t.id)) falha('id repetido: ' + t.id);
    ids.add(t.id);
    if (!CATEGORIAS.some(c => c.id === t.categoria)) falha(`tema ${t.id} usa categoria inexistente: ${t.categoria}`);
    if (t.fontes.some(f => !f || !f.u)) falha(`tema ${t.id} tem fonte inexistente (confira o nome usado em F)`);
});

// 2. chaves repetidas entre temas
const dono = new Map();
dadosEnd.forEach(t => {
    new Set(t.chaves.map(normalizar)).forEach(chave => {
        if (dono.has(chave) && dono.get(chave) !== t.id) falha(`chave "${chave}" está em ${dono.get(chave)} e em ${t.id}`);
        else dono.set(chave, t.id);
    });
});

// 3. títulos
dadosEnd.forEach(t => {
    const r = encontrarResposta(t.titulo);
    if (!r || r.id !== t.id) falha(`o título "${t.titulo}" leva a ${r ? r.id : 'nenhum tema'}`);
});

// 4. sugestões
SUGESTOES.forEach(s => { if (!encontrarResposta(s)) falha(`a sugestão "${s}" não encontra nenhum tema`); });

// 5. perguntas conhecidas
[
    ['O que é IA?', 'ia'], ['quem criou a IA?', 'ia'], ['quem inventou a IA', 'ia'],
    ['como o End funciona?', 'end'], ['quem criou o End', 'end'],
    ['a IA é segura?', 'confiavel'], ['alucinações', 'confiavel'],
    ['github copilot', 'programar'], ['copilot', 'copilot'], ['Qual a melhor IA?', 'comparar'],
    ['perigos da IA', 'riscos'], ['segurança', 'ciber'], ['justiça', 'etica'], ['latência', 'inferencia'],
    ['golpe no pix', 'fraude'], ['IA na escola', 'educacao'], ['gerar imagem', 'difusao'],
    ['receita de bolo', null]
].forEach(([pergunta, esperado]) => {
    const r = encontrarResposta(pergunta);
    const obtido = r ? r.id : null;
    if (obtido !== esperado) falha(`"${pergunta}" levou a ${obtido}, esperado ${esperado}`);
});

// 6. regra do hífen no texto visível (sem tags HTML e sem endereços de links)
const semTags = html => html.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ');
const pedacos = [];
dadosEnd.forEach(t => {
    [t.titulo, t.resumo, t.detalhes, t.aviso, t.fonteTexto].forEach(x => { if (x) pedacos.push(['tema ' + t.id, semTags(x)]); });
});
Object.entries(F).forEach(([k, f]) => pedacos.push(['fonte ' + k, f.t]));
CATEGORIAS.forEach(c => pedacos.push(['categoria ' + c.id, c.nome]));
SUGESTOES.forEach(s => pedacos.push(['sugestão', s]));
const html = ler('index.html');
pedacos.push(['index.html', semTags(html.slice(html.indexOf('<body>')))]);
const js = ler('index.js');
(js.match(/'[^'\n]*'/g) || []).filter(s => /[A-Za-zÀ-ú]{3,} [A-Za-zÀ-ú]/.test(s)).forEach(s => pedacos.push(['index.js', s]));

// Formas que só existem quando o hífen foi apagado sem reescrever a frase.
const quebradas = /[áéêíóô] (lo|la|los|las|lhe|lhes)\b|\b(pré|pós|ex|recém|vice) [a-zà-ú]{3,}|\bbem (estar|sucedid|vind|feit)|\b(força|guarda|porta|segunda|terça|quarta|quinta|sexta) (tarefa|chuva|voz|feira)|\b(procurador|diretor|diretora|secretário|secretária) (geral|gerente)/i;
pedacos.forEach(([onde, texto]) => {
    if (texto.includes('-')) falha(`${onde}: tem hífen em texto visível: "${texto.slice(Math.max(0, texto.indexOf('-') - 30), texto.indexOf('-') + 30).trim()}"`);
    const m = texto.match(quebradas);
    if (m) falha(`${onde}: palavra que pede hífen, reescreva a frase: "${texto.slice(Math.max(0, m.index - 20), m.index + 30).trim()}"`);
});

console.log(falhas
    ? `\n${falhas} problema(s) encontrado(s).`
    : `\nTudo certo: ${dadosEnd.length} temas, ${CATEGORIAS.length} categorias, nenhuma chave repetida, todos os títulos e sugestões encontram o tema certo e nenhum hífen no texto visível.`);
process.exit(falhas ? 1 : 0);
