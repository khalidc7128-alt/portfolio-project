const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');
const contactForm = document.getElementById('contactForm');
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('#navLinks a');

// 1. मोबाइल मेन्यू बटन पर क्लिक करने से मेन्यू खोलना और बंद करना
if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });

  // किसी भी लिंक पर क्लिक करने पर मोबाइल मेन्यू अपने आप बंद हो जाएगा
  navItems.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
}

// 2. पेज स्क्रॉल करने पर मौजूदा सेक्शन के लिंक को Navbar में हाईलाइट करना
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });

  navItems.forEach(a => {
    a.classList.remove('active-link');
    if (a.getAttribute('href') === `#${current}`) {
      a.classList.add('active-link');
    }
  });
});

// 3. Contact Me फॉर्म सबमिट होने पर वैलिडेशन और कन्फर्मेशन मैसेज दिखाना
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();

    if (name && email && message) {
      alert(`Thank you, ${name}! Your message has been sent to Mohammad Khalid.`);
      contactForm.reset();
    } else {
      alert('Please fill out all fields before sending.');
    }
  });
}

