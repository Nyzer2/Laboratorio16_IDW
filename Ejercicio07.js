document.addEventListener('DOMContentLoaded', function() {
    const mainImage = document.getElementById('mainImage');
    const singleThumbnail = document.getElementById('singleThumbnail');
    const placeholderText = document.getElementById('placeholderText');
    function showLargeImage() {
        const newSrc = singleThumbnail.dataset.fullSrc;
        mainImage.src = newSrc;
        mainImage.style.display = 'block';
        placeholderText.style.display = 'none';
        singleThumbnail.style.borderColor = 'royalblue';
    }
    singleThumbnail.addEventListener('click', showLargeImage);
});