function addItem(){
    const input = document.getElementById('itemInput');
    const list =document.getElementById('itemList');
    const itemText=input.value.trim();
    if(itemText===""){
        alert("Ingrese un dato válido");
        return;
    }
    const newItem =document.createElement('li');
    newItem.textContent=itemText;
    list.appendChild(newItem);
    list.value='';
}
function removeItem(){
    const list =document.getElementById('itemList');
    if(list.lastElementChild){
        list.removeChild(list.lastElementChild);
    }else{
        alert("La lista esta vacía")
    }
}