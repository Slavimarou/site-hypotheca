
document.addEventListener('DOMContentLoaded', () => {

    // --- Header & Mobile Menu ---
    const header = document.querySelector('.header');
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    // Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Menu
    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            const icon = mobileToggle.querySelector('.bar');
            // Add animation logic here if needed
        });
    }

    // --- Smooth Scroll for Anchors ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Close mobile menu if open
                navLinks.classList.remove('active');

                const headerHeight = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight - 20;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // --- Fade In Animation Details ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });

    // --- Accordion ---
    const accordions = document.querySelectorAll('.accordion-header');
    accordions.forEach(acc => {
        acc.addEventListener('click', function () {
            const content = this.nextElementSibling;
            const expanded = this.getAttribute('aria-expanded') === 'true';

            // Close all others (optional - nice for clean UI)
            accordions.forEach(otherAcc => {
                if (otherAcc !== this) {
                    otherAcc.setAttribute('aria-expanded', 'false');
                    otherAcc.nextElementSibling.style.maxHeight = null;
                }
            });

            this.setAttribute('aria-expanded', !expanded);
            if (!expanded) {
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                content.style.maxHeight = null;
            }
        });
    });

    // --- Multi-step Form Logic ---
    const form = document.getElementById('contactForm');
    if (form) {
        let currentStep = 1;
        const totalSteps = 3;

        const nextButtons = document.querySelectorAll('.next-step');
        const prevButtons = document.querySelectorAll('.prev-step');
        const steps = document.querySelectorAll('.form-step');
        const progressSteps = document.querySelectorAll('.progress-step');

        // Chips selection
        document.querySelectorAll('.chip').forEach(chip => {
            chip.addEventListener('click', () => {
                const group = chip.closest('.chip-group');
                if (group.hasAttribute('data-single')) {
                    group.querySelectorAll('.chip').forEach(c => c.classList.remove('selected'));
                    chip.classList.add('selected');
                    // Store value in hidden input if exists
                    const inputId = group.getAttribute('data-input-id');
                    if (inputId) document.getElementById(inputId).value = chip.dataset.value;
                } else {
                    // Multi select not implemented but ready logic
                }
            });
        });

        function showStep(step) {
            steps.forEach(s => s.classList.remove('active'));
            document.querySelector(`.form-step[data-step="${step}"]`).classList.add('active');

            // Update Progress
            progressSteps.forEach((p, index) => {
                if (index + 1 < step) {
                    p.classList.add('completed');
                    p.classList.remove('active');
                    p.innerHTML = ''; // clear number for checkmark CSS
                } else if (index + 1 === step) {
                    p.classList.add('active');
                    p.classList.remove('completed');
                    p.innerHTML = step;
                } else {
                    p.classList.remove('active', 'completed');
                    p.innerHTML = index + 1;
                }
            });
            currentStep = step;
        }

        function validateStep(step) {
            const currentStepEl = document.querySelector(`.form-step[data-step="${step}"]`);
            const inputs = currentStepEl.querySelectorAll('input[required], select[required], textarea[required]');
            let valid = true;

            inputs.forEach(input => {
                const error = input.nextElementSibling.classList.contains('form-error') ? input.nextElementSibling : input.parentNode.querySelector('.form-error');
                if (!input.value.trim()) {
                    valid = false;
                    if (error) error.style.display = 'block';
                    input.style.borderColor = 'var(--color-error)';
                } else {
                    if (error) error.style.display = 'none';
                    input.style.borderColor = 'var(--color-border)';
                }
            });

            // Specific validation for chips if required? 
            // Simplified for now.

            return valid;
        }

        nextButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                if (validateStep(currentStep)) {
                    if (currentStep < totalSteps) {
                        showStep(currentStep + 1);
                    }
                }
            });
        });

        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                if (validateStep(currentStep)) {

                    const action = form.getAttribute('action');

                    // Fonction pour afficher le succès (code existant réutilisé)
                    const showSuccess = () => {
                        document.querySelector('.form-container').innerHTML = `
                            <div class="text-center" style="padding: 40px 0;">
                                <div style="font-size: 3rem; margin-bottom: 20px;">✅</div>
                                <h2 style="color: var(--color-primary);">Merci, votre demande est bien envoyée</h2>
                                <p>Nous revenons vers vous dès que possible pour clarifier votre besoin.</p>
                                <p class="text-secondary">Délai habituel : 24–48h ouvrées</p>
                                <a href="index.html" class="btn btn-primary" style="margin-top: 20px;">Retour à l'accueil</a>
                            </div>
                        `;
                        form.scrollIntoView({ behavior: 'smooth' });
                    };

                    // Si pas d'action définie (mode démo), on affiche juste le succès
                    if (!action || action === "#") {
                        showSuccess();
                        return;
                    }

                    // Sinon, envoi réel via Fetch (Formspree, etc.)
                    const submitBtn = form.querySelector('button[type="submit"]');
                    const originalBtnText = submitBtn.innerText;
                    submitBtn.innerText = 'Envoi en cours...';
                    submitBtn.disabled = true;

                    const formData = new FormData(form);

                    fetch(action, {
                        method: 'POST',
                        body: formData,
                        headers: {
                            'Accept': 'application/json'
                        }
                    })
                        .then(response => {
                            if (response.ok) {
                                showSuccess();
                            } else {
                                response.json().then(data => {
                                    if (Object.hasOwn(data, 'errors')) {
                                        alert(data["errors"].map(error => error["message"]).join(", "));
                                    } else {
                                        alert('Une erreur est survenue lors de l\'envoi. Merci de réessayer.');
                                    }
                                });
                                submitBtn.innerText = originalBtnText;
                                submitBtn.disabled = false;
                            }
                        })
                        .catch(error => {
                            console.error('Erreur:', error);
                            alert('Une erreur est survenue lors de l\'envoi. Vérifiez votre connexion et réessayez.');
                            submitBtn.innerText = originalBtnText;
                            submitBtn.disabled = false;
                        });
                }
            });
        }
    }
});
