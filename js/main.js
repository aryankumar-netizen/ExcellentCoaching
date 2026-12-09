(function ($) {
    "use strict";

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();

    // Clear any legacy inline WOW hiding
    document.querySelectorAll(".wow").forEach(function (el) {
        el.style.visibility = "visible";
        el.style.opacity = "";
    });

    // Accessible keyboard activation for clickable feature tiles (Enter / Space)
    document.querySelectorAll('.ec-feature-tile[role="button"]').forEach(function (tile) {
        tile.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                tile.click();
            } else if (e.key === " ") {
                e.preventDefault();
            }
        });
        tile.addEventListener("keyup", function (e) {
            if (e.key === " ") {
                tile.click();
            }
        });
    });

    // Sync aria-pressed on dark mode toggle
    var themeToggleBtn = document.getElementById("ec-theme-toggle");
    if (themeToggleBtn) {
        var syncThemeAria = function () {
            var isDark = document.documentElement.getAttribute("data-theme") === "dark";
            themeToggleBtn.setAttribute("aria-pressed", isDark ? "true" : "false");
        };
        syncThemeAria();
        themeToggleBtn.addEventListener("click", function () {
            setTimeout(syncThemeAria, 0);
        });
    }

    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('scrolled');
        } else {
            $('.sticky-top').removeClass('scrolled');
        }
    });

    // Dropdown hover for desktop
    const $dropdown = $(".dropdown");
    const $dropdownToggle = $(".dropdown-toggle");
    const $dropdownMenu = $(".dropdown-menu");
    const showClass = "show";

    $(window).on("load resize", function () {
        if (window.matchMedia("(min-width: 992px)").matches) {
            $dropdown.hover(
                function () {
                    const $this = $(this);
                    $this.addClass(showClass);
                    $this.find($dropdownToggle).attr("aria-expanded", "true");
                    $this.find($dropdownMenu).addClass(showClass);
                },
                function () {
                    const $this = $(this);
                    $this.removeClass(showClass);
                    $this.find($dropdownToggle).attr("aria-expanded", "false");
                    $this.find($dropdownMenu).removeClass(showClass);
                }
            );
        } else {
            $dropdown.off("mouseenter mouseleave");
        }
    });

    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({ scrollTop: 0 }, prefersReducedMotion ? 0 : 800, 'swing');
        return false;
    });

    // Header carousel
    if ($(".header-carousel").length && $.fn.owlCarousel) {
        $(".header-carousel").owlCarousel({
            autoplay: !prefersReducedMotion,
            autoplayHoverPause: true,
            smartSpeed: prefersReducedMotion ? 0 : 1000,
            items: 1,
            dots: false,
            loop: true,
            nav: true,
            navText: [
                '<i class="bi bi-chevron-left" aria-hidden="true"></i><span class="visually-hidden">Previous Slide</span>',
                '<i class="bi bi-chevron-right" aria-hidden="true"></i><span class="visually-hidden">Next Slide</span>'
            ]
        });
    }

    // Testimonial carousel
    if ($(".testimonial-carousel").length && $.fn.owlCarousel) {
        $(".testimonial-carousel").owlCarousel({
            autoplay: !prefersReducedMotion,
            autoplayHoverPause: true,
            smartSpeed: prefersReducedMotion ? 0 : 1000,
            center: true,
            margin: 24,
            dots: true,
            loop: true,
            nav: false,
            responsive: {
                0: { items: 1 },
                768: { items: 2 },
                992: { items: 3 }
            }
        });
    }

    // Lightweight IntersectionObserver Scroll-Reveal System (.ec-reveal & .ec-reveal-zoom)
    (function initScrollReveals() {
        if (prefersReducedMotion) return;

        var STAGGER_DELAYS = ["0.1s", "0.2s", "0.3s", "0.4s"];

        function registerReveal(el, cls, delay) {
            if (!el || el.closest(".modal") || el.closest(".owl-item.cloned")) return;
            if (!el.classList.contains("ec-reveal") && !el.classList.contains("ec-reveal-zoom")) {
                el.classList.add(cls || "ec-reveal");
            }
            if (delay && !el.style.getPropertyValue("--ec-reveal-delay")) {
                el.style.setProperty("--ec-reveal-delay", delay);
            }
        }

        function registerGrid(selector, cls, cycle) {
            var nodes = Array.from(document.querySelectorAll(selector)).filter(function (el) {
                return !el.closest(".owl-item.cloned") && !el.closest(".modal");
            });
            var stepCount = cycle || STAGGER_DELAYS.length;
            nodes.forEach(function (el, idx) {
                registerReveal(el, cls, STAGGER_DELAYS[idx % stepCount]);
            });
        }

        // Staggered grids & card collections
        registerGrid(".ec-feature-grid .ec-feature-tile", "ec-reveal", 4);
        registerGrid(".ec-stats-grid .ec-stat-card", "ec-reveal", 4);
        registerGrid(".category .row .wow", "ec-reveal-zoom", 4);
        registerGrid("#popular-courses .course-item", "ec-reveal", 3);
        registerGrid(".team-item", "ec-reveal", 4);
        registerGrid(".ec-methodology-item", "ec-reveal", 4);
        registerGrid(".ec-module-card", "ec-reveal", 4);
        registerGrid(".ec-discount-card", "ec-reveal", 3);
        registerGrid(".ec-schedule-table tbody tr", "ec-reveal", 4);
        registerGrid(".testimonial-item", "ec-reveal", 4);
        registerGrid(".ec-sitemap-card", "ec-reveal", 4);

        // Section titles, headings, standalone cards & auth panels
        document.querySelectorAll(
            ".section-title, .ec-results-strip-header, .ec-feature-card, .ec-info-card, .ec-auth-intro, .ec-auth-card"
        ).forEach(function (el) {
            registerReveal(el, "ec-reveal");
        });

        document.querySelectorAll(".container .text-center h2, .container-xxl .text-center h2").forEach(function (el) {
            if (!el.closest(".page-header") && !el.closest(".ec-subpage-hero") && !el.closest(".ec-profile-header")) {
                registerReveal(el, "ec-reveal", "0.1s");
            }
        });

        document.querySelectorAll(".ec-section-alt .row > .col-lg-6.wow").forEach(function (el, idx) {
            registerReveal(el, "ec-reveal", STAGGER_DELAYS[idx % 2]);
        });

        var revealNodes = Array.from(document.querySelectorAll(".ec-reveal, .ec-reveal-zoom"));
        if (!revealNodes.length) return;

        function revealNode(el) {
            if (el.classList.contains("is-revealed")) return;
            el.classList.add("is-revealed");
            var delaySec = parseFloat(el.style.getPropertyValue("--ec-reveal-delay") || "0");
            setTimeout(function () {
                el.classList.add("ec-reveal-done");
            }, 850 + Math.round(delaySec * 1000));
        }

        function revealVisibleOrPassed() {
            var vh = window.innerHeight || document.documentElement.clientHeight;
            var atBottom = (window.scrollY + vh) >= (document.documentElement.scrollHeight - 40);
            revealNodes.forEach(function (el) {
                if (el.classList.contains("is-revealed")) return;
                var target = el.closest(".testimonial-carousel") || el;
                var rect = target.getBoundingClientRect();
                if (atBottom || (rect.width > 0 && rect.height > 0 && rect.top <= vh + 40)) {
                    revealNode(el);
                }
            });
        }

        if ("IntersectionObserver" in window) {
            var observer = new IntersectionObserver(function (entries) {
                var vh = window.innerHeight || document.documentElement.clientHeight;
                entries.forEach(function (entry) {
                    if (entry.isIntersecting || entry.boundingClientRect.top <= vh) {
                        revealNode(entry.target);
                        if (entry.target.classList.contains("testimonial-carousel")) {
                            entry.target.querySelectorAll(".testimonial-item.ec-reveal").forEach(revealNode);
                        }
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.05,
                rootMargin: "0px 0px -30px 0px"
            });

            revealNodes.forEach(function (el) {
                observer.observe(el);
            });
            document.querySelectorAll(".testimonial-carousel").forEach(function (carousel) {
                observer.observe(carousel);
            });
        }

        // Reveal initially visible items immediately
        requestAnimationFrame(revealVisibleOrPassed);

        // Safety fallback timer (600ms) so elements never stay stuck invisible
        setTimeout(function () {
            if (!("IntersectionObserver" in window)) {
                revealNodes.forEach(revealNode);
            } else {
                revealVisibleOrPassed();
            }
        }, 600);

        var scrollSafetyTimer;
        window.addEventListener("scroll", function () {
            clearTimeout(scrollSafetyTimer);
            scrollSafetyTimer = setTimeout(revealVisibleOrPassed, 600);
        }, { passive: true });
        window.addEventListener("load", function () {
            setTimeout(revealVisibleOrPassed, 600);
        });
    })();

})(jQuery);

// Contact form validation & accessible feedback
(function () {
    const contactForm = document.getElementById("contactForm");
    if (!contactForm) return;

    const statusEl = document.getElementById("contactFormStatus");

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const subjectInput = document.getElementById("subject");
        const messageInput = document.getElementById("message");

        const checks = [
            { el: nameInput, msg: "Please enter your name." },
            { el: emailInput, msg: "Please enter a valid email address." },
            { el: subjectInput, msg: "Please enter the subject." },
            { el: messageInput, msg: "Please enter your message." }
        ];

        for (const item of checks) {
            if (!item.el || !item.el.value.trim() || (item.el.type === "email" && !item.el.checkValidity())) {
                if (statusEl) {
                    statusEl.className = "alert alert-danger mt-3";
                    statusEl.textContent = item.msg;
                }
                if (item.el) item.el.focus();
                return;
            }
        }

        if (statusEl) {
            statusEl.className = "alert alert-success mt-3";
            statusEl.textContent = "Thank you! Your inquiry has been received by Excellent Coaching, Gulshan-e-Iqbal Campus. Our admissions desk will reply shortly.";
        }
        contactForm.reset();
    });
})();

