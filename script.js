


const typingText = document.getElementById('typing-text');

function initializeTypingAnimation() {
    const texts = [
        'UI/UX design menarik!',
        'Responsif',
        'Harga Kompetitif💵',
        'Semua Boleh😁'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeText() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingText.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentText.length) {
            isDeleting = true;
            typeSpeed = 2000; 
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500; 
        }

        setTimeout(typeText, typeSpeed);
    }

    typeText();
}

initializeTypingAnimation();

const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu ul');

  hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
  });
