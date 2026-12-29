/* script.js: jQuery + JavaScript shared by all pages */
$(document).ready(function () {

  // 1. Mobile navigation toggle (shows/hides the menu on small screens)
  $('#menuBtn').on('click', function () {
    var isOpen = $('#menu').toggleClass('open').hasClass('open');
    $(this).attr('aria-expanded', isOpen);
  });

  // 2. Dynamic current year in the footer
  $('#year').text(new Date().getFullYear());

  // 3. Print Resume button (opens the browser print dialog; print.css rules live in style.css)
  $('#printBtn').on('click', function () { window.print(); });

  // 4. Back-to-top button: appears after scrolling, scrolls smoothly (CSS scroll-behavior)
  $('body').append('<button id="toTop" aria-label="Back to top">&#8593;</button>');
  $(window).on('scroll', function () {
    if ($(this).scrollTop() > 300) { $('#toTop').fadeIn(150); } else { $('#toTop').fadeOut(150); }
  });
  $('#toTop').on('click', function () { window.scrollTo({ top: 0 }); });
});
