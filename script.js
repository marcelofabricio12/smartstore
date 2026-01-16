let produtos = JSON.parse(localStorage.getItem("produtos")) || [];

function adicionarProduto() {
  const nome = document.getElementById("nome").value;
  const preco = document.getElementById("preco").value;
  const quantidade = document.getElementById("quantidade").value;

  if (nome === "" || preco === "" || quantidade === "") {
    alert("Preencha todos os campos!");
    return;
  }

  produtos.push({
    nome: nome,
    preco: parseFloat(preco),
    quantidade: parseInt(quantidade)
  });

  localStorage.setItem("produtos", JSON.stringify(produtos));
  mostrarProdutos();
}

function mostrarProdutos() {
  const lista = document.getElementById("listaProdutos");
  lista.innerHTML = "";

  produtos.forEach((p, index) => {
    lista.innerHTML += `
      <li>
        ${p.nome} - R$ ${p.preco} | Estoque: ${p.quantidade}
        <button onclick="remover(${index})">fechar</button>
      </li>
    `;
  });
}

function remover(index) {
  produtos.splice(index, 1);
  localStorage.setItem("produtos", JSON.stringify(produtos));
  mostrarProdutos();
}

mostrarProdutos();
