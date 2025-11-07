
function Mostrar_Modal(valor)
{
    var titulo_modal = document.getElementById("Idtitulo_modalVideo"); 
    var frame = document.getElementById("IdFrameModal");
    if(valor=="Texto1")
    {
        titulo_modal.innerText = "Video IDAT 1";
        frame.src = "https://www.youtube.com/embed/CSFSjKxuJ_s?si=pspltgq-qheppnNt";
    }
    else if(valor == "Texto2")
    {
        titulo_modal.innerText = "Este es mi título 2";
        frame.src = "https://www.youtube.com/embed/bnki89Dzl5M?si=EA5X0MShmF-WWq34";
    }
    
}

function Cerrar_Modal_video()
{
    var frame = document.getElementById("IdFrameModal");
    frame.src = "";
}