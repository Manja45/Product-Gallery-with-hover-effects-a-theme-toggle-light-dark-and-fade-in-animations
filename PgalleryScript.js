document.addEventListener('DOMContentLoaded', function() {
            // Theme toggle functionality
            const toggle = document.querySelector('.toggle-checkbox');
            const storedTheme = localStorage.getItem('theme') || 
                (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
            
            if (storedTheme === "dark") {
                document.body.classList.add('dark-mode');
                toggle.checked = true;
            }

            toggle.addEventListener('change', function() {
                if (this.checked) {
                    document.body.classList.add('dark-mode');
                    localStorage.setItem('theme', 'dark');
                } else {
                    document.body.classList.remove('dark-mode');
                    localStorage.setItem('theme', 'light');
                }
            });

            // Intersection Observer for animations
            const cards = document.querySelectorAll('.card');
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.style.animation = `cardFadeIn 0.8s forwards`;
                    }
                });
            }, { threshold: 0.1 });

            cards.forEach(card => {
                observer.observe(card);
            });
        });