// Demo class booking form validation & feedback (login.html)
(function () {
    const demoForm = document.getElementById("demoBookingForm");
    if (!demoForm) return;

    const statusEl = document.getElementById("demoBookingStatus");

    demoForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const nameInput = document.getElementById("name");
        const emailInput = document.getElementById("email");
        const courseSelect = document.getElementById("course");

        if (!nameInput.value.trim()) {
            if (statusEl) {
                statusEl.className = "alert alert-danger mt-3";
                statusEl.textContent = "Please enter the student's full name.";
            }
            nameInput.focus();
            return;
        }
        if (!emailInput.value.trim() || !emailInput.checkValidity()) {
            if (statusEl) {
                statusEl.className = "alert alert-danger mt-3";
                statusEl.textContent = "Please enter a valid email address.";
            }
            emailInput.focus();
            return;
        }
        if (!courseSelect.value) {
            if (statusEl) {
                statusEl.className = "alert alert-danger mt-3";
                statusEl.textContent = "Please select a program or course.";
            }
            courseSelect.focus();
            return;
        }

        if (statusEl) {
            statusEl.className = "alert alert-success mt-3";
            statusEl.textContent = "Your Free Demo Class request has been submitted! Our Karachi admissions team will contact you shortly, or chat directly on WhatsApp (+92 300 1234567).";
        }
        demoForm.reset();
    });
})();

