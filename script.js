
document.addEventListener('DOMContentLoaded', function () {

    /* 1. LIVE DATE AND TIME */
    var header = document.querySelector('header');

    if (header) {
        var clock = document.createElement('p');
        clock.style.fontSize = '12px';
        clock.style.color = '#c8b1e3';
        clock.style.textAlign = 'right';
        clock.style.margin = '10px 0';

        header.appendChild(clock);

        function updateClock() {
            var now = new Date();
            var hour = now.getHours();

            var greeting = hour < 12
                ? 'Good morning'
                : hour < 18
                ? 'Good afternoon'
                : 'Good evening';

            clock.textContent = greeting + '! ' +
                now.toLocaleDateString('en-MY') + ' | ' +
                now.toLocaleTimeString('en-MY');
        }

        updateClock();
        setInterval(updateClock, 1000);
    }


    /* 2. HIGHLIGHT CURRENT PAGE */
    var currentPage = location.pathname.split('/').pop() || 'index.html';

    document.querySelectorAll('nav a').forEach(function (link) {
        if (link.getAttribute('href') === currentPage) {
            link.style.color = '#c8b1e3';
            link.style.fontWeight = 'bold';
        }
    });


    /* 3. WELCOME NOTIFICATION */
    if (!sessionStorage.getItem('welcomed')) {

        var toast = document.createElement('div');

        toast.textContent = 'Welcome to my personal website!';

        Object.assign(toast.style, {
            position: 'fixed',
            bottom: '25px',
            right: '25px',
            background: '#7045a5',
            color: '#ffffff',
            padding: '15px 25px',
            borderRadius: '8px',
            zIndex: '9999',
            fontSize: '14px',
            boxShadow: '0 5px 15px rgba(0,0,0,0.2)'
        });

        document.body.appendChild(toast);

        setTimeout(function () {
            toast.remove();
        }, 4000);

        sessionStorage.setItem('welcomed', 'yes');
    }


    /* 4. BACK TO TOP BUTTON */
    var topButton = document.createElement('button');

    topButton.textContent = '↑';
    topButton.type = 'button';
    topButton.title = 'Back to top';

    Object.assign(topButton.style, {
        display: 'none',
        position: 'fixed',
        bottom: '25px',
        left: '25px',
        width: '45px',
        height: '45px',
        border: 'none',
        borderRadius: '50%',
        background: '#7045a5',
        color: '#ffffff',
        fontSize: '24px',
        cursor: 'pointer',
        zIndex: '9999'
    });

    document.body.appendChild(topButton);

    window.addEventListener('scroll', function () {
        topButton.style.display =
            window.scrollY > 300 ? 'block' : 'none';
    });

    topButton.addEventListener('click', function () {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });


    /* 5. GALLERY LIGHTBOX */
    var images = document.querySelectorAll(
        '.gallery-grid img, .gallery img, .club-gallery img'
    );

    if (images.length > 0) {

        var lightbox = document.createElement('div');

        Object.assign(lightbox.style, {
            display: 'none',
            position: 'fixed',
            top: '0',
            left: '0',
            width: '100%',
            height: '100%',
            background: 'rgba(0,0,0,0.9)',
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'column',
            zIndex: '10000',
            cursor: 'pointer'
        });

        var largeImage = document.createElement('img');

        Object.assign(largeImage.style, {
            maxWidth: '85%',
            maxHeight: '80%',
            objectFit: 'contain'
        });

        var closeText = document.createElement('p');

        closeText.textContent = 'Click anywhere to close ✕';
        closeText.style.color = '#ffffff';

        lightbox.appendChild(largeImage);
        lightbox.appendChild(closeText);

        document.body.appendChild(lightbox);

        images.forEach(function (img) {

            img.style.cursor = 'pointer';

            img.addEventListener('click', function () {
                largeImage.src = img.src;
                largeImage.alt = img.alt;

                lightbox.style.display = 'flex';
            });

        });

        lightbox.addEventListener('click', function () {
            lightbox.style.display = 'none';
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') {
                lightbox.style.display = 'none';
            }
        });
    }

});
