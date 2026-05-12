// Objeto que armazena o que foi plantado em cada camada
let horta = {
    externo: null,
    medio: null,
    central: null
};

// Banco de dados simples das plantas e seus benefícios
const infoPlantas = {
    'Milho': { impacto: 20, dica: "Atrai polinizadores e serve de barreira física." },
    'Alface': { impacto: 30, dica: "Cobre o solo, mantendo a umidade." },
    'Alecrim': { impacto: 50, dica: "Repelente natural de pragas pelo cheiro forte." }
};

/**
 * Função principal para plantar
 * @param {string} camada - 'externo', 'medio' ou 'central'
 */
function plantar(camada) {
    // Lista de plantas para o usuário escolher (pode ser expandida)
    const opcoes = Object.keys(infoPlantas);
    const escolha = prompt(`O que deseja plantar no círculo ${camada}?\nOpções: ${opcoes.join(', ')}`);

    // Verifica se a planta existe no nosso "banco de dados"
    if (infoPlantas[escolha]) {
        horta[camada] = escolha;
        
        // Atualiza visualmente o círculo no HTML
        const elemento = document.querySelector(`.anel-${camada}`);
        elemento.innerHTML = `<span>${escolha}</span>`;
        elemento.style.backgroundColor = "rgba(255, 255, 255, 0.4)";
        
        atualizarSimulador();
    } else if (escolha !== null) {
        alert("Planta não reconhecida. Tente: Milho, Alface ou Alecrim.");
    }
}

/**
 * Calcula a sustentabilidade e atualiza o status do site
 */
function atualizarSimulador() {
    const statusDiv = document.getElementById('status');
    const plantasPlantadas = Object.values(horta).filter(p => p !== null);
    const total = plantasPlantadas.length;

    let nivelSustentavel = 0;
    let mensagem = "";
    let cor = "";

    // Lógica de equilíbrio: Diversidade = Menos Química
    if (total === 0) {
        mensagem = "Horta Vazia. Solo exposto!";
        cor =