// Pre-select course from ?course= query param on login.html
(function () {
    const courseSelect = document.getElementById("course");
    if (!courseSelect) return;
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("course");
    if (!requested) return;
    for (let i = 0; i < courseSelect.options.length; i++) {
        if (courseSelect.options[i].value.toLowerCase().includes(requested.toLowerCase()) ||
            courseSelect.options[i].text.toLowerCase().includes(requested.toLowerCase())) {
            courseSelect.selectedIndex = i;
            break;
        }
    }
})();

// Shared Quick Demo Booking Modal controller & validation (Bootstrap 5.0.0 safe)
window.ecOpenDemoModal = function (courseName) {
    const modalEl = document.getElementById("modalBookDemo");
    if (!modalEl || typeof bootstrap === "undefined") {
        window.location.href = courseName ? "login.html?course=" + encodeURIComponent(courseName) : "login.html";
        return;
    }

    const selectEl = document.getElementById("demoModalCourse");
    const statusEl = document.getElementById("demoModalStatus");
    const nameEl = document.getElementById("demoModalName");
    const phoneEl = document.getElementById("demoModalPhone");

    if (statusEl) {
        statusEl.className = "";
        statusEl.textContent = "";
    }
    [nameEl, phoneEl, selectEl].forEach(function (field) {
        if (field) field.removeAttribute("aria-invalid");
    });

    if (selectEl && courseName) {
        const target = courseName.trim().toLowerCase();
        let matched = false;
        for (let i = 0; i < selectEl.options.length; i++) {
            const optVal = selectEl.options[i].value.toLowerCase();
            const optTxt = selectEl.options[i].text.toLowerCase();
            if (optVal === target || (optVal && (optVal.includes(target) || target.includes(optVal))) || optTxt.includes(target)) {
                selectEl.selectedIndex = i;
                matched = true;
                break;
            }
        }
        if (!matched) {
            const opt = document.createElement("option");
            opt.value = courseName;
            opt.textContent = courseName;
            selectEl.appendChild(opt);
            selectEl.value = courseName;
        }
    }

    const showTargetModal = function () {
        const demoModal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);
        demoModal.show();
    };

    // If another modal (e.g. syllabus modal) is open, wait for it to close before opening #modalBookDemo
    const openModals = Array.from(document.querySelectorAll(".modal.show")).filter(function (openModal) {
        return openModal.id !== "modalBookDemo";
    });

    if (openModals.length > 0) {
        const primaryOpen = openModals[0];
        let opened = false;
        const proceed = function () {
            if (opened) return;
            opened = true;
            primaryOpen.removeEventListener("hidden.bs.modal", proceed);
            showTargetModal();
        };
        primaryOpen.addEventListener("hidden.bs.modal", proceed);
        openModals.forEach(function (openModal) {
            const inst = bootstrap.Modal.getInstance(openModal) || new bootstrap.Modal(openModal);
            inst.hide();
        });
        setTimeout(proceed, 380);
    } else {
        showTargetModal();
    }
};

// Support data-demo-course buttons declaratively as well as inline ecOpenDemoModal calls
document.addEventListener("click", function (event) {
    const trigger = event.target.closest("[data-demo-course]");
    if (!trigger) return;
    event.preventDefault();
    window.ecOpenDemoModal(trigger.getAttribute("data-demo-course"));
});

