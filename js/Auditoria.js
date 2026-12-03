document.addEventListener("DOMContentLoaded", () => {
    // 1. Lógica de navegación entre pestañas
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabContents = document.querySelectorAll(".tab-content");

    tabButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const targetId = button.getAttribute("data-target");

            // Quitar clase active de todos los botones y contenidos
            tabButtons.forEach((btn) => btn.classList.remove("active"));
            tabContents.forEach((content) => content.classList.remove("active"));

            // Activar el botón seleccionado y su sección correspondiente
            button.classList.add("active");
            document.getElementById(targetId).classList.add("active");

            // Subir suavemente al inicio del contenido
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    });

    // 2. Validador interactivo de Política de Contraseñas
    const passInput = document.getElementById("passInput");
    if (passInput) {
        const reqLen = document.getElementById("req-len");
        const reqUpper = document.getElementById("req-upper");
        const reqLower = document.getElementById("req-lower");
        const reqNum = document.getElementById("req-num");
        const reqSym = document.getElementById("req-sym");

        passInput.addEventListener("input", () => {
            const val = passInput.value;

            updateStatus(reqLen, val.length >= 12, "Mínimo 12 caracteres");
            updateStatus(reqUpper, /[A-Z]/.test(val), "Al menos una mayúscula");
            updateStatus(reqLower, /[a-z]/.test(val), "Al menos una minúscula");
            updateStatus(reqNum, /[0-9]/.test(val), "Al menos un número");
            updateStatus(reqSym, /[^A-Za-z0-9]/.test(val), "Al menos un símbolo especial (!@#$...)");
        });
    }

    function updateStatus(element, isValid, text) {
        if (isValid) {
            element.textContent = `✅ ${text}`;
            element.style.color = "#15803d";
            element.style.fontWeight = "600";
        } else {
            element.textContent = `❌ ${text}`;
            element.style.color = "#64748b";
            element.style.fontWeight = "normal";
        }
    }
});

