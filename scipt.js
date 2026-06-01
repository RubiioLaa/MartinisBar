document.addEventListener('DOMContentLoaded', () => {

    const form = document.getElementById('contactForm');
    
    if(form) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const messageInput = document.getElementById('message');
        
        const nameError = document.getElementById('nameError');
        const emailError = document.getElementById('emailError');
        const messageError = document.getElementById('messageError');
        const formSuccess = document.getElementById('formSuccess');

        form.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;

            
            [nameError, emailError, messageError, formSuccess].forEach(el => el.style.display = 'none');

            
            if (nameInput.value.trim().length < 3) {
                nameError.style.display = 'block';
                isValid = false;
            }

            
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(emailInput.value.trim())) {
                emailError.style.display = 'block';
                isValid = false;
            }

            
            if (messageInput.value.trim().length < 10) {
                messageError.style.display = 'block';
                isValid = false;
            }

            
            if (isValid) {
                formSuccess.style.display = 'block';
                form.reset();
            }
        });
    }

 
    const mobileMenu = document.getElementById('mobile-menu');
    const navList = document.getElementById('nav-list');
    const navLinks = document.querySelectorAll('.navbar ul li a:not(.dropbtn)'); 
    const dropdown = document.querySelector('.dropdown');
    const dropbtn = document.querySelector('.dropbtn');

   
    if(mobileMenu && navList) {
        mobileMenu.addEventListener('click', () => {
            navList.classList.toggle('active');
            const icon = mobileMenu.querySelector('i');
            icon.classList.toggle('fa-bars');
            icon.classList.toggle('fa-times');
        });

        
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navList.classList.remove('active');
                if(dropdown) dropdown.classList.remove('active'); 
                const icon = mobileMenu.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            });
        });
    }


    if (dropbtn && dropdown) {
        dropbtn.addEventListener('click', function(e) {
            if (window.innerWidth <= 768) {
                e.preventDefault();
                dropdown.classList.toggle('active');
            }
        });
    }
});