(function () {
    const modalEl = document.getElementById("modalBookDemo");
    const quickForm = document.getElementById("demoModalForm");
    if (!quickForm) return;

    if (modalEl) {
        modalEl.addEventListener("shown.bs.modal", function () {
            const nameEl = document.getElementById("demoModalName");
            if (nameEl && document.activeElement !== document.getElementById("demoModalPhone") &&
                document.activeElement !== document.getElementById("demoModalCourse")) {
                nameEl.focus();
            }
        });
    }

    const statusEl = document.getElementById("demoModalStatus");
    const nameEl = document.getElementById("demoModalName");
    const phoneEl = document.getElementById("demoModalPhone");
    const courseEl = document.getElementById("demoModalCourse");

    [nameEl, phoneEl, courseEl].forEach(function (field) {
        if (!field) return;
        field.addEventListener("input", function () {
            field.removeAttribute("aria-invalid");
        });
        field.addEventListener("change", function () {
            field.removeAttribute("aria-invalid");
        });
    });

    quickForm.addEventListener("submit", function (event) {
        event.preventDefault();

        [nameEl, phoneEl, courseEl].forEach(function (field) {
            if (field) field.removeAttribute("aria-invalid");
        });

        if (!nameEl || !nameEl.value.trim()) {
            statusEl.className = "alert alert-danger mt-3 mb-0";
            statusEl.textContent = "Please enter the student's full name.";
            if (nameEl) {
                nameEl.setAttribute("aria-invalid", "true");
                nameEl.focus();
            }
            return;
        }
        const cleanPhone = phoneEl ? phoneEl.value.replace(/[^\d+]/g, "") : "";
        if (!phoneEl || cleanPhone.length < 7) {
            statusEl.className = "alert alert-danger mt-3 mb-0";
            statusEl.textContent = "Please enter a valid mobile / WhatsApp number.";
            if (phoneEl) {
                phoneEl.setAttribute("aria-invalid", "true");
                phoneEl.focus();
            }
            return;
        }
        if (!courseEl || !courseEl.value) {
            statusEl.className = "alert alert-danger mt-3 mb-0";
            statusEl.textContent = "Please select a coaching program.";
            if (courseEl) {
                courseEl.setAttribute("aria-invalid", "true");
                courseEl.focus();
            }
            return;
        }

        const chosenCourse = courseEl.value;
        const chosenPhone = phoneEl.value.trim();
        const studentName = nameEl.value.trim();
        statusEl.className = "alert alert-success mt-3 mb-0";
        statusEl.textContent = "Confirmed! Demo Class booked for " + studentName + " in " + chosenCourse + ". Our Block-6 Gulshan-e-Iqbal desk will call you shortly on " + chosenPhone + ".";
        quickForm.reset();
        // Restore chosen course in dropdown so user sees what was booked or can inspect
        for (let i = 0; i < courseEl.options.length; i++) {
            if (courseEl.options[i].value === chosenCourse) {
                courseEl.selectedIndex = i;
                break;
            }
        }
    });
})();

// Dedicated Faculty Page direct demo booking form (.ec-faculty-demo-form)
(function () {
    const forms = document.querySelectorAll(".ec-faculty-demo-form");
    if (!forms.length) return;

    forms.forEach(function (form) {
        const statusEl = form.querySelector(".ec-faculty-demo-status");
        const nameEl = form.querySelector("[name='studentName']");
        const phoneEl = form.querySelector("[name='studentPhone']");
        const emailEl = form.querySelector("[name='studentEmail']");
        const courseEl = form.querySelector("[name='course']");
        const modeEl = form.querySelector("[name='studyMode']");
        const instructorName = form.getAttribute("data-instructor") || "our faculty";

        [nameEl, phoneEl, emailEl, courseEl].forEach(function (field) {
            if (!field) return;
            field.addEventListener("input", function () {
                field.removeAttribute("aria-invalid");
            });
            field.addEventListener("change", function () {
                field.removeAttribute("aria-invalid");
            });
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            [nameEl, phoneEl, emailEl, courseEl].forEach(function (field) {
                if (field) field.removeAttribute("aria-invalid");
            });

            if (!nameEl || !nameEl.value.trim()) {
                if (statusEl) {
                    statusEl.className = "alert alert-danger mt-3 mb-0 ec-faculty-demo-status";
                    statusEl.textContent = "Please enter the student's full name.";
                }
                if (nameEl) {
                    nameEl.setAttribute("aria-invalid", "true");
                    nameEl.focus();
                }
                return;
            }

            const cleanPhone = phoneEl ? phoneEl.value.replace(/[^\d+]/g, "") : "";
            if (!phoneEl || cleanPhone.length < 7) {
                if (statusEl) {
                    statusEl.className = "alert alert-danger mt-3 mb-0 ec-faculty-demo-status";
                    statusEl.textContent = "Please enter a valid mobile or WhatsApp number.";
                }
                if (phoneEl) {
                    phoneEl.setAttribute("aria-invalid", "true");
                    phoneEl.focus();
                }
                return;
            }

            if (emailEl && emailEl.value.trim() && !emailEl.checkValidity()) {
                if (statusEl) {
                    statusEl.className = "alert alert-danger mt-3 mb-0 ec-faculty-demo-status";
                    statusEl.textContent = "Please enter a valid email address or leave it blank.";
                }
                emailEl.setAttribute("aria-invalid", "true");
                emailEl.focus();
                return;
            }

            if (!courseEl || !courseEl.value) {
                if (statusEl) {
                    statusEl.className = "alert alert-danger mt-3 mb-0 ec-faculty-demo-status";
                    statusEl.textContent = "Please select a batch or program.";
                }
                if (courseEl) {
                    courseEl.setAttribute("aria-invalid", "true");
                    courseEl.focus();
                }
                return;
            }

            const selectedCourse = courseEl.value;
            const selectedMode = modeEl ? modeEl.value : "On-Campus (Gulshan-e-Iqbal)";
            const studentName = nameEl.value.trim();
            const studentPhone = phoneEl.value.trim();

            if (statusEl) {
                statusEl.className = "alert alert-success mt-3 mb-0 ec-faculty-demo-status";
                statusEl.textContent = "Free Demo Class confirmed with " + instructorName + " for " + studentName + " (" + selectedCourse + " - " + selectedMode + "). Our Block-6 Gulshan-e-Iqbal desk will contact you on " + studentPhone + ".";
            }
            form.reset();
        });
    });
})();

