const tabs = document.querySelectorAll(".merch-tab");
const cards = document.querySelectorAll(".merch-card");

tabs.forEach(tab => {
    tab.addEventListener("click", () => {
        tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        const filter = tab.dataset.filter;
        cards.forEach(card => {
            const show = filter === "all" || card.dataset.line === filter;
            card.style.display = show ? "" : "none";
        });
    });
});