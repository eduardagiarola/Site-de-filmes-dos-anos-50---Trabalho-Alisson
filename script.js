// ============================================
// 🎬 CineClássico - JavaScript (A "Mágica")
// ============================================

// Dados dos filmes para o modal
const filmesDetalhes = {
    'cinderela': {
        titulo: '✨ Cinderela (1950)',
        texto: '🎬 Diretor: Clyde Geronimi, Wilfred Jackson, Hamilton Luske\n\n⭐ Elenco: Ilene Woods, Eleanor Audley, Verna Felton\n\n📝 Sinopse: Cinderela é uma jovem que vive com sua madrasta malvada e duas irmãs egoístas. Apesar das humilhações, ela mantém sua bondade e esperança. Com a ajuda de sua Fada Madrinha, ela vai ao baile real e encanta o Príncipe, mas precisa fugir antes da meia-noite, deixando para trás apenas um sapatinho de cristal.\n\n🏆 Curiosidade: Foi o filme que "salvou" a Disney da falência e iniciou a era de ouro dos clássicos animados!'
    },
    'cantando': {
        titulo: '🎵 Cantando na Chuva (1952)',
        texto: '🎬 Diretor: Stanley Donen, Gene Kelly\n\n⭐ Elenco: Gene Kelly, Donald O'Connor, Debbie Reynolds\n\n📝 Sinopse: Don Lockwood é uma estrela do cinema mudo que enfrenta a transição para o cinema falado junto com seu melhor amigo Cosmo. Quando sua co-estrela tem uma voz terrível, eles descobrem a talentosa Kathy e a usam como dubladora, enquanto Don se apaixona por ela.\n\n🏆 Curiosidade: A famosa cena de Gene Kelly dançando na chuva foi filmada com água misturada com leite para aparecer melhor nas câmeras!'
    },
    'janela': {
        titulo: '🔍 Janela Indiscreta (1954)',
        texto: '🎬 Diretor: Alfred Hitchcock\n\n⭐ Elenco: James Stewart, Grace Kelly, Wendell Corey\n\n📝 Sinopse: L.B. "Jeff" Jefferies é um fotógrafo profissional confinado em seu apartamento com a perna engessada. Para passar o tempo, observa os vizinhos com binóculos e começa a suspeitar que um deles, Lars Thorwald, assassinou sua esposa. Com a ajuda de sua namorada Lisa e sua enfermeira Stella, ele investiga o caso.\n\n🏆 Curiosidade: O filme inteiro foi filmado em um único cenário - o apartamento de Jeff - tornando-o um dos maiores exemplos de suspense psicológico de Hitchcock!'
    }
};

// ============================================
// Função 1: Mostrar detalhes do filme no modal
// ============================================
function mostrarDetalhes(filmeId) {
    const modal = document.getElementById('modal');
    const titulo = document.getElementById('modal-titulo');
    const texto = document.getElementById('modal-texto');

    const detalhes = filmesDetalhes[filmeId];

    if (detalhes) {
        titulo.textContent = detalhes.titulo;
        texto.innerHTML = detalhes.texto.replace(/\n/g, '<br>');
        modal.style.display = 'block';

        // Efeito sonoro visual (animação)
        titulo.style.animation = 'none';
        setTimeout(() => {
            titulo.style.animation = 'pulse 0.5s ease';
        }, 10);
    }
}

// ============================================
// Função 2: Fechar modal
// ============================================
function fecharModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
}

// ============================================
// Função 3: Fechar modal de sucesso
// ============================================
function fecharModalSucesso() {
    const modal = document.getElementById('modal-sucesso');
    modal.style.display = 'none';
}

// ============================================
// Função 4: Enviar mensagem do formulário
// ============================================
function enviarMensagem(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;

    // Validação simples
    if (nome.trim() === '' || email.trim() === '' || mensagem.trim() === '') {
        alert('⚠️ Por favor, preencha todos os campos!');
        return;
    }

    // Simulação de envio
    console.log('📨 Mensagem recebida:');
    console.log('   Nome:', nome);
    console.log('   Email:', email);
    console.log('   Mensagem:', mensagem);

    // Mostrar modal de sucesso
    const modalSucesso = document.getElementById('modal-sucesso');
    modalSucesso.style.display = 'block';

    // Limpar formulário
    document.getElementById('nome').value = '';
    document.getElementById('email').value = '';
    document.getElementById('mensagem').value = '';
}

// ============================================
// Função 5: Fechar modal ao clicar fora
// ============================================
window.onclick = function(event) {
    const modal = document.getElementById('modal');
    const modalSucesso = document.getElementById('modal-sucesso');

    if (event.target === modal) {
        modal.style.display = 'none';
    }
    if (event.target === modalSucesso) {
        modalSucesso.style.display = 'none';
    }
}

// ============================================
// Função 6: Efeito de digitação no título (bônus)
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    const heroTitle = document.querySelector('.hero h2');
    if (heroTitle) {
        const textoOriginal = heroTitle.textContent;
        heroTitle.textContent = '';

        let i = 0;
        const typeWriter = () => {
            if (i < textoOriginal.length) {
                heroTitle.textContent += textoOriginal.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };

        setTimeout(typeWriter, 300);
    }
});

console.log('🎬 CineClássico carregado com sucesso!');
console.log('📽️ Filmes disponíveis: Cinderela (1950), Cantando na Chuva (1952), Janela Indiscreta (1954)');
