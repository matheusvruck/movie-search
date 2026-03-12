async function buscarFilme(){

let nome = document.getElementById("searchInput").value

let url = `https://www.omdbapi.com/?t=${nome}&apikey=trilogy`

let resposta = await fetch(url)

let dados = await resposta.json()

document.getElementById("resultado").innerHTML = `
<h2>${dados.Title}</h2>
<p>Ano: ${dados.Year}</p>
<img src="${dados.Poster}">
`

}