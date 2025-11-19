const parrafo=document.getElementById("Mi Párrafo");
const boton=document.getElementById("cambiarBtn"); 
boton.addEventListener("click",()=>{
    if(parrafo.textContent==="Texto02"){
        parrafo.textContent="Texto01";
    }else{
        parrafo.textContent="Texto02";
    }
}); 