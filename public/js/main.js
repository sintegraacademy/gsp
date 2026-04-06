(function ($) {
    "use strict";
    
    // Dropdown on mouse hover
    $(document).ready(function () {
        function toggleNavbarMethod() {
            if ($(window).width() > 992) {
                $('.navbar .dropdown').on('mouseover', function () {
                    $('.dropdown-toggle', this).trigger('click');
                }).on('mouseout', function () {
                    $('.dropdown-toggle', this).trigger('click').blur();
                });
            } else {
                $('.navbar .dropdown').off('mouseover').off('mouseout');
            }
        }
        toggleNavbarMethod();
        $(window).resize(toggleNavbarMethod);
    });


    // Date and time picker
    $('.date').datetimepicker({
        format: 'L'
    });
    $('.time').datetimepicker({
        format: 'LT'
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 100) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Portfolio isotope and filter
    var portfolioIsotope = $('.portfolio-container').isotope({
        itemSelector: '.portfolio-item',
        layoutMode: 'fitRows'
    });
    $('#portfolio-flters li').on('click', function () {
        $("#portfolio-flters li").removeClass('active');
        $(this).addClass('active');

        portfolioIsotope.isotope({filter: $(this).data('filter')});
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        items: 1,
        dots: false,
        loop: true,
    });

    // Tambah Alat - dynamic rows for Request A Call Back form
    $(document).on('click', '#btn-tambah-alat', function () {
        var $list = $('#alat-unit-list');
        var $firstRow = $list.find('.alat-unit-row').first();
        if ($firstRow.length === 0) return;
        var $newRow = $firstRow.clone();
        $newRow.find('input[name="nama_alat"]').val('');
        $newRow.find('input[name="jumlah_unit"]').val('');
        $newRow.find('.btn-remove-alat').removeClass('d-none');
        $list.append($newRow);
        $list.find('.alat-unit-row').each(function () {
            var $siblings = $(this).siblings('.alat-unit-row');
            $(this).find('.btn-remove-alat').toggleClass('d-none', $siblings.length === 0);
        });
    });
    $(document).on('click', '.btn-remove-alat', function (e) {
        e.preventDefault();
        var $row = $(this).closest('.alat-unit-row');
        var $list = $('#alat-unit-list');
        if ($list.find('.alat-unit-row').length > 1) {
            $row.remove();
            $list.find('.alat-unit-row').each(function () {
                var $siblings = $(this).siblings('.alat-unit-row');
                $(this).find('.btn-remove-alat').toggleClass('d-none', $siblings.length === 0);
            });
        }
    });
    
})(jQuery);