// Dedicated Course Page Direct Enroll / Demo Booking Form (.ec-course-enroll-form)
(function () {
    const forms = document.querySelectorAll(".ec-course-enroll-form");
    if (!forms.length) return;

    forms.forEach(function (form) {
        const statusEl = form.querySelector(".ec-course-enroll-status");
        const nameEl = form.querySelector("[name='studentName']");
        const phoneEl = form.querySelector("[name='studentPhone']");
        const emailEl = form.querySelector("[name='studentEmail']");
        const shiftEl = form.querySelector("[name='batchShift']");
        const modeEl = form.querySelector("[name='studyMode']");
        const courseName = form.getAttribute("data-course") || "Selected Course";

        [nameEl, phoneEl, emailEl, shiftEl].forEach(function (field) {
            if (!field) return;
            field.addEventListener("input", function () {
                field.removeAttribute("aria-invalid");
            });
            field.addEventListener("change", function () {
                field.removeAttribute("aria-invalid");
            });
        });

        form.addEventListener("submit", function (event) {
            event.preventDefault();

            [nameEl, phoneEl, emailEl, shiftEl].forEach(function (field) {
                if (field) field.removeAttribute("aria-invalid");
            });

            if (!nameEl || !nameEl.value.trim()) {
                if (statusEl) {
                    statusEl.className = "alert alert-danger mt-3 mb-0 ec-course-enroll-status";
                    statusEl.textContent = "Please enter the student's full name.";
                }
                if (nameEl) {
                    nameEl.setAttribute("aria-invalid", "true");
                    nameEl.focus();
                }
                return;
            }

            const cleanPhone = phoneEl ? phoneEl.value.replace(/[^\d+]/g, "") : "";
            if (!phoneEl || cleanPhone.length < 7) {
                if (statusEl) {
                    statusEl.className = "alert alert-danger mt-3 mb-0 ec-course-enroll-status";
                    statusEl.textContent = "Please enter a valid mobile or WhatsApp number.";
                }
                if (phoneEl) {
                    phoneEl.setAttribute("aria-invalid", "true");
                    phoneEl.focus();
                }
                return;
            }

            if (emailEl && emailEl.value.trim() && !emailEl.checkValidity()) {
                if (statusEl) {
                    statusEl.className = "alert alert-danger mt-3 mb-0 ec-course-enroll-status";
                    statusEl.textContent = "Please enter a valid email address or leave it blank.";
                }
                emailEl.setAttribute("aria-invalid", "true");
                emailEl.focus();
                return;
            }

            const selectedShift = shiftEl ? shiftEl.value : "Standard Batch";
            const selectedMode = modeEl ? modeEl.value : "On-Campus (Block-6, Gulshan-e-Iqbal)";
            const studentName = nameEl.value.trim();
            const studentPhone = phoneEl.value.trim();

            if (statusEl) {
                statusEl.className = "alert alert-success mt-3 mb-0 ec-course-enroll-status";
                statusEl.textContent = "Seat Reserved! Your Free Demo & Enrollment request for " + courseName + " (" + selectedShift + " - " + selectedMode + ") is confirmed for " + studentName + ". Our Gulshan-e-Iqbal desk will call you on " + studentPhone + ".";
            }
            form.reset();
        });
    });
})();

