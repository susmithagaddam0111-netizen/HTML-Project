// Core Application Interactions Coordinator
document.addEventListener('DOMContentLoaded', () => {
  
  // --- Performance Helper: Debouncer ---
  const debounce = (func, wait) => {
    let timeout;
    return (...args) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func.apply(this, args), wait);
    };
  };

  // --- 1. Hero Text Typing Animation ---
  const typingTarget = document.getElementById('typing-text');
  if (typingTarget) {
    const phrases = ['Manage Work Space', 'Collaborate Seamlessly', 'Track Development', 'Automate Daily Work'];
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let delay = 150;

    const typeEffect = () => {
      const currentPhrase = phrases[phraseIndex];
      
      if (isDeleting) {
        // Remove characters
        typingTarget.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
        delay = 60; // Faster deleting speed
      } else {
        // Add characters
        typingTarget.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
        delay = 120; // Natural typing typing speed
      }

      // Handle full phrase typed
      if (!isDeleting && charIndex === currentPhrase.length) {
        delay = 2000; // Pause at end of phrase
        isDeleting = true;
      } 
      // Handle full phrase deleted
      else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        delay = 500; // Pause before typing next phrase
      }

      setTimeout(typeEffect, delay);
    };
    
    // Start after 1 second
    setTimeout(typeEffect, 1000);
  }

  // --- 2. Feature Card Mouse Glow Background ---
  const featureCards = document.querySelectorAll('.feature-card');
  featureCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // --- 3. Scroll-triggered Entrance Animations ---
  const scrollElements = document.querySelectorAll('.animate-on-scroll');
  const animationObserverOptions = {
    root: null,
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const animationObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, animationObserverOptions);

  scrollElements.forEach(el => animationObserver.observe(el));

  // --- 4. Statistics Scroll Count-up Animation ---
  const counterElements = document.querySelectorAll('.counter-number');
  
  const animateCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const isFloat = el.getAttribute('data-float') === 'true';
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 2000; // 2 seconds
    let startTime = null;

    const countStep = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing out quadratic function
      const easeProgress = progress * (2 - progress);
      const currentVal = easeProgress * target;

      if (isFloat) {
        el.textContent = currentVal.toFixed(1) + suffix;
      } else {
        el.textContent = Math.floor(currentVal).toLocaleString() + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(countStep);
      } else {
        // Insure precise final target number on completion
        if (isFloat) {
          el.textContent = target.toFixed(1) + suffix;
        } else {
          el.textContent = target.toLocaleString() + suffix;
        }
      }
    };

    requestAnimationFrame(countStep);
  };

  const counterObserverOptions = {
    root: null,
    threshold: 0.5
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, counterObserverOptions);

  counterElements.forEach(el => counterObserver.observe(el));

  // --- 5. FAQ Accordion Collapsible Panels ---
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const trigger = item.querySelector('.faq-trigger');
    const content = item.querySelector('.faq-content');

    trigger.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all other open FAQ blocks (accordion style)
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          otherItem.querySelector('.faq-content').style.maxHeight = null;
        }
      });

      // Toggle current item
      if (isActive) {
        item.classList.remove('active');
        trigger.setAttribute('aria-expanded', 'false');
        content.style.maxHeight = null;
      } else {
        item.classList.add('active');
        trigger.setAttribute('aria-expanded', 'true');
        content.style.maxHeight = content.scrollHeight + 'px'; // Expand smoothly
      }
    });
  });

  // --- 6. Testimonials Carousel / Touch Swipe ---
  const track = document.querySelector('.testimonials-track');
  const slides = Array.from(document.querySelectorAll('.testimonial-slide'));
  const prevBtn = document.querySelector('.slider-control-btn.prev');
  const nextBtn = document.querySelector('.slider-control-btn.next');
  const dotsContainer = document.querySelector('.slider-dots');

  if (track && slides.length > 0) {
    let currentIndex = 0;
    let autoSlideInterval;
    
    // Create dot navigation nodes
    slides.forEach((_, index) => {
      const dot = document.createElement('button');
      dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
      dot.setAttribute('aria-label', `Go to testimonial slide ${index + 1}`);
      dot.addEventListener('click', () => {
        goToSlide(index);
        resetAutoSlide();
      });
      dotsContainer.appendChild(dot);
    });

    const dots = Array.from(document.querySelectorAll('.slider-dot'));

    const updateSliderUI = () => {
      track.style.transform = `translateX(-${currentIndex * 100}%)`;
      dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentIndex);
      });
    };

    const goToSlide = (index) => {
      currentIndex = (index + slides.length) % slides.length;
      updateSliderUI();
    };

    const nextSlide = () => goToSlide(currentIndex + 1);
    const prevSlide = () => goToSlide(currentIndex - 1);

    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });

    // Touch Swipe Gesture support
    let startX = 0;
    let endX = 0;

    track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchmove', (e) => {
      endX = e.touches[0].clientX;
    }, { passive: true });

    track.addEventListener('touchend', () => {
      const diffX = startX - endX;
      if (Math.abs(diffX) > 50) { // Threshold 50px
        if (diffX > 0) {
          nextSlide(); // Swipe left -> next
        } else {
          prevSlide(); // Swipe right -> prev
        }
        resetAutoSlide();
      }
    });

    // Auto Play Slide Interval
    const startAutoSlide = () => {
      autoSlideInterval = setInterval(nextSlide, 5000); // 5 seconds
    };

    const resetAutoSlide = () => {
      clearInterval(autoSlideInterval);
      startAutoSlide();
    };

    startAutoSlide();
  }

  // --- 7. Back to Top Smooth Scroll Button ---
  const backToTopBtn = document.getElementById('back-to-top');
  
  if (backToTopBtn) {
    const handleScrollBtnVisibility = () => {
      if (window.scrollY > 400) {
        backToTopBtn.classList.add('visible');
        backToTopBtn.setAttribute('aria-hidden', 'false');
      } else {
        backToTopBtn.classList.remove('visible');
        backToTopBtn.setAttribute('aria-hidden', 'true');
      }
    };

    window.addEventListener('scroll', debounce(handleScrollBtnVisibility, 50), { passive: true });
    
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  // --- 8. Pricing Monthly/Yearly Interval Switch ---
  const billingToggle = document.getElementById('billing-toggle');
  const priceValues = document.querySelectorAll('.price-val');
  const periodLabel = document.querySelectorAll('.pricing-period');

  if (billingToggle) {
    billingToggle.addEventListener('change', () => {
      const isYearly = billingToggle.checked;
      
      // Update label highlight
      document.querySelector('.toggle-label.monthly').classList.toggle('active', !isYearly);
      document.querySelector('.toggle-label.yearly').classList.toggle('active', isYearly);

      priceValues.forEach(price => {
        const monthlyPrice = parseInt(price.getAttribute('data-monthly'));
        const yearlyPrice = parseInt(price.getAttribute('data-yearly'));
        
        // Counter style update animation
        const targetVal = isYearly ? yearlyPrice : monthlyPrice;
        price.textContent = `$${targetVal}`;
      });

      periodLabel.forEach(label => {
        label.textContent = isYearly ? '/yr' : '/mo';
      });
    });
  }
});
