/* Overscore feedback page (offerings/overscore-feedback.html)
   - Prefills the feedback email field from ?email= (MailerLite fills {$email} in the link)
   - Sends both forms (feedback + join the list) to Formspree without leaving the page */
(function () {
  var feedback = document.querySelector('.ofb__form');
  var email = new URLSearchParams(window.location.search).get('email');
  if (feedback && email && email.indexOf('@') > 0) {
    var emailInput = feedback.querySelector('input[name="email"]');
    if (emailInput) emailInput.value = email;
  }

  function wire(form, thanksText) {
    if (!form) return;
    var status = form.querySelector('.ofb__status');
    var button = form.querySelector('button[type="submit"]');

    form.addEventListener('submit', function (event) {
      event.preventDefault();
      button.disabled = true;
      status.textContent = 'Sending…';

      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' }
      })
        .then(function (response) {
          if (!response.ok) throw new Error('Request failed');
          form.hidden = true;
          var thanks = document.createElement('p');
          thanks.className = 'ofb__thanks';
          thanks.textContent = thanksText;
          form.parentNode.insertBefore(thanks, form.nextSibling);
        })
        .catch(function () {
          status.textContent = 'Sorry, that didn’t send. Please try again in a moment.';
          button.disabled = false;
        });
    });
  }

  wire(feedback, 'Thank you! Your words mean a lot. See you in February.');
  wire(document.querySelector('.ofb__join'), 'You’re on the list. Thank you!');
}());
