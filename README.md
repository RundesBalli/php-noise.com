# php-noise.com
The website for the php-noise project: a form to create noise background images, and a documentation of the API.  
:globe_with_meridians: Homepage: [php-noise.com](https://php-noise.com)  
:octocat: Script: [php-noise](https://github.com/RundesBalli/php-noise)

## :wrench: Requirements
- Apache with `mod_headers` and `AllowOverride All`, because the security and cache headers are set in the `.htaccess`
- PHP 8.0 or higher with `php-gd`
- `noise.php` from the [php-noise](https://github.com/RundesBalli/php-noise) repository, version 1.4.3 or higher

The website itself consists of plain HTML, CSS and JavaScript. There is no framework and no build step.

## :rocket: Installation
1. Clone this repository and use the directory `public` as document root.
2. Copy `noise.php` into the directory `public`.

The script is not part of this repository and has to be updated separately.  
All addresses are relative, so the website also works in a subdirectory.

## :page_facing_up: License
MIT License with an additional condition: if you operate a copy of this website, you have to remove or replace the "Imprint" link in the footer. See [LICENSE.md](LICENSE.md).  
The font Roboto Condensed is licensed under the [SIL Open Font License](public/assets/fonts/roboto-condensed-license.txt).
