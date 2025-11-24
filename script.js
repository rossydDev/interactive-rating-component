// Botões de Rating (1 a 5)
const ratingButtons = document.querySelectorAll(".rating-btn");

//Botão de Envio
const submitButton = document.querySelector('.submit-btn');

// Os dois estados do card
const ratingState = document.getElementById('rating-state');
const thankYouState = document.getElementById('thank-you-state');

// Onde a note selecionada será exibida
const selectedRatingSpan = document.getElementById('selected-rating');

let selectedRating = 0;

ratingButtons.forEach(button => {
    button.addEventListener('click', () => {
        ratingButtons.forEach(btn => {
            btn.classList.remove('selected');
        });

        button.classList.add('selected');

        selectedRating = button.getAttribute('data-value');
    })
});

submitButton.addEventListener('click', () => {
    if (selectedRating === 0) {
        alert('Please select a rating before submitting!');
        return;
    }

    selectedRatingSpan.textContent = selectedRating;

    ratingState.classList.add('hidden');
    thankYouState.classList.remove('hidden');
})