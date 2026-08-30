const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");


const perguntas = [

    {
        enunciado: "🎓 Depois de terminar o ensino médio, chega o primeiro dia na universidade. Você ainda não sabe exatamente qual carreira deseja seguir. O que decide fazer?",

        alternativas: [

            {
                texto: "Explorar as diferentes áreas antes de tomar uma decisão.",
                afirmacao: "Você decidiu que não precisava escolher tudo de uma vez e resolveu conhecer diferentes possibilidades."
            },

            {
                texto: "Escolher uma área e começar a me aprofundar nela.",
                afirmacao: "Você decidiu escolher uma direção inicial e descobrir até onde poderia chegar nela."
            }

        ]
    },


    {
        enunciado: "🔬 Durante as primeiras semanas, você participa de uma aula de Física e percebe que gosta de entender como as coisas funcionam. O que mais chama sua atenção?",

        alternativas: [

            {
                texto: "Resolver problemas e descobrir como os fenômenos acontecem.",
                afirmacao: "A Física despertou sua curiosidade e você começou a enxergar os fenômenos do cotidiano de uma maneira diferente."
            },

            {
                texto: "Realizar experimentos e observar os resultados na prática.",
                afirmacao: "Os experimentos fizeram você perceber como a teoria pode ganhar vida quando colocada em prática."
            }

        ]
    },


    {
        enunciado: "📐 Em outra disciplina, você encontra problemas de Matemática cada vez mais complexos. Qual é sua reação?",

        alternativas: [

            {
                texto: "Gosto do desafio e tento encontrar diferentes formas de resolver o problema.",
                afirmacao: "Você descobriu que a Matemática não era apenas decorar fórmulas, mas encontrar caminhos para solucionar problemas."
            },

            {
                texto: "Tenho dificuldade, mas procuro entender onde estou errando.",
                afirmacao: "Mesmo encontrando dificuldades, você percebeu que aprender faz parte do processo e continuou tentando."
            }

        ]
    },


    {
        enunciado: "🌱 Durante um projeto interdisciplinar, você conhece a Engenharia de Produção Agroindustrial. A área mistura tecnologia, produção, gestão e o setor agroindustrial. O que mais desperta sua curiosidade?",

        alternativas: [

            {
                texto: "Entender como melhorar os processos de produção.",
                afirmacao: "Você ficou interessado em descobrir como planejamento, tecnologia e engenharia podem tornar uma produção mais eficiente."
            },

            {
                texto: "Conhecer como a tecnologia pode transformar o setor agroindustrial.",
                afirmacao: "Você percebeu que a tecnologia pode contribuir para transformar processos e criar novas soluções para o setor agroindustrial."
            }

        ]
    },


    {
        enunciado: "🚀 Depois de conhecer Física, Matemática e Engenharia, você continua com dúvidas sobre qual caminho seguir. O que decide fazer?",

        alternativas: [

            {
                texto: "Continuar explorando as áreas até descobrir aquilo que realmente gosto.",
                afirmacao: "Você entendeu que não precisava ter todas as respostas imediatamente e decidiu continuar aprendendo antes de escolher seu caminho."
            },

            {
                texto: "Escolher uma área que despertou meu interesse e começar a me especializar.",
                afirmacao: "Você percebeu que uma decisão não precisa ser definitiva e decidiu começar por uma área que realmente despertou sua curiosidade."
            }

        ]
    }

];


let atual = 0;

let perguntaAtual;

let historiaFinal = "";


function mostraPergunta() {

    if (atual >= perguntas.length) {

        mostraResultado();

        return;

    }


    perguntaAtual = perguntas[atual];


    caixaPerguntas.textContent =
        perguntaAtual.enunciado;


    caixaAlternativas.textContent = "";


    mostraAlternativas();

}


function mostraAlternativas() {

    for (const alternativa of perguntaAtual.alternativas) {

        const botaoAlternativas =
            document.createElement("button");


        botaoAlternativas.textContent =
            alternativa.texto;


        botaoAlternativas.addEventListener(
            "click",
            function () {

                respostaSelecionada(alternativa);

            }
        );


        caixaAlternativas.appendChild(
            botaoAlternativas
        );

    }

}


function respostaSelecionada(opcaoSelecionada) {

    historiaFinal +=
        opcaoSelecionada.afirmacao + " ";


    atual++;


    mostraPergunta();

}


function mostraResultado() {

    caixaPerguntas.textContent =
        "🎓 O começo da sua jornada";


    textoResultado.innerHTML = `

        <strong>
            Sua experiência na universidade está apenas começando!
        </strong>

        <br><br>

        ${historiaFinal}

        <br><br>

        Durante essa jornada, você descobriu que escolher uma carreira
        não significa ter todas as respostas desde o primeiro dia.

        <br><br>

        Física, Matemática e Engenharia podem abrir caminhos diferentes,
        e cada experiência pode ajudar você a descobrir aquilo que realmente
        gosta.

        <br><br>

        🚀 O mais importante é continuar aprendendo, experimentando e
        descobrindo novas possibilidades.

    `;


    caixaAlternativas.textContent = "";

}


mostraPergunta();