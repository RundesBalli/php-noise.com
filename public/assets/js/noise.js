'use strict';

const $ = (id) => document.getElementById(id);
const form = $('form');

/**
 * Request the image and show it. The browser only fires this event if all fields are valid.
 */
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  $('error').textContent = '';
  $('status').textContent = '';
  $('submit').disabled = true;

  try {
    const parameters = new URLSearchParams(new FormData(form));
    const response = await fetch(form.action + '?' + parameters);
    if(!response.ok) {
      throw new Error('HTTP ' + response.status);
    }
    const image = await response.json();
    document.body.style.backgroundImage = `url("${image.base64}")`;
    $('image').src = image.base64;
    $('download').href = image.base64;
    $('download').download = image.filename;
    $('base64').value = image.base64;
    $('result').hidden = false;
  } catch(error) {
    console.error(error);
    $('error').textContent = 'The image could not be created. Check your connection and try again.';
  }

  $('submit').disabled = false;
});

/**
 * Copy the base64 string. If the browser doesn't allow it, the text is selected for copying it manually.
 */
$('copy').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText($('base64').value);
    $('status').textContent = 'Base64 string copied.';
  } catch(error) {
    $('base64').select();
    $('status').textContent = 'Copying was blocked. The text is selected, press Ctrl+C or Cmd+C to copy it.';
  }
});
