'use strict';

const $ = (id) => document.getElementById(id);

/**
 * Request the image and show it.
 */
$('submit').addEventListener('click', async () => {
  const parameters = new URLSearchParams();
  ['r', 'g', 'b', 'hex', 'tiles', 'tileSize', 'multi', 'steps'].forEach((id) => parameters.set(id, $(id).value));
  const response = await fetch('noise.php?' + parameters);
  const image = await response.json();
  document.body.style.backgroundImage = `url("${image.base64}")`;
  $('image').src = image.base64;
  $('download').href = image.base64;
  $('download').download = image.filename;
  $('base64').value = image.base64;
  $('result').hidden = false;
});
