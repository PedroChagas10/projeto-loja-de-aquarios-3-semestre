document.addEventListener('DOMContentLoaded', () => {
    const grid = document.getElementById('grid-peixes');

    // Lista com os itens e as imagens selecionadas na internet
    const peixesDados = [
        { n: "Acará Disco Blue", p: "180,00", i: "http://googleusercontent.com/image_collection/image_retrieval/16673080596601528426_0" },
        { n: "Neon Cardinal", p: "4,50", i: "http://googleusercontent.com/image_collection/image_retrieval/8844419010432632954_0" },
        { n: "Bandeira Marmorato", p: "28,00", i: "http://googleusercontent.com/image_collection/image_retrieval/9679307407038297691_0" },
        { n: "Guppy Show", p: "15,00", i: "http://googleusercontent.com/image_collection/image_retrieval/2633535920472347345_0" },
        { n: "Molinésia Negra", p: "12,00", i: "http://googleusercontent.com/image_collection/image_retrieval/8662185267953156409_0" },
        { n: "Platy Rubi", p: "9,00", i: "http://googleusercontent.com/image_collection/image_retrieval/7737188161841528846_0" },
        { n: "Espada Sangue", p: "10,00", i: "http://googleusercontent.com/image_collection/image_retrieval/7552823319535433429_0" },
        { n: "Corydora Albina", p: "18,00", i: "http://googleusercontent.com/image_collection/image_retrieval/4809736224644644887_0" },
        { n: "Cascudo Abacaxi", p: "45,00", i: "http://googleusercontent.com/image_collection/image_retrieval/16998516500173668058_0" },
        { n: "Betta Crowntail", p: "35,00", i: "http://googleusercontent.com/image_collection/image_retrieval/9007612450470180233_0" }
    ];

    // Loop para criar os 40 itens mantendo a mesma estrutura anterior
    for (let i = 0; i < 40; i++) {
        const peixe = peixesDados[i % peixesDados.length];
        const card = document.createElement('div');
        card.className = 'peixe-card';
        card.innerHTML = `
            <div class="peixe-img" style="background-image: url('${peixe.i}')"></div>
            <div class="peixe-info">
                <h3>${peixe.n}</h3>
                <p class="preco">R$ ${peixe.p}</p>
                <a href="../orcamento/orcamento.html?peixe=${peixe.n}" class="btn-comprar">Comprar</a>
            </div>
        `;
        grid.appendChild(card);
    }
});