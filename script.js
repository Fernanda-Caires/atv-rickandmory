// Seleção dos elementos do HTML
const btnBuscar = document.getElementById('btnBuscar');
const containerPersonagens = document.getElementById('containerPersonagens');

// Associa o evento de clique do botão à função principal
btnBuscar.addEventListener('click', buscarPersonagens);

/**
 * Busca os dados dos personagens na API do Rick & Morty
 */
async function buscarPersonagens() {
    const url = 'https://rickandmortyapi.com/api/character';

    try {
        // Desafio Extra: Feedback visual de "Carregando..."
        containerPersonagens.innerHTML = `
            <div class="loading-text">Carregando personagens...</div>
        `;

        // Executa o pedido HTTP GET
        const resposta = await fetch(url);

        // Valida se a rede retornou uma resposta válida (status 200-299)
        if (!resposta.ok) {
            throw new Error('Falha ao conectar com o servidor da API.');
        }

        // Converte a resposta bruta do servidor para formato JSON objeto
        const dados = await resposta.json();
        
        // Separa a lista contida dentro da propriedade 'results'
        const listaPersonagens = dados.results;

        // Passa a lista capturada para ser renderizada na interface
        renderizarNaTela(listaPersonagens);

    } catch (erro) {
        console.error("Houve um problema com a requisição:", erro);
        
        // Exibe mensagem amigável de erro na tela para o usuário
        containerPersonagens.innerHTML = `
            <div class="error-box">
                <strong>Ops! Ocorreu um problema:</strong>
                <p>${erro.message}</p>
            </div>
        `;
    }
}

/**
 * Renderiza dinamicamente os cards de personagens na tela
 * @param {Array} personagens - Array contendo objetos de personagens
 */
function renderizarNaTela(personagens) {
    // Limpa o container para não duplicar dados caso o usuário clique várias vezes
    containerPersonagens.innerHTML = '';

    // Desafio Extra: Limitando o resultado aos 12 primeiros personagens da API
    const personagensLimitados = personagens.slice(0, 12);

    // Percorre a lista gerando as estruturas dinâmicas
    personagensLimitados.forEach(personagem => {
        
        // Desafio Extra: Define a classe CSS do indicador baseado no status
        let classeStatus = 'status-unknown';
        if (personagem.status === 'Alive') {
            classeStatus = 'status-alive';
        } else if (personagem.status === 'Dead') {
            classeStatus = 'status-dead';
        }

        // Constrói a string estrutural HTML correspondente ao Card
        const cardHtml = `
            <div class="card">
                <img src="${personagem.image}" alt="${personagem.name}" class="card-img">
                <div class="card-body">
                    <div>
                        <h3 class="card-title">${personagem.name}</h3>
                        <div class="status-container">
                            <span class="status-badge ${classeStatus}"></span>
                            <span>${personagem.status} - ${personagem.species}</span>
                        </div>
                    </div>
                    <div class="card-location">
                        <span class="location-title">Última localização conhecida:</span>
                        <span class="location-name" title="${personagem.location.name}">${personagem.location.name}</span>
                    </div>
                </div>
            </div>
        `;

        // Insere o card acumulado no container principal
        containerPersonagens.innerHTML += cardHtml;
    });
}