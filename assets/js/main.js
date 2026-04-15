window.tailwind = window.tailwind || {};
window.tailwind.config = {
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                primary: "#000000",
                "primary-container": "#3b3b3b",
                surface: "#f9f9f9",
                "surface-container-low": "#f3f3f4",
                "surface-container-lowest": "#ffffff",
                "surface-container-high": "#e8e8e8",
                "outline-variant": "#c6c6c6",
                "on-surface": "#1a1c1c"
            },
            borderRadius: {
                DEFAULT: "0.25rem"
            },
            fontFamily: {
                headline: ["Inter", "sans-serif"],
                body: ["Inter", "sans-serif"],
                label: ["Inter", "sans-serif"]
            }
        }
    }
};

document.addEventListener("DOMContentLoaded", function () {
    var body = document.body;
    var pageBlurTargets = Array.from(document.querySelectorAll("[data-blur-target]"));
    var header = document.querySelector("[data-site-header]");
    var navLinks = Array.from(document.querySelectorAll(".nav-link"));
    var sections = Array.from(document.querySelectorAll("section[id]"));
    var revealItems = Array.from(document.querySelectorAll(".reveal"));
    var mobileToggle = document.querySelector("[data-mobile-toggle]");
    var mobilePanel = document.querySelector("[data-mobile-panel]");
    var backToTop = document.querySelector("[data-back-to-top]");
    var counters = Array.from(document.querySelectorAll("[data-counter-target]"));
    var progressBridge = document.querySelector("[data-progress-bridge]");
    var faqButtons = Array.from(document.querySelectorAll("[data-faq-button]"));
    var form = document.querySelector("[data-contact-form]");
    var formStatus = document.querySelector("[data-form-status]");
    var yearNode = document.querySelector("[data-current-year]");
    var storyButtons = Array.from(document.querySelectorAll("[data-story-trigger]"));
    var modal = document.querySelector("[data-story-modal]");
    var modalTitle = document.querySelector("[data-modal-title]");
    var modalText = document.querySelector("[data-modal-text]");
    var modalClose = document.querySelector("[data-story-close]");
    var donateButtons = Array.from(document.querySelectorAll("[data-donate-trigger]"));
    var legalButtons = Array.from(document.querySelectorAll("[data-legal-trigger]"));
    var infoModal = document.querySelector("[data-info-modal]");
    var infoTitle = document.querySelector("[data-info-title]");
    var infoText = document.querySelector("[data-info-text]");
    var infoClose = document.querySelector("[data-info-close]");

    var storyCopy = {
        mateo: {
            title: "Mateo, 10 anos",
            body: "Durante meses, Mateo alterno entre trabajos informales y noches en un refugio. En Aulas Puente completo su nivelacion de lectura en ocho semanas y hoy asiste a una escuela publica con acompanamiento psicopedagogico semanal."
        },
        lucia: {
            title: "Lucia, 12 anos",
            body: "Lucia habia abandonado el sistema escolar por violencia intrafamiliar. Con apoyo emocional, tutorias y mediacion con su nueva escuela, recupero su continuidad educativa y participa como mentora de otras ninas."
        },
        emiliano: {
            title: "Emiliano, 13 anos",
            body: "Emiliano llego sin escolaridad formal reciente y con alto rezago en matematica. Tras cuatro meses de trabajo personalizado y talleres de habilidades socioemocionales, ingreso al grado correspondiente a su edad."
        }
    };

    var infoCopy = {
        donate: {
            title: "Donaciones en preparacion",
            paragraphs: [
                "La integracion de donaciones aun no esta disponible en esta version del sitio.",
                "Estamos preparando una ruta segura para aportes, con seguimiento, comprobantes y opciones de colaboracion recurrente.",
                "Si quieres avanzar con una alianza, usa el formulario de contacto y el equipo te respondera con los siguientes pasos."
            ]
        },
        privacidad: {
            title: "Privacidad",
            paragraphs: [
                "Recopilamos solo los datos necesarios para responder consultas y coordinar colaboraciones.",
                "No compartimos informacion personal con terceros salvo que sea necesario para operar el formulario o cumplir obligaciones legales."
            ]
        },
        terminos: {
            title: "Terminos",
            paragraphs: [
                "El sitio se ofrece con fines informativos y de contacto institucional.",
                "Los contenidos pueden actualizarse para reflejar mejoras del programa, del equipo o de los canales de colaboracion."
            ]
        },
        contacto: {
            title: "Contacto",
            paragraphs: [
                "Puedes escribirnos desde el formulario, por correo o por telefono para coordinar una llamada.",
                "Respondemos consultas institucionales, propuestas de voluntariado y alianzas educativas."
            ]
        },
        transparencia: {
            title: "Transparencia",
            paragraphs: [
                "Mantenemos trazabilidad sobre acompanamientos, sedes y aliados para dar seguimiento al impacto.",
                "La publicacion de reportes y resumenes de gestion se incorpora como parte del crecimiento institucional del proyecto."
            ]
        }
    };

    function setPageBlur(isBlurred) {
        pageBlurTargets.forEach(function (node) {
            node.classList.toggle("is-blurred", isBlurred);
        });
    }

    function openModalDialog(dialogNode) {
        if (!dialogNode) {
            return;
        }

        dialogNode.hidden = false;
        body.style.overflow = "hidden";
        setPageBlur(true);
    }

    function closeModalDialog(dialogNode) {
        if (!dialogNode) {
            return;
        }

        dialogNode.hidden = true;
        body.style.overflow = "";
        setPageBlur(false);
    }

    function openInfoModal(key) {
        var content = infoCopy[key];

        if (!content || !infoModal) {
            return;
        }

        infoTitle.textContent = content.title;
        infoText.innerHTML = content.paragraphs
            .map(function (paragraph) {
                return "<p>" + paragraph + "</p>";
            })
            .join("");

        openModalDialog(infoModal);
    }

    function onScroll() {
        if (window.scrollY > 16) {
            header.classList.add("is-scrolled");
        } else {
            header.classList.remove("is-scrolled");
        }

        if (window.scrollY > 460) {
            backToTop.classList.add("is-visible");
        } else {
            backToTop.classList.remove("is-visible");
        }
    }

    function setActiveNav(id) {
        navLinks.forEach(function (link) {
            var isActive = link.getAttribute("href") === "#" + id;
            link.classList.toggle("is-active", isActive);
            link.setAttribute("aria-current", isActive ? "page" : "false");
        });
    }

    var sectionObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    setActiveNav(entry.target.id);
                }
            });
        },
        {
            rootMargin: "-40% 0px -45% 0px",
            threshold: 0.01
        }
    );

    sections.forEach(function (section) {
        sectionObserver.observe(section);
    });

    var revealObserver = new IntersectionObserver(
        function (entries, observer) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.16
        }
    );

    revealItems.forEach(function (item) {
        revealObserver.observe(item);
    });

    mobileToggle.addEventListener("click", function () {
        var isOpen = mobilePanel.classList.toggle("is-open");
        mobileToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    document.querySelectorAll("[data-mobile-link]").forEach(function (link) {
        link.addEventListener("click", function () {
            mobilePanel.classList.remove("is-open");
            mobileToggle.setAttribute("aria-expanded", "false");
        });
    });

    donateButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            openInfoModal("donate");
        });
    });

    legalButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            openInfoModal(button.getAttribute("data-legal-trigger"));
        });
    });

    backToTop.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    function animateCounter(node) {
        var raw = node.getAttribute("data-counter-target") || "0";
        var target = parseInt(raw, 10);
        var prefix = node.getAttribute("data-counter-prefix") || "";
        var suffix = node.getAttribute("data-counter-suffix") || "";
        var duration = 1300;
        var start = performance.now();

        function frame(now) {
            var elapsed = now - start;
            var progress = Math.min(elapsed / duration, 1);
            var eased = 1 - Math.pow(1 - progress, 3);
            var value = Math.floor(target * eased);
            node.textContent = prefix + value.toLocaleString("es-AR") + suffix;

            if (progress < 1) {
                requestAnimationFrame(frame);
            }
        }

        requestAnimationFrame(frame);
    }

    var impactSection = document.querySelector("#impacto");
    var counterTriggered = false;

    var counterObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (!counterTriggered && entry.isIntersecting) {
                    counterTriggered = true;
                    counters.forEach(animateCounter);
                }
            });
        },
        { threshold: 0.3 }
    );

    if (impactSection) {
        counterObserver.observe(impactSection);
    }

    var bridgeObserver = new IntersectionObserver(
        function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    progressBridge.classList.add("is-active");
                }
            });
        },
        { threshold: 0.4 }
    );

    if (progressBridge) {
        bridgeObserver.observe(progressBridge);
    }

    faqButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            var expanded = button.getAttribute("aria-expanded") === "true";
            faqButtons.forEach(function (b) {
                b.setAttribute("aria-expanded", "false");
            });
            button.setAttribute("aria-expanded", expanded ? "false" : "true");
        });
    });

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    if (form) {
        form.addEventListener("submit", async function (event) {
            event.preventDefault();

            var name = form.querySelector("[name='nombre']").value.trim();
            var email = form.querySelector("[name='email']").value.trim();
            var message = form.querySelector("[name='mensaje']").value.trim();
            var endpoint = form.getAttribute("data-form-endpoint") || "";
            var submitButton = form.querySelector("button[type='submit']");

            if (!name || !email || !message) {
                formStatus.textContent = "Completa todos los campos para enviar tu mensaje.";
                formStatus.classList.remove("text-green-700");
                formStatus.classList.add("text-red-700");
                return;
            }

            if (!validateEmail(email)) {
                formStatus.textContent = "Ingresa un correo valido para continuar.";
                formStatus.classList.remove("text-green-700");
                formStatus.classList.add("text-red-700");
                return;
            }

            if (!endpoint) {
                formStatus.textContent = "No hay endpoint configurado para enviar el formulario.";
                formStatus.classList.remove("text-green-700");
                formStatus.classList.add("text-red-700");
                return;
            }

            if (submitButton) {
                submitButton.disabled = true;
                submitButton.textContent = "Enviando...";
            }

            try {
                var response = await fetch(endpoint, {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Accept: "application/json"
                    },
                    body: JSON.stringify({
                        nombre: name,
                        email: email,
                        mensaje: message,
                        source: "aulas-puente-landing"
                    })
                });

                if (!response.ok) {
                    throw new Error("Error en el envio");
                }

                formStatus.textContent = "Mensaje enviado. Gracias por sumarte al puente.";
                formStatus.classList.remove("text-red-700");
                formStatus.classList.add("text-green-700");
                form.reset();
            } catch (error) {
                formStatus.textContent = "No pudimos enviar tu mensaje ahora. Intenta de nuevo en unos minutos.";
                formStatus.classList.remove("text-green-700");
                formStatus.classList.add("text-red-700");
            } finally {
                if (submitButton) {
                    submitButton.disabled = false;
                    submitButton.textContent = "Enviar Mensaje";
                }
            }
        });
    }

    function closeStoryModal() {
        closeModalDialog(modal);
    }

    storyButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            var key = button.getAttribute("data-story-trigger");
            var story = storyCopy[key];

            if (!story || !modal) {
                return;
            }

            modalTitle.textContent = story.title;
            modalText.textContent = story.body;
            modal.hidden = false;
            body.style.overflow = "hidden";
        });
    });

    if (modalClose) {
        modalClose.addEventListener("click", closeStoryModal);
    }

    if (modal) {
        modal.addEventListener("click", function (event) {
            if (event.target === modal) {
                closeStoryModal();
            }
        });
    }

    if (infoClose) {
        infoClose.addEventListener("click", function () {
            closeModalDialog(infoModal);
        });
    }

    if (infoModal) {
        infoModal.addEventListener("click", function (event) {
            if (event.target === infoModal) {
                closeModalDialog(infoModal);
            }
        });
    }

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape") {
            closeStoryModal();
            closeModalDialog(infoModal);
        }
    });

    if (yearNode) {
        yearNode.textContent = String(new Date().getFullYear());
    }

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
});
