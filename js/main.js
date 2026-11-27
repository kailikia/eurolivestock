(function ($) {
    "use strict";

    // Initiate wow.js (scroll animations)
    if (typeof WOW !== 'undefined') {
        new WOW().init();
    }


    // Sticky navbar + back to top button
    $(window).on('scroll', function () {
        var scrolled = $(this).scrollTop() > 300;
        $('.sticky-top').toggleClass('shadow-sm', scrolled).css('top', scrolled ? '0px' : '-100px');
        if (scrolled) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').on('click', function () {
        $('html, body').animate({ scrollTop: 0 }, 800);
        return false;
    });


    // Portfolio isotope (home page only)
    if ($.fn.isotope && $('.portfolio-container').length) {
        $('.portfolio-container').isotope({
            itemSelector: '.portfolio-item',
            layoutMode: 'fitRows'
        });
    }

})(jQuery);


// Contact / quote form (Web3Forms). Only runs on pages that have the form.
(function () {
    var form = document.getElementById('form');
    if (!form) return;

    var submitBtn = form.querySelector('button[type="submit"]');
    var status = form.querySelector('.form-status');

    function showStatus(message, ok) {
        if (!status) return;
        status.textContent = message;
        status.className = 'form-status mt-3 text-center fw-semibold ' + (ok ? 'text-success' : 'text-danger');
    }

    form.addEventListener('submit', async function (e) {
        e.preventDefault();

        var formData = new FormData(form);
        formData.append("subject", "New enquiry from eurolivestockproducts.com");
        formData.append("from_name", "EuroLivestock Website");

        var originalText = submitBtn.textContent;
        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;
        showStatus('', true);

        try {
            var response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: formData
            });
            var data = await response.json();

            if (response.ok) {
                showStatus("Thank you! Your message has been sent. We will get back to you shortly.", true);
                form.reset();
            } else {
                showStatus("Error: " + (data.message || "Message could not be sent."), false);
            }
        } catch (error) {
            showStatus("Something went wrong. Please try again or contact us on WhatsApp.", false);
        } finally {
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }
    });
})();
