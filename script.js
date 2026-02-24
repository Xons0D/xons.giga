document.querySelectorAll('a[href="#download-section"], a[href="#about-section"], a[href="#discord-section"], a[href="#features-section"]').forEach(function(link) {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector(e.currentTarget.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const typingElements = document.querySelectorAll('.about-title');
    const delayBetweenCharacters = 50; 
    const delayBeforeStart = 5000; 
    const delayBetweenLoops = 10000; 

    typingElements.forEach((element) => {
      const text = element.textContent;
      const fixedText = text[0];
      const animText = text.substring(1);
      element.textContent = fixedText; 
      let isDeleting = false;

      const typeText = () => {
        let charIndex = 0;

        const type = () => {
          if (isDeleting) {
            if (charIndex > 0) {
              element.textContent = fixedText + animText.substring(0, charIndex - 1);
              charIndex--;
              setTimeout(type, delayBetweenCharacters);
            } else {
              isDeleting = false;
              setTimeout(type, delayBeforeStart);
            }
          } else {
            if (charIndex < animText.length) {
              element.textContent = fixedText + animText.substring(0, charIndex + 1);
              charIndex++;
              setTimeout(type, delayBetweenCharacters);
            } else {
              isDeleting = true;
              setTimeout(type, delayBetweenLoops);
            }
          }
        };

        type();
      };

      typeText();
    });
  });

  document.addEventListener("DOMContentLoaded", function() {
    let images = [
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/4feb7b167893961.6430ba1bf36c5.png',
        'https://mir-s3-cdn-cf.behance.net/project_modules/max_1200/9c5932167893961.643457443c328.png'
    ];
    let currentIndex = 0;
    setInterval(() => {
        currentIndex = (currentIndex + 1) % images.length;
        document.querySelector('.hero-section').style.backgroundImage = `url('${images[currentIndex]}')`;
    }, 10000);
});