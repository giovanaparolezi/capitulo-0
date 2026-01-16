const toggler = document.querySelector(".btn");
toggler.addEventListener("click",function(){
    document.querySelector("#sidebar").classList.toggle("collapsed");
});



 document.addEventListener('DOMContentLoaded', function() {
    // Efeito de digitação para o depoimento
    const testimonial = document.querySelector('.testimonial-content p');
    const originalText = testimonial.textContent;
    testimonial.textContent = '';
    
    let i = 0;
    const typingSpeed = 20; // ms por caractere
    
    function typeWriter() {
      if (i < originalText.length) {
        testimonial.textContent += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, typingSpeed);
      }
    }
    
    // Inicia a animação quando o elemento estiver visível
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        typeWriter();
        observer.unobserve(testimonial);
      }
    });
    
    observer.observe(testimonial);

    // Efeito de confete no botão
    const ctaButton = document.getElementById('cta-button');
    
    ctaButton.addEventListener('click', function() {
      createConfetti();
    });
    
    function createConfetti() {
      // Cria 50 partículas de confete
      for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.backgroundColor = `hsl(${Math.random() * 360}, 100%, 50%)`;
        confetti.style.borderRadius = '50%';
        confetti.style.left = `${Math.random() * 100}vw`;
        confetti.style.top = '-10px';
        confetti.style.zIndex = '1000';
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;
        confetti.style.boxShadow = '0 0 5px rgba(0,0,0,0.3)';
        
        document.body.appendChild(confetti);
        
        // Animação do confete caindo
        const animation = confetti.animate([
          { top: '-10px', opacity: 1 },
          { top: `${Math.random() * 100 + 50}vh`, opacity: 0 }
        ], {
          duration: Math.random() * 2000 + 1000,
          easing: 'cubic-bezier(0.1, 0.8, 0.9, 1)'
        });
        
        // Remove o elemento após a animação
        animation.onfinish = () => confetti.remove();
      }
    }
  });
