document.addEventListener("DOMContentLoaded", () => {
    // 1. Navegación principal por los 3 bloques laterales
    const navItems = document.querySelectorAll(".nav-item");
    const contentBlocks = document.querySelectorAll(".content-block");

    navItems.forEach((btn) => {
        btn.addEventListener("click", () => {
            const targetBlock = btn.getAttribute("data-block");

            navItems.forEach((item) => item.classList.remove("active"));
            contentBlocks.forEach((block) => block.classList.remove("active"));

            btn.classList.add("active");
            document.getElementById(targetBlock).classList.add("active");

            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    // 2. Filtro interactivo para la tabla de clasificación (Punto 12)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const tableRows = document.querySelectorAll("#controlsTable tbody tr");

    filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const filterValue = button.getAttribute("data-filter");

            filterButtons.forEach((btn) => btn.classList.remove("active"));
            button.classList.add("active");

            tableRows.forEach((row) => {
                const rowType = row.getAttribute("data-type");
                if (filterValue === "all" || rowType === filterValue) {
                    row.style.display = "";
                } else {
                    row.style.display = "none";
                }
            });
        });
    });

    // 3. Selector de entornos tecnológicos (Punto 14)
    const envButtons = document.querySelectorAll(".env-btn");
    const envPanels = document.querySelectorAll(".env-panel");

    envButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const targetEnv = button.getAttribute("data-env");

            envButtons.forEach((btn) => btn.classList.remove("active"));
            envPanels.forEach((panel) => panel.classList.remove("active"));

            button.classList.add("active");
            document.getElementById(targetEnv).classList.add("active");
        });
    });
});