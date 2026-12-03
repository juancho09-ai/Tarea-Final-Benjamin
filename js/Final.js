document.addEventListener("DOMContentLoaded", () => {
    const stepTabs = document.querySelectorAll(".step-tab");
    const stepSections = document.querySelectorAll(".step-section");
    const blockToc = document.getElementById("blockToc");

    function updateBlockToc(sectionId) {
        const currentSection = document.getElementById(sectionId);
        const cards = currentSection.querySelectorAll("article.card-block");
        blockToc.innerHTML = "";

        cards.forEach((card) => {
            const id = card.getAttribute("id");
            const tag = card.querySelector(".sec-tag")?.textContent || "";
            const title = card.querySelector("h2")?.textContent || "";

            const li = document.createElement("li");
            const link = document.createElement("a");
            link.href = `#${id}`;
            link.textContent = `${tag}: ${title}`;
            li.appendChild(link);
            blockToc.appendChild(li);
        });
    }

    stepTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const targetStep = tab.getAttribute("data-step");

            stepTabs.forEach((t) => t.classList.remove("active"));
            stepSections.forEach((s) => s.classList.remove("active"));

            tab.classList.add("active");
            document.getElementById(targetStep).classList.add("active");

            updateBlockToc(targetStep);
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    updateBlockToc("step-bases");
});