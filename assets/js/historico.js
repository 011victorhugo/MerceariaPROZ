
const historicoCompras = JSON.parse(localStorage.getItem("historicoCompras")) || [];

const itensHistorico = document.getElementById("itensHistorico");
const totalHistorico = document.getElementById("totalHistorico");

const moeda = valor => Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
});

function escapar(texto) {
    const elemento = document.createElement("span");
    elemento.textContent = texto;
    return elemento.innerHTML;
}

function desenharHistorico() {
    let linhas = "";
    let totalGeral = 0;
    let numero = 1;
    if (historicoCompras.length === 0) {
        itensHistorico.innerHTML = `
            <tr>
                <td colspan="7" class="text-center text-secondary p-4">
                    Nenhuma compra realizada ainda.
                </td>
            </tr>
        `;
        totalHistorico.innerHTML = moeda(0);
        return;
    }
    historicoCompras.forEach(compra => {
        compra.produtos.forEach(produto => {
            const subtotal = Number(produto.preco) * produto.quantidade;
            totalGeral += subtotal;
            linhas += `
                <tr>
                    <td>${numero++}</td>
                    <td class="fw-semibold">
                        ${escapar(produto.nome)}
                    </td>
                    <td>
                        <span class="badge rounded-pill category-badge">
                            ${escapar(produto.categoria || "Sem categoria")}
                        </span>
                    </td>
                    <td>${produto.quantidade}</td>
                    <td>${moeda(produto.preco)}</td>
                    <td>${moeda(subtotal)}</td>
                    <td>${escapar(compra.data)}</td>
                </tr>
            `;
        });
    });
    itensHistorico.innerHTML = linhas;
    totalHistorico.innerHTML = moeda(totalGeral);
}
desenharHistorico();
