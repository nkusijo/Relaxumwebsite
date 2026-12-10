const scriptUrl = document.currentScript?.src || new URL('app.js', document.baseURI).href;
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

// Keep every Academy learning-area card explicit about its preview status.
document.querySelectorAll('.topic-status').forEach((status) => {
  status.textContent = 'Preview · Not open yet';
});

const registrationForm = document.querySelector('.registration-form');
if (registrationForm) {
  const notice = registrationForm.querySelector('.registration-notice');
  const submitButton = registrationForm.querySelector('.registration-submit');
  const registrationIntro = document.querySelector('.registration-heading > p:last-child');
  const registrationCaption = document.getElementById('registration-caption');
  const configUrl = new URL('academy-form-config.json', scriptUrl);

  const setNotice = (message) => {
    if (notice) {
      notice.textContent = message;
      notice.setAttribute('aria-live', 'polite');
    }
  };

  const addHiddenField = (name, value) => {
    const field = document.createElement('input');
    field.type = 'hidden';
    field.name = name;
    field.value = value;
    registrationForm.append(field);
  };

  fetch(configUrl)
    .then((response) => {
      if (!response.ok) throw new Error('Form configuration could not be loaded.');
      return response.json();
    })
    .then((config) => {
      const endpoint = typeof config.academyFormEndpoint === 'string'
        ? config.academyFormEndpoint.trim()
        : '';

      if (!endpoint) {
        setNotice('Registration is not active yet. No information is being sent or stored.');
        return;
      }

      let endpointUrl;
      try {
        endpointUrl = new URL(endpoint);
      } catch {
        setNotice('Registration is unavailable: the configured form endpoint is invalid.');
        return;
      }

      const isLocalHttp = endpointUrl.protocol === 'http:' &&
        ['localhost', '127.0.0.1', '[::1]'].includes(endpointUrl.hostname);
      if (endpointUrl.protocol !== 'https:' && !isLocalHttp) {
        setNotice('Registration is unavailable: the form endpoint must use HTTPS.');
        return;
      }

      registrationForm.action = endpointUrl.href;
      registrationForm.method = 'post';
      registrationForm.enctype = 'application/x-www-form-urlencoded';
      addHiddenField('_subject', 'Relaxum Academy — Student registration');
      addHiddenField('_next', new URL('academy-success.html', scriptUrl).href);

      // Formspree's _gotcha honeypot helps filter automated submissions.
      const honeypot = document.createElement('input');
      honeypot.type = 'text';
      honeypot.name = '_gotcha';
      honeypot.tabIndex = -1;
      honeypot.autocomplete = 'off';
      honeypot.setAttribute('aria-hidden', 'true');
      honeypot.style.cssText = 'position:absolute;left:-10000px;width:1px;height:1px;overflow:hidden';
      registrationForm.append(honeypot);

      registrationForm.querySelectorAll('input, select, textarea').forEach((field) => {
        field.disabled = false;
      });
      const nameField = registrationForm.querySelector('[name="name"]');
      const emailField = registrationForm.querySelector('[name="email"]');
      const topicField = registrationForm.querySelector('[name="topic"]');
      if (nameField) nameField.required = true;
      if (emailField) emailField.required = true;
      if (topicField) topicField.required = true;
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.type = 'submit';
        submitButton.textContent = 'Send registration interest';
      }
      if (registrationIntro) {
        registrationIntro.textContent = 'This preview form is connected to the Academy interest service. Share your interests to let us know what you would like to learn.';
      }
      if (registrationCaption) {
        registrationCaption.textContent = 'Submitting sends the details you enter to Relaxum’s configured form service. You can review your information before sending.';
      }
      setNotice('The form service is configured. Your details will be sent securely when you submit.');
    })
    .catch(() => {
      setNotice('Registration is not active right now. The preview form is unavailable, and no information has been sent.');
    });
}
