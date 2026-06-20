// Form Validation & Notifications
document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contact-form');
  const newsletterForm = document.getElementById('newsletter-form');
  const modalOverlay = document.getElementById('success-modal');
  const modalCloseBtn = document.getElementById('modal-close-btn');

  // --- UI Toast Notification Helper ---
  const showToast = (message, type = 'success') => {
    // Check if toast-container exists
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
      toastContainer = document.createElement('div');
      toastContainer.className = 'toast-container';
      document.body.appendChild(toastContainer);
    }

    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    // Choose appropriate SVG icon
    const iconSvg = type === 'success' 
      ? `<svg class="toast-icon color-success" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clip-rule="evenodd"/></svg>`
      : `<svg class="toast-icon color-error" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clip-rule="evenodd"/></svg>`;

    toast.innerHTML = `
      ${iconSvg}
      <span class="toast-message">${message}</span>
    `;

    toastContainer.appendChild(toast);
    
    // Slide in
    setTimeout(() => toast.classList.add('show'), 50);

    // Auto-remove toast after 4 seconds
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }, 4000);
  };

  // Make showToast accessible globally (e.g. for API errors)
  window.appToast = showToast;

  // --- Regex Validation Rules ---
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const phoneRegex = /^\+?[0-9\s-]{10,15}$/; // Allows Optional +, spaces, hyphens, and 10 to 15 digits

  // --- Inline Field Validation Helpers ---
  const showError = (input, message) => {
    const group = input.closest('.form-group');
    const errorDisplay = group.querySelector('.error-message');
    input.classList.add('error');
    if (errorDisplay) {
      errorDisplay.textContent = message;
    }
  };

  const clearError = (input) => {
    const group = input.closest('.form-group');
    const errorDisplay = group.querySelector('.error-message');
    input.classList.remove('error');
    if (errorDisplay) {
      errorDisplay.textContent = '';
    }
  };

  // --- Validation Logic per Field ---
  const validateField = (input) => {
    const value = input.value.trim();
    
    // If it's a checkbox
    if (input.type === 'checkbox') {
      if (!input.checked) {
        showError(input, 'You must accept the terms.');
        return false;
      }
      clearError(input);
      return true;
    }

    const id = input.id;

    if (!value) {
      showError(input, 'This field is required.');
      return false;
    }

    if (id === 'contact-name') {
      if (value.length < 2) {
        showError(input, 'Name must be at least 2 characters.');
        return false;
      }
      if (value.length > 50) {
        showError(input, 'Name cannot exceed 50 characters.');
        return false;
      }
    } else if (id === 'contact-email' || id === 'newsletter-email') {
      if (!emailRegex.test(value)) {
        showError(input, 'Please enter a valid email address.');
        return false;
      }
    } else if (id === 'contact-phone') {
      if (!phoneRegex.test(value)) {
        showError(input, 'Enter a valid phone number (10-15 digits).');
        return false;
      }
    } else if (id === 'contact-company') {
      if (value.length < 2) {
        showError(input, 'Company must be at least 2 characters.');
        return false;
      }
    } else if (id === 'contact-subject') {
      if (value.length < 5) {
        showError(input, 'Subject must be at least 5 characters.');
        return false;
      }
    } else if (id === 'contact-message') {
      if (value.length < 10) {
        showError(input, 'Message must be at least 10 characters.');
        return false;
      }
    }

    clearError(input);
    return true;
  };

  // --- Bind Event Listeners for Real-time Validations ---
  if (contactForm) {
    const inputsToValidate = contactForm.querySelectorAll('.form-control, input[type="checkbox"]');
    
    inputsToValidate.forEach(input => {
      // Validate on input typing & leaving focus
      input.addEventListener('input', () => validateField(input));
      input.addEventListener('blur', () => validateField(input));
    });

    // --- Contact Form Submission Handler ---
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      let isFormValid = true;
      inputsToValidate.forEach(input => {
        if (!validateField(input)) {
          isFormValid = false;
        }
      });

      if (!isFormValid) {
        showToast('Please correct the validation errors in the form.', 'error');
        return;
      }

      // Submit visual states
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      
      submitBtn.disabled = true;
      submitBtn.innerHTML = `
        <svg class="spinner" style="width:20px;height:20px;margin-right:8px;border-width:2px;display:inline-block;vertical-align:middle;" viewBox="0 0 50 50"></svg> 
        Submitting...
      `;

      try {
        // Simulate API post (1.5 seconds latency)
        await new Promise(resolve => setTimeout(resolve, 1500));
        
        // Show Success modal
        if (modalOverlay) {
          modalOverlay.classList.add('open');
          document.body.style.overflow = 'hidden'; // Lock background scrolling
        }

        contactForm.reset();
        showToast('Message submitted successfully!');

      } catch (error) {
        showToast('Submission failed. Please check network and try again.', 'error');
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;
      }
    });
  }

  // --- Modal Close Handler ---
  if (modalCloseBtn && modalOverlay) {
    const closeModal = () => {
      modalOverlay.classList.remove('open');
      document.body.style.overflow = ''; // Unlock background
    };
    
    modalCloseBtn.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
      if (e.target === modalOverlay) closeModal();
    });
  }

  // --- Newsletter Form Submission Handler ---
  if (newsletterForm) {
    const newsletterEmail = document.getElementById('newsletter-email');
    
    newsletterEmail.addEventListener('input', () => validateField(newsletterEmail));
    newsletterEmail.addEventListener('blur', () => validateField(newsletterEmail));

    newsletterForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      
      if (!validateField(newsletterEmail)) {
        showToast('Please enter a valid email address.', 'error');
        return;
      }

      const subscribeBtn = newsletterForm.querySelector('button[type="submit"]');
      const originalBtnText = subscribeBtn.innerHTML;

      subscribeBtn.disabled = true;
      subscribeBtn.innerHTML = `
        <svg class="spinner" style="width:16px;height:16px;margin-right:6px;border-width:2px;display:inline-block;vertical-align:middle;" viewBox="0 0 50 50"></svg>
        ...
      `;

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        showToast('Successfully subscribed to Newsletter!');
        newsletterForm.reset();
      } catch (err) {
        showToast('Subscription failed.', 'error');
      } finally {
        subscribeBtn.disabled = false;
        subscribeBtn.innerHTML = originalBtnText;
      }
    });
  }
});
