
document.addEventListener("DOMContentLoaded", function () {

    const toggleButtons = document.querySelectorAll(".password-toggle");

    toggleButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const targetId = button.dataset.target;
            const passwordInput = document.getElementById(targetId);

            if (!passwordInput) return;

            if (passwordInput.type === "password") {
                passwordInput.type = "text";
                button.textContent = "Hide";
                button.setAttribute("aria-label", "Hide password");
            } else {
                passwordInput.type = "password";
                button.textContent = "Show";
                button.setAttribute("aria-label", "Show password");
            }

        });

    });

});
