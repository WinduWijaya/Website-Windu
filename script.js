const searchInput =
    document.getElementById("searchInput");

const cards =
    document.querySelectorAll(".card");

searchInput.addEventListener("input", function() {

    const keyword = searchInput.value.toLowerCase();

    cards.forEach(function(card) {

        const text = card.innerText.toLowerCase();

        if (text.includes(keyword)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });

});