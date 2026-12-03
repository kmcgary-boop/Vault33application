
// VAULT-TEC RESIDENT APPLICATION
// Accessible JavaScript Form Validation

const form = document.querySelector('#vault-form');
const fields = [...form.querySelectorAll('[required]')];
const statusMessage = document.querySelector('#form-status');

// Display an error message in the DOM

function showError(field, message) {
  document.querySelector(`#${field.id}-error`).textContent = message;
  field.setAttribute('aria-invalid', 'true');
}

// Clear an error message

function clearError(field) {
  document.querySelector(`#${field.id}-error`).textContent = '';
  field.removeAttribute('aria-invalid');
}

// Automatically clear errors when the user
// begins correcting a field

fields.forEach(field => {

  function handleCorrection() {
    clearError(field);
    statusMessage.textContent = '';
    statusMessage.classList.remove('failure');
  }

  field.addEventListener('input', handleCorrection);
  field.addEventListener('change', handleCorrection);

});

// Validate the form when submitted

form.addEventListener('submit', event => {

  // Prevent the page from reloading
  event.preventDefault();

  let firstInvalid = null;

  fields.forEach(field => {

    clearError(field);

    const value = field.value.trim();
    let message = '';

    // Check for empty required fields

    if (value === '') {
      message = 'This field is required.';
    }

    // Check email formatting

    else if (
      field.type === 'email' &&
      (
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ||
        field.validity.typeMismatch
      )
    ) {
      message = 'Enter a valid email, such as lucy@example.com.';
    }

    // Display validation errors

    if (message) {
      showError(field, message);

      if (!firstInvalid) {
        firstInvalid = field;
      }
    }

  });

  // Unsuccessful application

  if (firstInvalid) {

    statusMessage.textContent =
      'APPLICATION DENIED: Correct the indicated fields.';

    statusMessage.classList.add('failure');

    firstInvalid.focus();

  }

  // Successful application

  else {

    const applicantName =
      document.querySelector('#full-name').value.trim();

    const vaultNumber =
      document.querySelector('#vault').value;

    statusMessage.classList.remove('failure');

    statusMessage.textContent =
      `APPLICATION ACCEPTED! Congratulations, ${applicantName}. Welcome to Vault ${vaultNumber}! Okie dokie! (Demo only.)`;

    form.reset();

  }

});

// BONUS REQUIREMENT
// Live Wasteland Weather API

const weatherResult =
  document.querySelector('#weather-result');

const refreshButton =
  document.querySelector('#refresh-weather');

const apiURL =
  'https://api.open-meteo.com/v1/forecast?latitude=34.0522&longitude=-118.2437&current=temperature_2m&temperature_unit=fahrenheit';

function loadWeather() {

  weatherResult.textContent =
    'Connecting to the Los Angeles weather station...';

  refreshButton.disabled = true;

  fetch(apiURL)

    .then(response => {

      if (!response.ok) {
        throw new Error('Weather request failed.');
      }

      return response.json();

    })

    .then(data => {

      if (!Number.isFinite(data.current?.temperature_2m)) {
        throw new Error('Temperature unavailable.');
      }

      const temperature = data.current.temperature_2m;

      weatherResult.textContent =
        `LOS ANGELES SURFACE REPORT: ${temperature}°F. Stay safe, Vault Dwellers!`;

    })

    .catch(error => {

      weatherResult.textContent =
        'TRANSMISSION LOST: Surface weather data unavailable. Please try again.';

      console.error(error);

    })

    .finally(() => {

      refreshButton.disabled = false;

    });

}

// Refresh the weather when the button is clicked

refreshButton.addEventListener('click', loadWeather);

// Automatically load the weather when the page opens

loadWeather();