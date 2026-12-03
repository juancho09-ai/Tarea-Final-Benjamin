document.addEventListener("DOMContentLoaded", () => {
    // 1. Navegación entre los 4 bloques principales
    const stageButtons = document.querySelectorAll(".stage-btn");
    const stagePanels = document.querySelectorAll(".stage-panel");

    stageButtons.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetId = btn.getAttribute("data-stage");

            stageButtons.forEach((b) => b.classList.remove("active"));
            stagePanels.forEach((p) => p.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(targetId).classList.add("active");

            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    // 2. Alternador de Señales de Alerta (Red Flags: Datos vs Software)
    const rfTabs = document.querySelectorAll(".rf-tab");
    const rfLists = document.querySelectorAll(".rf-list");

    rfTabs.forEach((tab) => {
        tab.addEventListener("click", () => {
            const targetRf = tab.getAttribute("data-rf");

            rfTabs.forEach((t) => t.classList.remove("active"));
            rfLists.forEach((l) => l.classList.remove("active"));

            tab.classList.add("active");
            document.getElementById(targetRf).classList.add("active");
        });
    });
});