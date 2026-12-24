'use strict';

const $ = (id) => document.getElementById(id);
const form = $('form');

/**
 * Show only the fields of the selected color type. Disabled fields are neither checked nor sent by the browser.
 */
const showColorFields = () => {
  $('color-hex').disabled = form.color.value !== 'hex';
  $('color-rgb').disabled = form.color.value !== 'rgb';
};
form.color.forEach((radio) => radio.addEventListener('change', showColorFields));
showColorFields();

/**
 * Select the content of a field on focus, so that it can be replaced directly.
 */
form.querySelectorAll('#hex, [type="number"]').forEach((field) => field.addEventListener('focus', () => field.select()));

/**
 * Keep the color picker and the HEX field in sync. The color picker only accepts 6 digits with a leading hash.
 */
$('picker').addEventListener('input', () => {
  $('hex').value = $('picker').value;
});
$('hex').addEventListener('input', () => {
  if(!$('hex').validity.valid) {
    return;
  }
  const digits = $('hex').value.replace('#', '');
  $('picker').value = '#' + (digits.length === 3 ? digits.replace(/./g, '$&$&') : digits);
});

/**
 * Show the RGB color as a bar as soon as all three values are filled in and valid.
 */
const showRgbPreview = () => {
  const channels = [$('r'), $('g'), $('b')];
  const complete = channels.every((channel) => channel.value !== '' && channel.validity.valid);
  $('rgb-preview').hidden = !complete;
  if(complete) {
    $('rgb-preview').style.backgroundColor = `rgb(${channels.map((channel) => channel.value).join(', ')})`;
  }
};
$('color-rgb').addEventListener('input', showRgbPreview);
showRgbPreview();

/**
 * Request the image and show it. The browser only fires this event if all fields are valid.
 * While an image is loading, the button is marked with aria-disabled. With disabled it would lose the keyboard focus.
 */
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if($('submit').hasAttribute('aria-disabled')) {
    return;
  }
  $('error').textContent = '';
  $('created').textContent = '';
  $('status').textContent = '';
  $('submit').setAttribute('aria-disabled', 'true');

  try {
    const parameters = new URLSearchParams(new FormData(form));
    parameters.delete('color');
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
    $('created').textContent = 'Image created.';
    $('result').scrollIntoView({block: 'nearest'});
  } catch(error) {
    console.error(error);
    $('error').textContent = 'The image could not be created. Check your connection and try again.';
  }

  $('submit').removeAttribute('aria-disabled');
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
