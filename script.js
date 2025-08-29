function sorteador(){
    const inEntre = document.getElementById("inEntre");
    const inE = document.getElementById("InE");

    const valorUm = Number(inEntre.value);
    const valorDois = Number(inE.value);

    if(valorUm>valorDois){
        alert(`O primeiro valor não pode ser maior que o segundo`)
        inEntre.focus()
        return
    }

    const aleatorio = Number(Math.floor(Math.random() * (valorDois - valorUm + 1)) + valorUm);

    document.getElementById("outNumero").textContent = aleatorio
}
const btSortear = document.querySelector("button");
btSortear.addEventListener("click",sorteador)