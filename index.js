document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('nav ul li a');
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.backgroundColor = '#222';
        } else {
            header.style.backgroundColor = '#333';
        }
    });

    const addToCartButtons = document.querySelectorAll('.product button');
    addToCartButtons.forEach(button => {
        button.addEventListener('click', () => {
            button.textContent = 'Added!';
            button.style.backgroundColor = '#28a745';
            button.style.color = '#fff';
            setTimeout(() => {
                button.textContent = 'Add to Cart';
                button.style.backgroundColor = '#333';
                button.style.color = '#fff';
            }, 2000);
        });
    });

    const loginButton = document.querySelector('.auth-buttons .login');
    const createLoginModal = () => {
        const modal = document.createElement('div');
        modal.classList.add('modal');
        modal.innerHTML = `
            <div class="modal-content">
                <h2>Login</h2>
                <form>
                    <input type="email" id="login-email" name="email" placeholder="Email" required>

                    <input type="password" id="login-password" name="password" placeholder="Password" required>

                    <a href="#" class="forgot-password">Forgot Password?</a>

                    <button type="submit" class="submit-button">Login</button>
                    <button type="button" class="close-modal">Close</button>
                    <p>Don't have an account? <a href="#" class="switch-to-signup">Sign Up</a></p>
                </form>
            </div>
        `;
        document.body.appendChild(modal);

        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.switch-to-signup').addEventListener('click', (event) => {
            event.preventDefault();
            modal.remove();
            createSignupModal();
        });

        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        modal.style.display = 'flex';
        modal.style.justifyContent = 'center';
        modal.style.alignItems = 'center';
        modal.style.zIndex = '1000';

        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.backgroundColor = '#fff';
        modalContent.style.padding = '2rem';
        modalContent.style.borderRadius = '8px';
        modalContent.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        modalContent.style.width = '90%';
        modalContent.style.maxWidth = '400px';
        modalContent.style.textAlign = 'center';

        const form = modalContent.querySelector('form');
        form.style.display = 'flex';
        form.style.flexDirection = 'column';
        form.style.gap = '1rem';

        const inputs = modalContent.querySelectorAll('input');
        inputs.forEach(input => {
            input.style.padding = '0.75rem';
            input.style.border = '1px solid #ddd';
            input.style.borderRadius = '4px';
        });

        const buttons = modalContent.querySelectorAll('button');
        buttons.forEach(button => {
            button.style.padding = '0.75rem';
            button.style.border = 'none';
            button.style.borderRadius = '4px';
            button.style.cursor = 'pointer';
        });

        modalContent.querySelector('.submit-button').style.backgroundColor = '#333';
        modalContent.querySelector('.submit-button').style.color = '#fff';

        modalContent.querySelector('.close-modal').style.backgroundColor = '#ff4d4d';
        modalContent.querySelector('.close-modal').style.color = '#fff';

        const forgotPasswordLink = modalContent.querySelector('.forgot-password');
        if (forgotPasswordLink) {
            forgotPasswordLink.style.marginTop = '1rem';
            forgotPasswordLink.style.color = '#007bff';
            forgotPasswordLink.style.textDecoration = 'none';
            forgotPasswordLink.addEventListener('click', (event) => {
                event.preventDefault();
                alert("Redirect to password recovery page...");
            });
        }
    };

    const signupButton = document.querySelector('.auth-buttons .signup');
    const createSignupModal = () => {
        const modal = document.createElement('div');
        modal.classList.add('modal');
        modal.innerHTML = `
            <div class="modal-content">
                <h2>Sign Up</h2>
                <form>
                    <input type="text" id="first-name" name="first-name" placeholder="First Name" required>

                    <input type="text" id="last-name" name="last-name" placeholder="Last Name" required>

                    <input type="email" id="email" name="email" placeholder="Email" required>

                    <input type="tel" id="phone" name="phone" placeholder="Phone Number" required>

                    <input type="date" id="dob" name="dob" placeholder="Date of Birth" required>

                    <input type="password" id="password" name="password" placeholder="Password" required>

                    <input type="password" id="confirm-password" name="confirm-password" placeholder="Confirm Password" required>

                    <button type="submit" class="submit-button">Sign Up</button>
                    <button type="button" class="close-modal">Close</button>
                    <p>Already have an account? <a href="#" class="switch-to-login">Login</a></p>
                </form>
            </div>
        `;
        document.body.appendChild(modal);

        modal.querySelector('.close-modal').addEventListener('click', () => {
            modal.remove();
        });

        modal.querySelector('.switch-to-login').addEventListener('click', (event) => {
            event.preventDefault();
            modal.remove();
            createLoginModal();
        });

        modal.style.position = 'fixed';
        modal.style.top = '0';
        modal.style.left = '0';
        modal.style.width = '100%';
        modal.style.height = '100%';
        modal.style.backgroundColor = 'rgba(0, 0, 0, 0.8)';
        modal.style.display = 'flex';
        modal.style.justifyContent = 'center';
        modal.style.alignItems = 'center';
        modal.style.zIndex = '1000';

        const modalContent = modal.querySelector('.modal-content');
        modalContent.style.backgroundColor = '#fff';
        modalContent.style.padding = '2rem';
        modalContent.style.borderRadius = '8px';
        modalContent.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        modalContent.style.width = '90%';
        modalContent.style.maxWidth = '500px';
        modalContent.style.textAlign = 'center';
        modalContent.style.maxHeight = '80vh';
        const form = modalContent.querySelector('form');
        form.style.display = 'flex';
        form.style.flexDirection = 'column';
        form.style.gap = '1rem';

        const inputs = modalContent.querySelectorAll('input');
        inputs.forEach(input => {
            input.style.padding = '0.75rem';
            input.style.border = '1px solid #ddd';
            input.style.borderRadius = '4px';
        });

        const buttons = modalContent.querySelectorAll('button');
        buttons.forEach(button => {
            button.style.padding = '0.75rem';
            button.style.border = 'none';
            button.style.borderRadius = '4px';
            button.style.cursor = 'pointer';
        });

        modalContent.querySelector('.submit-button').style.backgroundColor = '#333';
        modalContent.querySelector('.submit-button').style.color = '#fff';

        modalContent.querySelector('.close-modal').style.backgroundColor = '#ff4d4d';
        modalContent.querySelector('.close-modal').style.color = '#fff';
    };

    loginButton.addEventListener('click', createLoginModal);
    signupButton.addEventListener('click', createSignupModal);

    const sections = document.querySelectorAll('section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const link = document.querySelector(`nav ul li a[href="#${entry.target.id}"]`);
            if (entry.isIntersecting) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    }, {
        threshold: 0.7
    });

    sections.forEach(section => observer.observe(section));
});

