/* Stage 3: form features and client-side validation */

(() => {
  const scriptUrl = document.currentScript?.src || new URL('form-audit.js', document.baseURI).href;
  const style = document.createElement('link');
  style.rel = 'stylesheet';
  style.href = new URL('form-audit.css', scriptUrl).href;
  style.dataset.relaxumAudit = 'forms';
  document.head.append(style);

  const forms = document.querySelectorAll('.registration-form, .application-form');

  forms.forEach((form) => {
    form.setAttribute('novalidate', '');

    const fields = Array.from(form.querySelectorAll('input:not([type="hidden"]):not([type="submit"]), select, textarea'));

    const getLabel = (field) => {
      const explicit = field.id ? form.querySelector(`label[for="${CSS.escape(field.id)}"]`) : null;
      return explicit?.textContent.replace('*', '').trim() || field.name || 'This field';
    };

    const validateField = (field) => {
      if (field.disabled) return true;
      let message = '';

      if (field.validity.valueMissing) {
        message = `${getLabel(field)} is required.`;
      } else if (field.validity.typeMismatch && field.type === 'email') {
        message = 'Enter a valid email address.';
      } else if (field.validity.tooShort) {
        message = `Use at least ${field.minLength} characters.`;
      }

      field.setAttribute('aria-invalid', message ? 'true' : 'false');
      field.setCustomValidity(message);
      return !message;
    };

    fields.forEach((field) => {
      field.addEventListener('blur', () => validateField(field));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
      field.addEventListener('change', () => {
        if (field.getAttribute('aria-invalid') === 'true') validateField(field);
      });
    });

    form.addEventListener('submit', (event) => {
      fields.forEach(validateField);
      const invalid = fields.filter((field) => field.getAttribute('aria-invalid') === 'true');

      let summary = form.querySelector('.form-validation-summary');
      if (summary) summary.remove();

      if (invalid.length) {
        event.preventDefault();
        summary = document.createElement('p');
        summary.className = 'form-validation-summary';
        summary.setAttribute('role', 'alert');
        summary.textContent = `Please correct ${invalid.length} ${invalid.length === 1 ? 'field' : 'fields'} before submitting.`;
        form.prepend(summary);
        invalid[0].focus();
        return;
      }

      const submitButton = form.querySelector('button[type="submit"]');
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Sending…';
      }
    });
  });
})();
