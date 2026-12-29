# Lab Assignment Documentation

## Aim
To construct a multi-page website containing a Resume and Bio-data using relevant HTML elements, styled with CSS and made interactive with JavaScript/jQuery, and to host it on a cloud platform.

## Software requirements
Windows/Linux/macOS; a web browser (Chrome, Firefox or Edge); a code editor (VS Code or Notepad++); a GitHub account; internet connection.

## Hardware requirements
A computer with at least 4 GB RAM and a 1 GHz processor, about 100 MB free disk space, and a broadband connection.

## Technologies used
HTML5, CSS3 (grid, flexbox, media queries, print styles), JavaScript, jQuery 3.7.1 (CDN), Google Fonts (Fraunces, Public Sans), Git and GitHub Pages.

## Procedure
1. Create the folder `resume-biodata-website` with `css` and `js` subfolders.
2. Write `index.html`, `resume.html` and `biodata.html` using semantic elements.
3. Write `css/style.css` for the visual identity, layout, responsive design and print styles.
4. Write `js/script.js` for the menu toggle, footer year, print button and back-to-top button.
5. Open `index.html` locally and test every page and link.
6. Upload the files to a public GitHub repository and enable GitHub Pages.
7. Open the live URL and test all pages again.

## Algorithm / implementation steps
1. Start. The browser loads the HTML, then the CSS, then jQuery and `script.js`.
2. On document ready, attach a click handler to the Menu button to toggle the `open` class on the menu.
3. Write the current year (`new Date().getFullYear()`) into the footer.
4. On the resume page, call `window.print()` when "Print resume" is clicked; the `@media print` rules hide the navigation and format the resume in black on white.
5. Add a back-to-top button; show it when the page is scrolled more than 300 px and scroll to the top when clicked.
6. The current page's menu link is marked with `aria-current="page"` and styled with an accent underline.
7. Stop.

## Expected output
A formal "editorial paper" website: warm paper background, black ink and one oxblood accent, serif headings, numbered sections with hairline rules and a monogram seal on the home page. Home shows a hero and four sections; Resume shows a CV sheet with a print button; Bio-data shows ruled tables and a signature block. The layout adapts to desktop, tablet and mobile, and the resume prints cleanly. After deployment all pages open at the GitHub Pages URL.

## Result
The multi-page Resume and Bio-data website was designed, tested locally and hosted on GitHub Pages. Live URL: ______________________________ (write yours here).

## Conclusion
The experiment showed how semantic HTML5, CSS3 and jQuery combine to build a responsive, accessible website with print support, and how a static site can be published on a cloud platform without a backend.

## Viva questions and answers
1. **What is HTML5?** The latest version of HTML, which adds semantic elements (header, nav, section), audio/video support and form improvements.
2. **What are semantic elements? Name some.** Elements whose names describe their purpose, such as header, nav, main, section, article, aside and footer. They improve readability, accessibility and SEO.
3. **How can CSS be added to a page?** Inline (style attribute), internal (style tag), or external (link to a .css file). This project uses an external file.
4. **What is responsive design and how did you achieve it?** Layouts that adapt to screen size. I used CSS grid, flexbox, relative units and media queries.
5. **What is jQuery?** A JavaScript library that simplifies DOM selection, events, effects and AJAX with the `$` function.
6. **Difference between JavaScript and jQuery?** JavaScript is the language; jQuery is a library written in JavaScript that offers shorter syntax for common tasks.
7. **What does `$(document).ready()` do?** It runs code only after the DOM has fully loaded, so elements exist before scripts use them.
8. **How does the Print resume button work, and what is `@media print`?** The button calls `window.print()`. `@media print` is a set of CSS rules applied only when printing, used here to hide the menu and footer and make the resume black on white.
9. **What is the `aria-current` attribute and why use it?** It tells screen readers which link is the current page. It is also used as a CSS selector to style the active menu link.
10. **What is GitHub Pages and why is `index.html` important?** A free service that hosts static sites directly from a repository. `index.html` is the default page served at the site's root URL.
