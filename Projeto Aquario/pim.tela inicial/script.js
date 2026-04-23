document.addEventListener('DOMContentLoaded', () => {
    console.log("VetroVidro Home Carregada!");

    // Pequena interação no botão de perfil
    const perfilBtn = document.querySelector('.perfil-btn');
    perfilBtn.addEventListener('click', (e) => {
        e.preventDefault();
        alert("Área do Cliente: Login em desenvolvimento.");
    });
});