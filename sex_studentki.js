
(function () {
    'use strict';

    if (window.sex_studentki_plugin) return;
    window.sex_studentki_plugin = true;

    var SITE_URL = 'https://ru.sex-studentki.promo/';

    function SiteScreen(object) {
        var frame = $('<iframe>', {
            src: SITE_URL,
            css: {
                width: '100%',
                height: '100%',
                border: '0',
                background: '#000'
            },
            allowfullscreen: 'true'
        });

        this.create = function () {
            return frame;
        };

        this.render = function () {
            return frame;
        };

        this.destroy = function () {
            frame.attr('src', 'about:blank');
            frame.remove();
        };
    }

    function init() {
        if (!Lampa.Component.get('sex_studentki_screen')) {
            Lampa.Component.add(
                'sex_studentki_screen',
                SiteScreen
            );
        }

        var menu = $('.menu .menu__list').eq(0);

        if (!menu.length) return;

        if (menu.find('.sex-studentki-menu').length) return;

        var item = $(
            '<li class="menu__item selector sex-studentki-menu">' +
                '<div class="menu__text">Главная</div>' +
            '</li>'
        );

        item.on('hover:enter', function () {
            Lampa.Activity.push({
                url: '',
                title: 'Главная',
                component: 'sex_studentki_screen',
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
