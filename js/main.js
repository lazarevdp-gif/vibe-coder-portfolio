(function () {
    'use strict';

    // ── Burger menu ──

    var burger = document.getElementById('burger');
    var nav = document.getElementById('nav');

    if (burger && nav) {
        burger.addEventListener('click', function () {
            burger.classList.toggle('active');
            nav.classList.toggle('active');
        });

        nav.querySelectorAll('.header__link').forEach(function (link) {
            link.addEventListener('click', function () {
                burger.classList.remove('active');
                nav.classList.remove('active');
            });
        });
    }

    // ── Scroll animations with stagger ──

    var animated = document.querySelectorAll('.animate, .animate-left, .animate-right, .animate-scale');

    if ('IntersectionObserver' in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    var delay = entry.target.getAttribute('data-delay');
                    if (delay !== null) {
                        setTimeout(function () {
                            entry.target.classList.add('visible');
                        }, parseInt(delay) * 120);
                    } else {
                        entry.target.classList.add('visible');
                    }
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -60px 0px'
        });

        animated.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        animated.forEach(function (el) {
            el.classList.add('visible');
        });
    }

    // ── Smooth scroll for anchor links ──

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            var target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                var headerHeight = document.querySelector('.header').offsetHeight;
                var top = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                window.scrollTo({ top: top, behavior: 'smooth' });
            }
        });
    });

    // ── Header shadow on scroll ──

    var header = document.getElementById('header');

    if (header) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 10) {
                header.style.boxShadow = '0 1px 12px rgba(0,0,0,0.06)';
            } else {
                header.style.boxShadow = 'none';
            }
        });
    }

    // ── Parallax on mouse move ──

    var parallaxLayers = document.querySelectorAll('.parallax-layer');
    var heroSection = document.querySelector('.hero');

    if (heroSection && parallaxLayers.length) {
        heroSection.addEventListener('mousemove', function (e) {
            var rect = heroSection.getBoundingClientRect();
            var x = (e.clientX - rect.left) / rect.width - 0.5;
            var y = (e.clientY - rect.top) / rect.height - 0.5;

            parallaxLayers.forEach(function (layer) {
                var speed = parseFloat(layer.getAttribute('data-speed')) || 0.03;
                var moveX = x * speed * 1000;
                var moveY = y * speed * 1000;
                layer.style.transform = 'translate(' + moveX + 'px, ' + moveY + 'px)';
            });
        });

        heroSection.addEventListener('mouseleave', function () {
            parallaxLayers.forEach(function (layer) {
                layer.style.transform = 'translate(0, 0)';
            });
        });
    }

    // ── Tilt effect on cards ──

    var cards = document.querySelectorAll('.service-card, .project-card, .contact-card');

    cards.forEach(function (card) {
        card.addEventListener('mousemove', function (e) {
            var rect = card.getBoundingClientRect();
            var x = e.clientX - rect.left;
            var y = e.clientY - rect.top;
            var centerX = rect.width / 2;
            var centerY = rect.height / 2;
            var rotateX = (y - centerY) / centerY * -4;
            var rotateY = (x - centerX) / centerX * 4;

            card.style.transform = 'perspective(800px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) translateY(-8px) scale(1.02)';
        });

        card.addEventListener('mouseleave', function () {
            card.style.transform = '';
        });
    });

})();