// Bottom-left Sleek Toast Helper + Real Downloadable Syllabus & Fee Brochure Generator
(function () {
    const SYLLABUS_CATALOG = {
        matric: {
            filename: "Excellent_Coaching_Matric_Science_Syllabus_2026.html",
            title: "Matriculation Science (9th & 10th - Sindh Board)",
            board: "BSEK Karachi Board",
            fee: "Rs. 3,500 / month",
            schedule: "Mon-Sat | 4:00 PM - 6:30 PM (On-Campus & Hybrid Online)",
            faculty: "Prof. Tariq Mahmood (M.Phil. Physics, 16+ Yrs Exp) & Ms. Hina Kashif",
            highlights: [
                "Complete 9th & 10th Science BSEK textbook + reduced/updated board pattern coverage",
                "10-Year Karachi Board past-paper workshops & numerical solving bootcamps",
                "Weekly Saturday objective MCQ + structured subjective assessment with parent SMS alerts",
                "Small batch cap of 25 students at Main Campus, Block-6, Gulshan-e-Iqbal, Karachi"
            ],
            modules: [
                { name: "Physics", topics: "Physical Quantities, Kinematics, Dynamics, Work & Energy, Geometric Optics, Current Electricity, Nuclear Physics" },
                { name: "Chemistry", topics: "Stoichiometry, Atomic Structure, Periodic Table, Chemical Bonding, Solutions, Hydrocarbons & Industrial Chemistry" },
                { name: "Mathematics", topics: "Matrices & Determinants, Logarithms, Algebraic Manipulation, Factorisation, Trigonometry, Geometry Theorems" },
                { name: "Biology / Computer Science", topics: "Biology: Biodiversity, Cell Biology, Enzymes, Genetics | CS: Problem Solving, C Language Basics, Logic Gates, HTML/CSS" },
                { name: "English & Composition", topics: "Comprehension passages, essays, formal applications, grammar precision, idioms & BSEK paper presentation" }
            ],
            discounts: "10% Sibling Concession | Up to 25% Merit Scholarship (85%+ in Previous Exam) | Zero Admission Fee on Quarterly Payment"
        },
        preeng: {
            filename: "Excellent_Coaching_Pre_Engineering_Syllabus_2026.html",
            title: "Intermediate Pre-Engineering (1st & 2nd Year)",
            board: "BIEK Karachi + ECAT / NED Foundation",
            fee: "Rs. 4,500 / month",
            schedule: "Mon-Sat | 6:30 PM - 9:00 PM (On-Campus & Hybrid Online)",
            faculty: "Prof. Tariq Mahmood (M.Phil. Physics, B.Sc. Hons. Math)",
            highlights: [
                "Synchronized XI & XII BIEK subjective mastery plus parallel NED / FAST / NUST MCQ foundation",
                "Dedicated Saturday engineering numerical & calculus derivation workshops",
                "Printed formula handbooks, 10-year BIEK solved banks & bi-weekly full-length mocks",
                "25-student maximum classroom ratio at Block-6, Gulshan-e-Iqbal"
            ],
            modules: [
                { name: "XI & XII Mathematics", topics: "Complex Numbers, Matrices, Permutations & Binomial Theorem, Trigonometry, Limits & Continuity, Differential & Integral Calculus, Vectors, Conic Sections" },
                { name: "XI & XII Physics", topics: "Scalars & Vectors, Projectile Motion, Wave Mechanics, Thermodynamics, Electrostatics, Electromagnetism, Alternating Current, Modern Physics" },
                { name: "XI & XII Chemistry", topics: "Stoichiometry, Chemical Equilibrium, Electrochemistry, s/p/d-Block Elements, Organic Functional Groups & Reaction Mechanisms" },
                { name: "ECAT / NED Entrance Lab", topics: "Timed 100-MCQ drills, mental math shortcuts, option elimination & mock aptitude full-paper diagnostics" }
            ],
            discounts: "10% Sibling Concession | Up to 25% A-1 Merit Scholarship (85%+ in Matric) | Free Printed Formula Compendium"
        },
        premed: {
            filename: "Excellent_Coaching_Pre_Medical_MDCAT_Syllabus_2026.html",
            title: "Pre-Medical & MDCAT Foundation",
            board: "BIEK Pre-Medical + PMDC MDCAT",
            fee: "Rs. 5,000 / month",
            schedule: "Mon-Sat | 5:00 PM - 8:00 PM (On-Campus & Hybrid Online)",
            faculty: "Dr. Ayesha Siddiqui (MBBS, M.Phil. Biochemistry - DUHS / DOW Mentor)",
            highlights: [
                "Diagram-driven MBBS-led lectures bridging Sindh Textbook Board & PMDC MDCAT syllabus",
                "Weekly 200-MCQ OMR bubble-sheet diagnostics with line-by-line textbook referencing",
                "Comprehensive Organic Chemistry mechanism charts & rapid Medical Physics shortcuts",
                "1-on-1 weekly weak-topic remediation clinics at Block-6, Gulshan-e-Iqbal"
            ],
            modules: [
                { name: "XI & XII Biology", topics: "Biological Molecules, Cell Structure, Enzymes, Bioenergetics, Human Physiology (Digestion, Circulation, Nervous System), Inheritance, Biotechnology" },
                { name: "Pre-Medical Chemistry", topics: "Chemical Bonding, Kinetics, Transition Elements, Hydrocarbons, Alkyl Halides, Alcohols/Phenols, Aldehydes, Carboxylic Acids, Macromolecules" },
                { name: "Medical Physics", topics: "Force & Motion, Work & Power, Optics, Current Electricity, Electromagnetism, Atomic Spectra & Radiation Physics" },
                { name: "MDCAT Logical Reasoning & English", topics: "Vocabulary, sentence correction, critical thinking patterns & negative-marking strategy sessions" }
            ],
            discounts: "10% Sibling Discount | 25% Top-Performer Scholarship (90%+ in IX/X/XI) | Complimentary OMR Past-Paper Vault"
        },
        ics: {
            filename: "Excellent_Coaching_ICS_Computer_Science_Syllabus_2026.html",
            title: "ICS Computer Science & Programming",
            board: "BIEK ICS + University CS Prep",
            fee: "Rs. 4,200 / month",
            schedule: "Mon-Sat | 6:30 PM - 9:00 PM (Dedicated Workstation Lab)",
            faculty: "Sir Bilal Ahmed (MS Computer Science - FAST-NUCES)",
            highlights: [
                "Hands-on compiler & SQL workbench labs alongside BIEK theory preparation",
                "Complete Practical Journal completion, viva mock interviews & flowchart debugging",
                "Mathematics & Statistics / Physics pairing aligned with FAST / IBA / KU CS entry tests",
                "Small 25-student cohorts with live code projection & debugging clinics"
            ],
            modules: [
                { name: "C / C++ & OOP Programming", topics: "Variables, Control Structures, Loops, Functions, Pointers, Arrays, File Handling, Classes & Inheritance" },
                { name: "Database Management & SQL", topics: "ER Diagrams, Relational Algebra, Normalization (1NF-3NF), MS Access Practicals & SQL Queries" },
                { name: "Computer Fundamentals & Logic", topics: "Number Systems, Boolean Algebra, Logic Gates, Operating Systems, Networking & OSI Model" },
                { name: "ICS Mathematics", topics: "Trigonometry, Matrices, Differentiation, Integration, Vectors & Analytical Geometry" }
            ],
            discounts: "10% Sibling Discount | 20% Scholarship for Combined Full-Stack Track | Free Printed Practical Journal"
        },
        ielts: {
            filename: "Excellent_Coaching_Spoken_English_IELTS_Syllabus_2026.html",
            title: "Spoken English & IELTS Preparation",
            board: "Cambridge Academic / General Training (Band 7.5+)",
            fee: "Rs. 4,000 / month",
            schedule: "Mon-Fri | 5:00 PM - 7:00 PM (Live Speaking Club Included)",
            faculty: "Ms. Hina Kashif (M.Phil. English Literature, CELTA Certified)",
            highlights: [
                "Interactive English-only immersion speaking clubs & pronunciation clinics",
                "Daily line-by-line grading of IELTS Writing Task 1 & Task 2 essays",
                "Weekly Cambridge Academic / GT full timed 4-module mock exams with band feedback",
                "Small 20-seat communication cohorts ensuring individual speaking time every session"
            ],
            modules: [
                { name: "IELTS Speaking & Spoken Fluency", topics: "Pronunciation, stress/intonation, Part 1/2/3 Cue Cards, debate fluency, lexical resource upgrades" },
                { name: "IELTS Writing Mastery", topics: "Academic charts/processes, Formal/Semi-formal letters, Task 2 argument essays, Coherence & Grammar accuracy" },
                { name: "Reading Strategies", topics: "True/False/Not Given traps, Matching Headings, skimming & scanning under 60-minute exam pressure" },
                { name: "Listening & Accent Precision", topics: "Form completion, multiple-choice distractor decoding, academic lectures across UK/AU/US accents" }
            ],
            discounts: "10% Early-Bird Group Discount | Free Diagnostic Band Mock Test before Admission | Free Cambridge Practice Material"
        },
        fullstack: {
            filename: "Excellent_Coaching_FullStack_Web_IT_Syllabus_2026.html",
            title: "Full-Stack Web & IT Career Diploma",
            board: "Project-Based Engineering & Freelancing Track",
            fee: "Rs. 5,000 / month",
            schedule: "Weekend & Evening Batches (Sat-Sun / Mon-Fri 6:30 PM - 9:00 PM)",
            faculty: "Sir Bilal Ahmed (MS Computer Science - Senior Full-Stack Architect)",
            highlights: [
                "Build and deploy 4 production web applications with live GitHub repositories",
                "Hands-on MERN stack training: HTML5, CSS3, ES6+, React, Node.js, Express, MongoDB & PostgreSQL",
                "Dedicated Freelancing & Tech Career sprint: Upwork/Fiverr proposals, CV review & mock tech interviews",
                "Mentor code reviews & recorded sessions for revision"
            ],
            modules: [
                { name: "Module 1: Modern UI Foundations", topics: "Semantic HTML5, Modern CSS3 (Flexbox, Grid, Responsive Layouts), Bootstrap 5 & Accessible Components" },
                { name: "Module 2: JavaScript & React SPAs", topics: "ES6+ Modern JS, Async/Await & Fetch APIs, React Components, Hooks, Routing & State Management" },
                { name: "Module 3: Backend APIs & Databases", topics: "Node.js, Express REST APIs, JWT Authentication, MongoDB Mongoose & PostgreSQL Relational Queries" },
                { name: "Module 4: Deployment & Freelancing", topics: "Git & GitHub workflows, cloud deployment, portfolio site launch, Upwork/Fiverr bidding & client communication" }
            ],
            discounts: "15% Upfront 6-Month Diploma Rebate | 10% Student ID Concession | Free Live Domain Portfolio Workshop"
        }
    };

    const SLUG_ALIASES = {
        "matric": "matric",
        "preeng": "preeng",
        "pre-eng": "preeng",
        "premed": "premed",
        "pre-med": "premed",
        "ics": "ics",
        "ielts": "ielts",
        "fullstack": "fullstack",
        "full-stack": "fullstack"
    };

    function escapeHtml(text) {
        return String(text || "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;");
    }

    function getToastContainer() {
        let container = document.querySelector(".ec-toast-container");
        if (!container) {
            container = document.createElement("div");
            container.className = "ec-toast-container";
            container.setAttribute("aria-live", "polite");
            container.setAttribute("aria-atomic", "true");
            document.body.appendChild(container);
        }
        return container;
    }

    window.ecShowToast = function (title, description) {
        const container = getToastContainer();
        const toast = document.createElement("div");
        toast.className = "ec-toast";
        toast.setAttribute("role", "status");

        const iconWrap = document.createElement("span");
        iconWrap.className = "ec-toast-icon";
        iconWrap.setAttribute("aria-hidden", "true");
        iconWrap.innerHTML = '<i class="fa fa-check"></i>';

        const body = document.createElement("div");
        body.className = "ec-toast-body";

        const titleEl = document.createElement("div");
        titleEl.className = "ec-toast-title";
        titleEl.textContent = title || "Done!";

        const descEl = document.createElement("div");
        descEl.className = "ec-toast-desc";
        descEl.textContent = description || "";

        body.appendChild(titleEl);
        if (description) body.appendChild(descEl);

        const closeBtn = document.createElement("button");
        closeBtn.type = "button";
        closeBtn.className = "ec-toast-close";
        closeBtn.setAttribute("aria-label", "Dismiss notification");
        closeBtn.innerHTML = "&times;";

        let dismissTimer = null;
        function removeToast() {
            if (dismissTimer) clearTimeout(dismissTimer);
            toast.classList.remove("ec-toast-show");
            setTimeout(function () {
                if (toast.parentNode) toast.parentNode.removeChild(toast);
            }, 320);
        }

        closeBtn.addEventListener("click", removeToast);
        toast.appendChild(iconWrap);
        toast.appendChild(body);
        toast.appendChild(closeBtn);
        container.appendChild(toast);

        requestAnimationFrame(function () {
            toast.classList.add("ec-toast-show");
        });

        dismissTimer = setTimeout(removeToast, 5500);
    };

    function buildSyllabusDocument(course) {
        const highlightsHtml = course.highlights.map(function (item) {
            return "<li>" + escapeHtml(item) + "</li>";
        }).join("\n");

        const modulesHtml = course.modules.map(function (mod, idx) {
            return (
                '<div class="module">' +
                "<h3>" + (idx + 1) + ". " + escapeHtml(mod.name) + "</h3>" +
                "<p>" + escapeHtml(mod.topics) + "</p>" +
                "</div>"
            );
        }).join("\n");

        return [
            "<!DOCTYPE html>",
            '<html lang="en">',
            "<head>",
            '<meta charset="utf-8">',
            "<title>" + escapeHtml(course.title) + " - 2026-27 Syllabus & Fee Brochure</title>",
            "<style>",
            "body{font-family:'Segoe UI',Arial,sans-serif;color:#0F172A;background:#FFFFFF;margin:0;padding:32px;line-height:1.6;}",
            ".sheet{max-width:860px;margin:0 auto;border:1px solid #E2E8F0;border-top:6px solid #881337;border-radius:12px;padding:32px;}",
            ".header{display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;border-bottom:2px solid #F1F5F9;padding-bottom:18px;margin-bottom:22px;}",
            ".brand{font-size:22px;font-weight:800;color:#09090B;}.brand span{color:#881337;}",
            ".meta{font-size:13px;color:#475569;text-align:right;}",
            "h1{font-size:24px;margin:0 0 8px;color:#09090B;}",
            ".badge-row{display:flex;flex-wrap:wrap;gap:8px;margin:12px 0 20px;}",
            ".badge{background:#FFF1F2;border:1px solid #FECDD3;color:#881337;padding:5px 12px;border-radius:99px;font-size:13px;font-weight:700;}",
            "h2{font-size:16px;text-transform:uppercase;letter-spacing:0.06em;color:#881337;margin:22px 0 10px;}",
            ".module{background:#F8FAFC;border:1px solid #E2E8F0;border-left:4px solid #881337;border-radius:8px;padding:12px 16px;margin-bottom:10px;}",
            ".module h3{margin:0 0 4px;font-size:15px;color:#09090B;} .module p{margin:0;font-size:14px;color:#334155;}",
            ".footer{margin-top:26px;padding-top:16px;border-top:1px solid #E2E8F0;font-size:13px;color:#475569;}",
            "</style>",
            "</head>",
            "<body>",
            '<div class="sheet">',
            '  <div class="header">',
            '    <div><div class="brand">Excellent<span>Coaching</span> Karachi</div><div>Official 2026-27 Course Syllabus &amp; Fee Brochure</div></div>',
            '    <div class="meta"><strong>Block-6, Gulshan-e-Iqbal, Karachi</strong><br>WhatsApp / Call: +92 300 1234567<br>info@excellentcoaching.pk</div>',
            "  </div>",
            "  <h1>" + escapeHtml(course.title) + "</h1>",
            '  <div class="badge-row">',
            '    <span class="badge">' + escapeHtml(course.board) + "</span>",
            '    <span class="badge">Fee: ' + escapeHtml(course.fee) + "</span>",
            '    <span class="badge">' + escapeHtml(course.schedule) + "</span>",
            "  </div>",
            "  <p><strong>Lead Instructor:</strong> " + escapeHtml(course.faculty) + "</p>",
            "  <h2>Program Highlights &amp; Testing</h2>",
            "  <ul>" + highlightsHtml + "</ul>",
            "  <h2>Module-by-Module Curriculum Breakdown</h2>",
            modulesHtml,
            "  <h2>Fee Structure &amp; Scholarship Options</h2>",
            "  <p><strong>Monthly Tuition:</strong> " + escapeHtml(course.fee) + "<br><strong>Concessions:</strong> " + escapeHtml(course.discounts) + "</p>",
            '  <div class="footer">Admissions Desk: Main Campus, Block-6, Gulshan-e-Iqbal, Karachi &nbsp;|&nbsp; WhatsApp: <strong>+92 300 1234567</strong> &nbsp;|&nbsp; Walk-in Demo Classes Available Daily</div>',
            "</div>",
            "</body>",
            "</html>"
        ].join("\n");
    }

    window.ecDownloadSyllabus = function (courseSlug) {
        const normalized = SLUG_ALIASES[String(courseSlug || "").toLowerCase().trim()] || "matric";
        const course = SYLLABUS_CATALOG[normalized];
        if (!course) return;

        const htmlContent = buildSyllabusDocument(course);
        const blob = new Blob([htmlContent], { type: "text/html;charset=utf-8" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = course.filename;
        link.style.display = "none";
        document.body.appendChild(link);
        link.click();

        setTimeout(function () {
            if (link.parentNode) link.parentNode.removeChild(link);
            URL.revokeObjectURL(url);
        }, 1200);

        window.ecShowToast(
            "Syllabus downloaded!",
            course.title + " (" + course.fee + ") — " + course.filename + " saved."
        );
    };
})();
