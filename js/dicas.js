
document.addEventListener("DOMContentLoaded", () => {

    const searchInput = document.getElementById("buscarDica");
    const categoryButtons = document.querySelectorAll(".categoria-btn");
    const cards = document.querySelectorAll(".dica-card");
    const emptyMessage = document.getElementById("dicasVazio");

    let selectedCategory = "todos";

    // FILTRAR AS DICAS
    function filterDicas() {

        const searchText = searchInput.value.toLowerCase().trim();
        let visibleCards = 0;

        cards.forEach(card => {

            const category = card.dataset.category;
            const content = card.textContent.toLowerCase();

            const matchesCategory =
                selectedCategory === "todos" ||
                category === selectedCategory;

            const matchesSearch = content.includes(searchText);

            const shouldShow = matchesCategory && matchesSearch;

            card.style.display = shouldShow ? "flex" : "none";

            if (!shouldShow) {
                card.classList.remove("expanded");

                const button = card.querySelector(".ler-mais");

                button.innerHTML =
                    'Leia mais <i class="fa-solid fa-arrow-right"></i>';
            }

            if (shouldShow) {
                visibleCards++;
            }

        });

        emptyMessage.style.display =
            visibleCards === 0 ? "block" : "none";
    }

    // FILTROS DE CATEGORIA
    categoryButtons.forEach(button => {

        button.addEventListener("click", () => {

            categoryButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            button.classList.add("active");

            selectedCategory = button.dataset.category;

            filterDicas();

        });

    });

    // PESQUISA
    searchInput.addEventListener("input", filterDicas);

    // EXPANDIR E RECOLHER ARTIGOS
    cards.forEach(card => {

        const button = card.querySelector(".ler-mais");

        button.addEventListener("click", () => {

            const isExpanded = card.classList.toggle("expanded");

            button.innerHTML = isExpanded
                ? 'Ler menos <i class="fa-solid fa-arrow-up"></i>'
                : 'Leia mais <i class="fa-solid fa-arrow-right"></i>';

        });

    });

});
