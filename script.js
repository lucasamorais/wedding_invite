// Função para abrir o envelope
function openEnvelope() {
    // Adiciona a classe que dispara a animação CSS
    document.body.classList.add('envelope-open');
    
    // Toca um som suave de papel (opcional - descomente se tiver o arquivo)
    // const audio = new Audio('papel.mp3');
    // audio.play();
}

// Função para rolar suavemente para a próxima seção
document.addEventListener('DOMContentLoaded', () => {
    const scrollIndicator = document.querySelector('.scroll-indicator');
    const infoScreen = document.getElementById('info-screen');

    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            infoScreen.scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }

    // Opcional: Permitir rolar ao deslizar na tela (mobile)
    // Se o usuário deslizar para baixo na tela do cartão, vai para info
    let touchStartY = 0;
    const cardScreen = document.getElementById('card-screen');

    cardScreen.addEventListener('touchstart', (e) => {
        touchStartY = e.touches[0].clientY;
    });

    cardScreen.addEventListener('touchend', (e) => {
        const touchEndY = e.changedTouches[0].clientY;
        // Se deslizou para cima (dedo moveu para cima, conteúdo sobe)
        if (touchStartY > touchEndY + 50) { 
            infoScreen.scrollIntoView({ behavior: 'smooth' });
        }
    });
});
