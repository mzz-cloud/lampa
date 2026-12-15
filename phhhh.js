
(function () {
    'use strict';

    if (window.phhhh_plugin_loaded) return;
    window.phhhh_plugin_loaded = true;

    var SITE = 'https://ru.sex-studentki.promo/';
    var COMPONENT = 'phhhh_screen';

    function PhhhhScreen() {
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
            frame.remove();
            html.remove();
        };
    }

    function init() {
        try {
            Lampa.Component.add(
                COMPONENT,
                PhhhhScreen
            );

            Lampa.Menu.addButton(
                '<svg><path fill="currentColor" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-2 14V8l7 4z"/></svg>',
                'phhhh',
                function () {
                    Lampa.Activity.push({
                        url: '',
                        title: 'phhhh',
                        component: COMPONENT,
                        page: 1
                    });
                }
            );

            console.log('[phhhh] OK');

        } catch (error) {
            console.error('[phhhh] ERROR:', error);

            if (Lampa.Noty) {
                Lampa.Noty.show(
                    'phhhh: ' + error.message
                );
            }
        }
    }

    if (window.appready) {
        init();
    } else {
        Lampa.Listener.follow('app', function (event) {
            if (event.type === 'ready') {
                init();
            }
        });
    }

})();
