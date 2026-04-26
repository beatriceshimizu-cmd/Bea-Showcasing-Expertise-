/*!
* Start Bootstrap - Personal v1.0.1 (https://startbootstrap.com/template-overviews/personal)
* Copyright 2013-2023 Start Bootstrap
* Licensed under MIT (https://github.com/StartBootstrap/startbootstrap-personal/blob/master/LICENSE)
*/
// This file is intentionally blank
// Use this file to add JavaScript to your project

window.addEventListener("DOMContentLoaded", function () {
    if (window.bootstrap) {
        return;
    }

    document.querySelectorAll(".navbar-toggler[data-bs-target]").forEach(function (toggler) {
        const target = document.querySelector(toggler.getAttribute("data-bs-target"));

        if (!target) {
            return;
        }

        toggler.addEventListener("click", function () {
            const isOpen = target.classList.toggle("show");
            toggler.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
    });
});
