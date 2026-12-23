'use strict';

const $ = (id) => document.getElementById(id);

/**
 * Request the image and show it.
 */
$('submit').addEventListener('click', async () => {
  $('error').textContent = '';
  $('submit').disabled = true;

  try {
    const parameters = new URLSearchParams();
    ['r', 'g', 'b', 'hex', 'tiles', 'tileSize', 'multi', 'steps'].forEach((id) => parameters.set(id, $(id).value));
    const response = await fetch('noise.php?' + parameters);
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
