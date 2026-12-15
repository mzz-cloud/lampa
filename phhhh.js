
(function () {
    'use strict';

    if (window.phhhh_plugin_loaded) return;
    window.phhhh_plugin_loaded = true;

    var SITE = 'https://ru.sex-studentki.promo/';
    var COMPONENT = 'phhhh_screen';

    function PhhhhScreen(object) {
        var html = $('<div class="phhhh-screen"></div>');

        var frame = $('<iframe></iframe>').attr({
            src: SITE,
            allowfullscreen: 'true'
        }).css({
            width: '100%',
            height: '100%',
            border: '0',
            background: '#000'
        });

        html.css({
            position: 'relative',
            width: '100%',
            height: '100%',
            overflow: 'hidden'
        });

        html.append(frame);

        this.create = function () {
            return html;
        };

        this.render = function () {
            return html;
        };

        this.start = function () {};

        this.stop = function () {};

        this.destroy = function () {
            frame.attr('src', 'about:blank');
            html.remove();
        };
    }

    function init() {
        Lampa.Component.add(COMPONENT, PhhhhScreen);

        var menu = $('.menu .menu__list').eq(0);

        if (!menu.length) return;

        if (menu.find('.phhhh-menu').length) return;

        var item = $(
            '<li class="menu__item selector phhhh-menu">' +
                '<div class="menu__ico">' +
                    '<svg viewBox="0 0 24 24">' +
                    '<path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 14V8l7 4z"/>' +
                    '</svg>' +
                '</div>' +
                '<div class="menu__text">phhhh</div>' +
            '</li>'
        );

        item.on('hover:enter', function () {
            Lampa.Activity.push({
                url: '',
                title: 'phhhh',
                component: COMPONENT,
                page: 1
            });
        });

        menu.append(item);
    }

    if (window.appready) {
        init();
    } else {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') init();
        });
    }

})();
