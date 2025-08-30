const inputNome = document.getElementById("nome")
const inputNumero = document.getElementById("numero")
const inputValidade = document.getElementById("validade")
const inputCVV = document.getElementById("cvv")
const cardNome = document.getElementById("card-nome")
const cardNumero = document.getElementById("card-numero")
const cardValidade = document.getElementById("card-validade")
const cardCVV = document.getElementById("card-cvv")
const cardWrapper = document.getElementById("card-wrapper")

inputNome.addEventListener("input", () => {
    cardNome.textContent = inputNome.value || "Nome no cartão"
})

inputNumero.addEventListener("input", () => {
    let valor = inputNumero.value.replace(/\D/g, "")
    valor = valor.replace(/(.{4})/g, "$1 ").trim()
    inputNumero.value = valor;
    cardNumero.textContent = valor || "0000 0000 0000 0000"
})

inputValidade.addEventListener("input", () => {
    let valor = inputValidade.value.replace(/\D/g, "")
    if (valor.length >= 3) {
        valor = valor.substring(0, 2) + "/" + valor.substring(2, 4)
    }
    inputValidade.value = valor
    cardValidade.textContent = valor || "MM/AA"
})

inputCVV.addEventListener("input", () => {
    cardCVV.textContent = inputCVV.value || "000"
})

inputCVV.addEventListener("focus", () => {
    cardWrapper.classList.add("flip")
})

inputCVV.addEventListener("blur", () => {
    cardWrapper.classList.remove("flip")
})

const btnVerificar = document.getElementById("verificar")
const popup = document.getElementById("popup")
const btnFechar = document.getElementById("fechar")

btnVerificar.addEventListener("click", (e) => {
    e.preventDefault()
    popup.classList.add("active")
})

btnFechar.addEventListener("click", () => {
    popup.classList.remove("active")
})