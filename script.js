const cardInner = document.querySelector('.flip-card-inner');

cardInner.addEventListener('click', function() {
    cardInner.classList.toggle('is-flipped');
});