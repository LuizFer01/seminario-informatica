# Seminário de Informática: Inteligência Artificial

Site do **I Seminário de Informática** do **Colégio Plano**, com o tema **Inteligência Artificial**, realizado pelas turmas de Informática do **Trilhas de Futuro**, programa de cursos técnicos gratuitos do Governo de Minas Gerais. O seminário foi uma colaboração dos professores do curso. O site e o assistente End foram idealizados e desenvolvidos pelo professor **Luiz Fernando Vieira Souza**, com aprovação da direção do colégio. Este repositório não tem vínculo oficial com a instituição; o nome do colégio aparece apenas por ser o contexto do seminário.

**Acesse o site:** [luizfer01.github.io/seminario-informatica](https://luizfer01.github.io/seminario-informatica/)

## O que o projeto tem

* **Assistente "End" (Assistente de Consulta sobre IA):** o usuário digita uma palavra chave ou uma pergunta curta, clica nas sugestões, usa o "Tema surpresa" ou escolhe um tema na lista completa, organizada por categoria. A resposta traz um texto inicial, um "Ler mais", avisos de atenção quando há incerteza e **fontes com link** e mês da consulta.
* **80 temas** em 14 categorias: o projeto, fundamentos, leis, ética e regulação, segurança e riscos, tecnologia por trás, aplicações e impactos, ferramentas de IA, uso responsável, mitos e verdades, marcos e história, trabalho e economia, IA no Brasil, sociedade e cultura e glossário rápido.
* **Link direto por tema:** `index.html#lgpd` abre o End já no tema pedido, e o botão "Copiar link deste tema" gera esse endereço.
* **Sorteador:** números de 1 a 200 com animação, mapa dos números, sem repetir e com histórico dos já sorteados.
* Layout responsivo (celular e computador), navegação por teclado e respeito a quem prefere menos animação.

## Como o End funciona

O End **não usa um modelo de IA nem API externa**. É um assistente por palavras chave:

1. O texto digitado é **normalizado**: sem acentos, pontuação ou maiúsculas (`"A IA é segura?"` vira `"a ia e segura"`).
2. Cada tema tem uma lista de palavras chave. Chaves curtas (até 4 letras) precisam ser a palavra inteira; chaves longas aceitam variações, como o plural.
3. Cada chave encontrada soma pontos iguais ao seu número de letras. Assim, uma chave específica (`"github copilot"`) vence uma genérica (`"copilot"`).
4. O tema com mais pontos é exibido. Se nenhuma chave combinar, o End avisa que não conhece o assunto, em vez de inventar.

Todo o conteúdo fica nos arquivos de dados, então o site funciona offline e sem chaves de acesso.

## Política de fontes

* Cada resposta só afirma o que a fonte consultada sustenta. Os textos são paráfrases, e não cópias.
* Quando o dado vem de uma empresa sobre o próprio produto, ou é projeção, a resposta avisa.
* Dados sobre leis e versões de modelos mudam rápido: o mês da consulta (**12/2026**) aparece em toda resposta. Em especial, a situação do PL 2338/2023 foi confirmada apenas até agosto de 2026.
* Regra de estilo do projeto: nenhum texto visível usa o símbolo de hífen. Quando a gramática pediria um, a frase é reescrita (por exemplo, "baixar e usar esses modelos" em vez da forma com pronome).

## Como editar o conteúdo

Abra `dados.js` (temas base, sugestões e lista de fontes), `dados_extra.js` ou `dados_extra2.js` (temas adicionais e novas categorias). Cada tema tem `chaves`, `resumo`, `detalhes`, `aviso` (opcional) e `fontes`. Para um novo link, adicione a fonte ao objeto `F` e use essa fonte na lista `fontes` do tema.

Depois de editar, rode o teste (abaixo). Ele avisa se uma palavra chave ficou repetida em dois temas, se algum título leva ao tema errado e se apareceu hífen em texto visível.

## Como testar

Com o [Node.js](https://nodejs.org) instalado, na pasta do projeto:

```
node testes/testar_busca.js
```

## Tecnologias

HTML5, CSS3 e JavaScript puro (sem frameworks ou bibliotecas). Testes com Node.js.

## Como executar

Baixe a pasta e abra o arquivo `index.html` no navegador. Não é preciso instalar nada.

## Estrutura

```
index.html              estrutura das três telas
index.css               estilos
dados.js                fontes, categorias, sugestões e temas base do End
dados_extra.js          temas adicionais do End
dados_extra2.js         novas categorias do End (uso responsável, mitos, história, trabalho, Brasil, cultura, glossário)
busca.js                normalização do texto e escolha do melhor tema
index.js                navegação, interface do End e sorteador
site.webmanifest        nome e ícones para instalar no celular
testes/testar_busca.js  testes do conteúdo e da busca
```

## Créditos

* Estrutura e design inspirados em vídeos dos canais **Script PHP Aqui** e **Ediberto Almeida**, e em projetos anteriores do autor.
* Trechos de código de referência de fóruns e repositórios (GUJ, Clube do Hardware e GitHub).
* Os textos do banco de respostas foram escritos com apoio de ferramentas de IA, a partir de fontes consultadas e conferidas pelo autor do projeto.

## Autor

**Luiz Fernando Vieira Souza**, professor de Informática.
