document.addEventListener('DOMContentLoaded', () => {

    // 1. Smooth Scroll for Internal Links (e.g., if you add a "Back to Top" link)
    // This provides a smoother user experience when navigating within the page.
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 2. Client-Side Form Validation for Student Login Page
    // This provides instant feedback to the user, reducing unnecessary server requests.
    const loginForm = document.querySelector('.login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', (event) => {
            const usernameInput = loginForm.querySelector('#username');
            const passwordInput = loginForm.querySelector('#password');

            if (usernameInput.value.trim() === '' || passwordInput.value.trim() === '') {
                event.preventDefault(); // Stop form submission
                alert('Both Student ID/Email and Password are required.');
                // For a better UX, you could also add inline error messages.
            }
        });
    }
    
    // 3. Lazy Loading Images for the Home Page
    // This improves initial page load speed by only loading images as they enter the viewport.
    const lazyImages = document.querySelectorAll('img.lazy-load');

    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy-load');
                    observer.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => observer.observe(img));
    } else {
        // Fallback for browsers that do not support IntersectionObserver
        // Not necessary for modern browsers but good practice.
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
            img.classList.remove('lazy-load');
        });
    }

});