let tela = document.querySelector('.root');
let pontosX = 0;
let pontosO = 0;

// Injetamos o HTML inicial + a estrutura do Modal (fora da tela inicial)
document.body.insertAdjacentHTML('beforeend', `
    <div id="result-modal">
        <div class="modal-content">
            <h3 id="modal-text"></h3>
            <button class="botao" id="btn-restart">JOGAR NOVAMENTE</button>
        </div>
    </div>
`);

tela.innerHTML = `
    <h1>TIC TAC TOE</h1>
    <h2>Estratégia e Precisão</h2>
    <div class="btn"><button class="botao">INICIAR JOGO</button></div>
`;

document.querySelector('.botao').addEventListener('click', iniciarJogo);

function iniciarJogo() {
    tela.innerHTML = `
        <div class="scoreboard">
            <div class="score-item">Jogador X <span id="scoreX">${pontosX}</span></div>
            <div class="score-item">Jogador O <span id="scoreO">${pontosO}</span></div>
        </div>
        <div class="main-container">
            ${Array.from({ length: 9 }).map((_, i) => `<button class="container" data-index="${i}"></button>`).join('')}
        </div>
    `;

    let contador = 0;
    let matriz = [['', '', ''], ['', '', ''], ['', '', '']];
    const botoes = document.querySelectorAll('.container');

    function clicar(botao, posL, posC) {
        if (botao.innerHTML !== "") return;

        if (contador % 2 === 0) {
            botao.innerHTML = `<span class="x-mark">X</span>`;
            matriz[posL][posC] = "X";
        } else {
            botao.innerHTML = `<span class="o-mark">O</span>`;
            matriz[posL][posC] = "O";
        }
        contador++;

        const vencedor = verificarVencedor(matriz);
        if (vencedor) {
            mostrarResultado(vencedor);
        }
    }

    botoes.forEach((botao, index) => {
        const linha = Math.floor(index / 3);
        const coluna = index % 3;
        botao.addEventListener('click', () => clicar(botao, linha, coluna));
    });
}

function verificarVencedor(matriz) {
    const combinacoes = [
        ...matriz, // Linhas
        [matriz[0][0], matriz[1][0], matriz[2][0]], [matriz[0][1], matriz[1][1], matriz[2][1]], [matriz[0][2], matriz[1][2], matriz[2][2]], // Colunas
        [matriz[0][0], matriz[1][1], matriz[2][2]], [matriz[0][2], matriz[1][1], matriz[2][0]] // Diagonais
    ];

    for (let combo of combinacoes) {
        if (combo[0] !== "" && combo[0] === combo[1] && combo[1] === combo[2]) return combo[0];
    }
    return matriz.flat().every(c => c !== "") ? "Empate" : null;
}

function mostrarResultado(res) {
    const modal = document.getElementById('result-modal');
    const texto = document.getElementById('modal-text');

    if (res === "Empate") {
        texto.innerHTML = "🤝 Empate!";
    } else {
        texto.innerHTML = `🏆 Vitória do <span class="${res === 'X' ? 'x-mark' : 'o-mark'}">${res}</span>`;
        if (res === "X") pontosX++; else pontosO++;
    }

    modal.style.display = "flex";
    
    document.getElementById('btn-restart').onclick = () => {
        modal.style.display = "none";
        iniciarJogo(); // Reinicia o tabuleiro mantendo o placar
    };
}