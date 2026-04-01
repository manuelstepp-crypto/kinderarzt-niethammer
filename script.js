// ========================================
// Header scroll effect
// ========================================
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
});

// ========================================
// Mobile navigation
// ========================================
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');

const navOverlay = document.getElementById('navOverlay');

function openMobileNav() {
    hamburger.classList.add('active');
    nav.classList.add('open');
    navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeMobileNav() {
    hamburger.classList.remove('active');
    nav.classList.remove('open');
    navOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

hamburger.addEventListener('click', () => {
    if (nav.classList.contains('open')) {
        closeMobileNav();
    } else {
        openMobileNav();
    }
});

// Close mobile nav on overlay click
navOverlay.addEventListener('click', closeMobileNav);

// Close mobile nav on link click
nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMobileNav);
});

// ========================================
// Active nav link on scroll
// ========================================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function updateActiveLink() {
    const scrollY = window.scrollY + 100;

    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollY >= top && scrollY < top + height) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${id}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', updateActiveLink);

// ========================================
// Scroll animations (fade-in)
// ========================================
function initFadeIn() {
    const elements = document.querySelectorAll(
        '.service-card, .about-image, .about-content, .gallery-item, .review-card, .contact-card, .contact-form-wrapper, .stat-item'
    );

    elements.forEach(el => el.classList.add('fade-in'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    elements.forEach(el => observer.observe(el));
}

initFadeIn();

// ========================================
// Service card modals
// ========================================
const serviceData = {
    vorsorge: {
        title: 'Vorsorgeuntersuchungen',
        text: `<p>Die Vorsorgeuntersuchungen (U1 bis U11 sowie J1 und J2) sind ein zentraler Bestandteil unserer Praxis. Sie dienen der frühzeitigen Erkennung von Entwicklungsstörungen, Erkrankungen und Auffälligkeiten bei Kindern und Jugendlichen.</p>
        <p>Wir nehmen uns ausreichend Zeit, um den Entwicklungsstand Ihres Kindes umfassend zu beurteilen und Sie bei allen Fragen rund um die Gesundheit und Entwicklung Ihres Kindes zu beraten.</p>`
    },
    impfungen: {
        title: 'Impfungen & Impfberatung',
        text: `<p>Wir führen alle von der Ständigen Impfkommission (STIKO) empfohlenen Schutzimpfungen durch und beraten Sie individuell zu Impfungen für Ihr Kind.</p>
        <p>Dabei berücksichtigen wir den aktuellen Impfkalender, eventuelle Nachholimpfungen und besondere Situationen wie Reisen oder Vorerkrankungen.</p>`
    },
    asthma: {
        title: 'Asthma & Neurodermitis',
        text: `<p>Als zertifizierter Asthma- und Neurodermitistrainer bietet Dr. Niethammer eine spezialisierte Betreuung für Kinder mit chronischen Atemwegserkrankungen und Hauterkrankungen.</p>
        <p>Unsere Schulungen helfen Kindern und Eltern, den Umgang mit der Erkrankung im Alltag zu meistern und die Lebensqualität nachhaltig zu verbessern.</p>`
    },
    psychosomatik: {
        title: 'Psychosomatische Grundversorgung',
        text: `<p>Viele körperliche Beschwerden bei Kindern und Jugendlichen haben auch seelische Ursachen. In unserer Praxis nehmen wir uns Zeit, um diese Zusammenhänge zu erkennen und ganzheitlich zu behandeln.</p>
        <p>Wir bieten Beratung und Begleitung bei Themen wie Schulangst, Bauchschmerzen ohne organische Ursache, Schlafstörungen und weiteren psychosomatischen Beschwerden.</p>`
    },
    reise: {
        title: 'Reisemedizin',
        text: `<p>Planen Sie eine Reise mit Ihrer Familie? Wir beraten Sie umfassend zu gesundheitlichen Risiken und empfohlenen Impfungen für Ihr Reiseziel.</p>
        <p>Von der Malariaprophylaxe bis zu speziellen Reiseimpfungen — wir sorgen dafür, dass Ihre Familie bestens auf die Reise vorbereitet ist.</p>`
    },
    akut: {
        title: 'Akutsprechstunde',
        text: `<p>Bei akuten Erkrankungen Ihres Kindes bieten wir schnelle Hilfe in unserer Akutsprechstunde. Fieber, Infekte, Verletzungen — wir sind für Sie da.</p>
        <p>Bitte rufen Sie uns vorher kurz an, damit wir uns optimal auf Ihren Besuch vorbereiten können.</p>`
    },
    allergie: {
        title: 'Allergiediagnostik',
        text: `<p>Wir bieten eine umfassende Allergiediagnostik für Kinder und Jugendliche an, einschließlich Prick-Tests, Blutuntersuchungen und individuelle Beratung.</p>
        <p>Auf Basis der Ergebnisse erstellen wir einen individuellen Behandlungsplan für Ihr Kind.</p>`
    },
    jugend: {
        title: 'Jugendmedizin',
        text: `<p>Die Jugendmedizin ist ein besonderer Schwerpunkt unserer Praxis. Wir begleiten Jugendliche bei allen gesundheitlichen Fragen rund um Pubertät, Entwicklung und Prävention.</p>
        <p>In einem vertrauensvollen Umfeld besprechen wir auch sensible Themen wie Sexualaufklärung, Verhütung und psychische Gesundheit.</p>`
    }
};

const modalOverlay = document.getElementById('modalOverlay');
const modalContent = document.getElementById('modalContent');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => {
        const service = card.dataset.service;
        const data = serviceData[service];
        if (data) {
            modalContent.innerHTML = `<h3>${data.title}</h3>${data.text}`;
            modalOverlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    });
});

function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

// ========================================
// Contact form
// ========================================
document.getElementById('contactForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Nachricht gesendet!';
    btn.style.background = '#22c55e';
    btn.disabled = true;

    setTimeout(() => {
        btn.textContent = originalText;
        btn.style.background = '';
        btn.disabled = false;
        e.target.reset();
    }, 3000);
});

// ========================================
// Smooth counter animation for stats
// ========================================
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const text = el.textContent;
                const match = text.match(/^([\d.]+)(\+?)$/);

                if (match) {
                    const target = parseFloat(match[1]);
                    const suffix = match[2];
                    const isFloat = text.includes('.');
                    const duration = 1500;
                    const start = performance.now();

                    function update(now) {
                        const elapsed = now - start;
                        const progress = Math.min(elapsed / duration, 1);
                        const eased = 1 - Math.pow(1 - progress, 3);
                        const current = target * eased;

                        el.textContent = (isFloat ? current.toFixed(1) : Math.floor(current)) + suffix;

                        if (progress < 1) {
                            requestAnimationFrame(update);
                        }
                    }

                    requestAnimationFrame(update);
                }

                observer.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

animateCounters();

// ========================================
// Mobile sticky CTA bar
// ========================================
const mobileCta = document.getElementById('mobileCta');

if (mobileCta) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 600) {
            mobileCta.classList.add('visible');
        } else {
            mobileCta.classList.remove('visible');
        }
    });
}