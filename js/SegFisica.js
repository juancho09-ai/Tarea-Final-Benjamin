document.addEventListener("DOMContentLoaded", () => {
    const blockTabs = document.querySelectorAll(".block-tab");
    const blockSections = document.querySelectorAll(".block-section");
    const tocList = document.getElementById("tocList");

    function renderQuickToc(sectionId) {
        const activeSection = document.getElementById(sectionId);
        const articles = activeSection.querySelectorAll("article.doc-card");
        tocList.innerHTML = "";

        articles.forEach((article) => {
            const id = article.getAttribute("id");
            const badge = article.querySelector(".card-badge")?.textContent || "";
            const title = article.querySelector("h2")?.textContent || "";

            const li = document.createElement("li");
            const link = document.createElement("a");
            link.href = `#${id}`;
            link.textContent = `${badge}: ${title}`;
            li.appendChild(link);
            tocList.appendChild(li);
        });
    }

    blockTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const targetId = tab.getAttribute("data-target");

            blockTabs.forEach((t) => t.classList.remove("active"));
            blockSections.forEach((s) => s.classList.remove("active"));

            tab.classList.add("active");
            document.getElementById(targetId).classList.add("active");

            renderQuickToc(targetId);
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    // Inicializar índice del primer bloque
    renderQuickToc("sec-fundamentos");
});