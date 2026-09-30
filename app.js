var meutitulo = document.getElementById("tema");
let botaosimples = document.getElementById("Titulo");
 
let fundomarromativado = false
 
botaosimples.onclick = trocaClasse;
 
function trocaClasse() {
  if (meutitulo.classList.contains("titulo")) {
    meutitulo.classList.remove("titulo");
    meutitulo.classList.add("tema");
  } else {
    meutitulo.classList.remove("tema");
    meutitulo.classList.add("titulo");s
  }
}