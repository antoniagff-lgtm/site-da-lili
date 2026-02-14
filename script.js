<script>
function mostrarInicio() 
    document.getElementById("inicio").style.display = "block";
    document.getElementById("fotos").style.display = "none";


function mostrarFotos() 
    document.getElementById("inicio").style.display = "none";
    document.getElementById("fotos").style.display = "block";

</script>

// cria corações automaticamente
function criarCoracao() {
    const coracao = document.createElement("div");
    coracao.classList.add("coracao");
    coracao.innerHTML = "💖";

    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.fontSize = (15 + Math.random() * 20) + "px";
    coracao.style.animationDuration = (3 + Math.random() * 3) + "s";

    document.body.appendChild(coracao);

    setTimeout(() => {
        coracao.remove();
    }, 5000);
}

setInterval(criarCoracao, 500);
<script>

document.addEventListener"click", function iniciarMusica() 
    const audio = document.getElementById("musica");
    audio.play();
    document.removeEventListener("click", iniciarMusica);


</script>
// Adiciona animação em TODOS os botões
document.querySelectorAll("button").forEach(botao=>{
    botao.addEventListener("click", function(){
        botao.classList.add("pulse");
        setTimeout(()=>botao.classList.remove("pulse"),400);
    });
});

let paginaAtual = null;

function mostrarPagina(id){

    const novaPagina = document.getElementById(id);

    if(paginaAtual){
        paginaAtual.classList.remove("ativa");
        paginaAtual.classList.add("saindo");
    }

    novaPagina.style.display = "block";

    setTimeout(()=>{
        novaPagina.classList.add("ativa");
        novaPagina.classList.remove("saindo");
    },10);

    paginaAtual = novaPagina;
}


