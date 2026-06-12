document.addEventListener('DOMContentLoaded', () => {
    // 1. TYPEWRITER ANIMATION FOR HERO TITLE
    const heroName = document.getElementById('hero-name');
    if (heroName) {
        const prefixText = "Hi, I'm ";
        const nameText = "Abdullah";

        // Re-construct inner HTML with separate spans for animation
        heroName.innerHTML = `<span id="type-prefix"></span><span class="name-highlight" id="type-name"></span><span class="cursor-blink">|</span>`;

        const prefixEl = document.getElementById('type-prefix');
        const nameEl = document.getElementById('type-name');

        let i = 0;
        function typePrefix() {
            if (i < prefixText.length) {
                prefixEl.textContent += prefixText.charAt(i);
                i++;
                setTimeout(typePrefix, 70);
            } else {
                let j = 0;
                function typeName() {
                    if (j < nameText.length) {
                        nameEl.textContent += nameText.charAt(j);
                        j++;
                        setTimeout(typeName, 110);
                    }
                }
                setTimeout(typeName, 150);
            }
        }

        // Start typewriter after a short delay
        setTimeout(typePrefix, 400);
    }

    // 2. INTERACTIVE FORM TRANSMISSION STATES
    const form = document.querySelector('form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;

            // Disable all fields
            const inputs = form.querySelectorAll('input, textarea');
            inputs.forEach(input => input.disabled = true);
            submitBtn.disabled = true;

            // Step 1: Connecting
            submitBtn.textContent = 'CONNECTING...';

            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                _subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };

            setTimeout(() => {
                // Step 2: Sending
                submitBtn.textContent = 'Sending...';

                fetch("https://formsubmit.co/ajax/abdullahsd030404@gmail.com", {
                    method: "POST",
                    headers: {
                        'Content-Type': 'application/json',
                        'Accept': 'application/json'
                    },
                    body: JSON.stringify(formData)
                })
                    .then(response => {
                        if (response.ok) {
                            // Step 3: Success
                            submitBtn.textContent = 'Submitted Successfully';
                            submitBtn.style.backgroundColor = '#10b981'; // green color

                            setTimeout(() => {
                                // Reset Form
                                form.reset();
                                inputs.forEach(input => input.disabled = false);
                                submitBtn.disabled = false;
                                submitBtn.textContent = originalText;
                                submitBtn.style.backgroundColor = '';
                            }, 2500);
                        } else {
                            throw new Error("Transmission error");
                        }
                    })
                    .catch(error => {
                        // Step 3: Error
                        submitBtn.textContent = 'Fail to Send';
                        submitBtn.style.backgroundColor = '#ef4444'; // red error color

                        setTimeout(() => {
                            inputs.forEach(input => input.disabled = false);
                            submitBtn.disabled = false;
                            submitBtn.textContent = originalText;
                            submitBtn.style.backgroundColor = '';
                        }, 2500);
                    });
            }, 1000);
        });
    }

    // 3. NAVIGATION ACTIVE LINK ON SCROLL
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav ul li a');

    const handleScroll = () => {
        let currentSectionId = '';
        const scrollPosition = window.scrollY + 120; // Offset for header

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            if (scrollPosition >= top && scrollPosition < top + height) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.style.color = '';
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.style.color = 'var(--accent)';
            }
        });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial run

    // 4. SMOOTH SCROLL WITHOUT APPENDING HASH TO URL
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 5. FLOATING HUD BACKGROUND MUSIC TOGGLE
    const musicToggle = document.getElementById('music-toggle');
    const bgMusic = document.getElementById('bg-music');

    if (musicToggle && bgMusic) {
        // Set background music volume level to a comfortable value
        bgMusic.volume = 0.3;

        musicToggle.addEventListener('click', () => {
            if (bgMusic.paused) {
                bgMusic.play();
                musicToggle.innerHTML = '<i class="fa-solid fa-volume-high"></i>';
                musicToggle.style.boxShadow = '0 0 15px var(--accent)';
            } else {
                bgMusic.pause();
                musicToggle.innerHTML = '<i class="fa-solid fa-volume-xmark"></i>';
                musicToggle.style.boxShadow = '';
            }
        });
    }
});
