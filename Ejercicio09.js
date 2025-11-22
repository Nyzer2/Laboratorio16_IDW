document.addEventListener('DOMContentLoaded', () => {
    const listContainer = document.getElementById('dynamicList');
    function handleListClick(event) {
        const clickedElement = event.target;
        if (clickedElement.tagName === 'LI') {
            const parentList = clickedElement.parentNode;
            parentList.removeChild(clickedElement);
            console.log(`Elemento eliminado: ${clickedElement.remove}`);
        }
    }
    listContainer.addEventListener('click', handleListClick);
});