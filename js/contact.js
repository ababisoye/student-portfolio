// =========================================================
// contact.js — contact form validation
// Demonstrates: event handling, form validation, DOM manipulation
// =========================================================

const contactForm = document.getElementById('contactForm');

if (contactForm) {
  const fields = {
    name:    document.getElementById('name'),
    email:   document.getElementById('email'),
    phone:   document.getElementById('phone'),
    message: document.getElementById('message')
  };
  const statusBox = document.getElementById('formStatus');

  // validate one field on the fly as the user types/leaves it
  Object.keys(fields).forEach(key => {
    fields[key].addEventListener('blur', () => validateField(key));
    fields[key].addEventListener('input', () => clearFieldError(key));
  });

  contactForm.addEventListener('submit', handleSubmit);

  function handleSubmit(e) {
    e.preventDefault();

    const results = Object.keys(fields).map(key => validateField(key));
    const allValid = results.every(Boolean);

    if (!allValid) {
      showStatus('Please fix the highlighted fields before sending.', 'error');
      return;
    }

    // No backend in this static build — simulate a successful send.
    showStatus(`Thanks, ${fields.name.value.trim()}! Your message has been received. I'll get back to you soon.`, 'success');
    contactForm.reset();
    Object.keys(fields).forEach(clearFieldError);
  }

  function validateField(key) {
    const value = fields[key].value.trim();
    let valid = true;

    if (value === '') {
      valid = false;
    } else if (key === 'email') {
      valid = isValidEmail(value);
    } else if (key === 'phone') {
      valid = isValidPhone(value);
    }

    setFieldState(key, valid);
    return valid;
  }

  function isValidEmail(value) {
    // simple, practical email pattern
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(value);
  }

  function isValidPhone(value) {
    // digits only (optionally with a leading +), at least 7 digits
    const digitsOnly = value.replace(/\s|-/g, '');
    return /^\+?\d{7,15}$/.test(digitsOnly);
  }

  function setFieldState(key, valid) {
    const wrapper = document.getElementById('field-' + key);
    wrapper.classList.toggle('invalid', !valid);
  }

  function clearFieldError(key) {
    const wrapper = document.getElementById('field-' + key);
    wrapper.classList.remove('invalid');
  }

  function showStatus(message, type) {
    statusBox.textContent = message;
    statusBox.className = 'form-status ' + type;
  }
}
