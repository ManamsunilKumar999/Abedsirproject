// Mobile Navigation Menu Toggle
document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.getElementById('nav-links-menu');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            
            // Accessible attributes state
            const expanded = navLinks.classList.contains('active');
            menuToggle.setAttribute('aria-expanded', expanded);
        });
    }

    // Dynamic Mock Form Handler for Contact Page
    const contactForm = document.getElementById('academyContactForm');
    const alertBanner = document.getElementById('formSuccessAlert');

    if (contactForm && alertBanner) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Stop standard reloading
            
            // Collect Form Inputs values
            const name = document.getElementById('studentName').value;
            const email = document.getElementById('studentEmail').value;
            
            
            // Format dynamic message inside the custom mock banner
            alertBanner.innerHTML = `<strong>Thank you, ${name}!</strong> Your inquiry regarding university preparation has been simulated successfully. We will mock reply to <em>${email}</em> shortly.`;
            alertBanner.style.display = 'block';
            
            // Clear fields standard reset
            contactForm.reset();
            
            // Smooth view scroll back to alert message
            alertBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }
    
    // Dynamic Course Filtering functionality (Optional extension support)
    const filterButtons = document.querySelectorAll('.tab-btn');
    const courseCards = document.querySelectorAll('.course-card');
    
    if(filterButtons.length > 0 && courseCards.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                // Set active class switch
                filterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');
                
                const filterValue = button.getAttribute('data-filter');
                
                courseCards.forEach(card => {
                    if(filterValue === 'all') {
                        card.style.display = '';
                    } else if(card.getAttribute('data-category') === filterValue) {
                        card.style.display = '';
                    } else {
                        card.style.display = 'none';
                    }
                });
            });
        });
    }
});

// WhatsApp Contact Form Integration
const contactForm = document.getElementById("academyContactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const name =
            document.getElementById("studentName").value.trim();

        const email =
            document.getElementById("studentEmail").value.trim();

        const course =
            document.getElementById("courseSelect").value;

        const message =
            document.getElementById("studentMessage").value.trim();

        const whatsappNumber = "917981807166";

        const whatsappMessage =
`Hello ABED Sir,

📚 NEW STUDENT ENQUIRY

👤 Name: ${name}

📧 Email: ${email}

🎓 Course: ${course}

📝 Message:
${message}

Regards,
${name}`;

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

        window.open(whatsappURL, "_blank");

        contactForm.reset();
    });
}

