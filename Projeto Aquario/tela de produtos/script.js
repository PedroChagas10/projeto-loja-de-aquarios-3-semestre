// Lógica de Filtros
const filterBtns = document.querySelectorAll('.filter-btn');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove classe ativa de todos
        filterBtns.forEach(b => b.classList.remove('active'));
        // Adiciona ao clicado
        btn.classList.add('active');
        
        console.log("Filtro selecionado: " + btn.innerText);
    });
});

// Mensagem de boas-vindas no console
console.log("Vetro Vivo - Loja carregada com sucesso!");