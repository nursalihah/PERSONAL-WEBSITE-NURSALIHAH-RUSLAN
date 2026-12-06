
/* =====================================
   PERSONAL WEBSITE - MAIN JAVASCRIPT
   ===================================== */

// Prevent script from initializing twice
if (!window.__personalWebsiteInitialized) {

    window.__personalWebsiteInitialized = true;

    document.addEventListener('DOMContentLoaded', function () {

        /* =====================================
           1. LIVE DATE, TIME AND WEATHER
           ===================================== */

        var header = document.querySelector('header');

        if (header) {

            // LIVE CLOCK
            var clock = document.getElementById('liveClock');

            if (!clock) {
                clock = document.createElement('p');
                clock.id = 'liveClock';

                Object.assign(clock.style, {
                    fontSize: '12px',
                    color: '#c8b1e3',
                    textAlign: 'right',
                    margin: '10px 0 5px'
                });

                header.appendChild(clock);
            }

            // LIVE WEATHER
            var weather = document.getElementById('liveWeather');

            if (!weather) {
                weather = document.createElement('p');
                weather.id = 'liveWeather';

                Object.assign(weather.style, {
                    fontSize: '12px',
                    color: '#c8b1e3',
                    textAlign: 'right',
                    margin: '5px 0 10px'
                });

                header.appendChild(weather);
            }

            // UPDATE DATE AND TIME
            function updateClock() {

                var now = new Date();
                var hour = now.getHours();
                var day = now.getDate();

                var suffix;

                if (day % 100 >= 11 && day % 100 <= 13) {
                    suffix = 'th';
                } else if (day % 10 === 1) {
                    suffix = 'st';
                } else if (day % 10 === 2) {
                    suffix = 'nd';
                } else if (day % 10 === 3) {
                    suffix = 'rd';
                } else {
                    suffix = 'th';
                }

                var greeting = hour < 12
                    ? 'Good morning'
                    : hour < 18
                    ? 'Good afternoon'
                    : 'Good evening';

                var date = day + suffix + ' ' +
                    now.toLocaleDateString('en-MY', {
                        month: 'long',
                        year: 'numeric'
                    });

                clock.textContent =
                    greeting + '! ' +
                    date + ' | ' +
                    now.toLocaleTimeString('en-MY');
            }

            updateClock();

            if (!window.clockInterval) {
                window.clockInterval =
                    setInterval(updateClock, 1000);
            }


            // AUTOMATIC WEATHER - JEMENTAH, JOHOR

            function loadWeather() {

                weather.textContent =
                    '🌤️ Loading Jementah weather...';

                var url =
                    'https://api.open-meteo.com/v1/forecast?' +
                    'latitude=2.4406' +
                    '&longitude=102.6858' +
                    '&current=temperature_2m,weather_code' +
                    '&timezone=Asia%2FKuala_Lumpur';

                fetch(url, { cache: 'no-store' })

                    .then(function (response) {

                        if (!response.ok) {
                            throw new Error('Weather unavailable');
                        }

                        return response.json();
                    })

                    .then(function (data) {

                        if (!data.current) {
                            throw new Error('Invalid weather data');
                        }

                        var temperature =
                            Math.round(data.current.temperature_2m);

                        var code = data.current.weather_code;
                        var condition;

                        if (code === 0) {
                            condition = '☀️ Clear sky';

                        } else if (code <= 3) {
                            condition = '🌤️ Partly cloudy';

                        } else if (code === 45 || code === 48) {
                            condition = '🌫️ Foggy';

                        } else if (code >= 51 && code <= 57) {
                            condition = '🌦️ Drizzle';

                        } else if (
                            (code >= 61 && code <= 67) ||
                            (code >= 80 && code <= 82)
                        ) {
                            condition = '🌧️ Rainy';

                        } else if (
                            (code >= 71 && code <= 77) ||
                            code === 85 || code === 86
                        ) {
                            condition = '❄️ Snowy';

                        } else if (code >= 95) {
                            condition = '⛈️ Thunderstorm';

                        } else {
                            condition = '🌥️ Cloudy';
                        }

                        weather.textContent =
                            condition + ' | ' +
                            temperature + '°C | Jementah, Johor';

                    })

                    .catch(function (error) {

                        console.error('Weather error:', error);

                        weather.textContent =
                            '🌤️ Weather temporarily unavailable';
                    });
            }

            loadWeather();

            if (!window.weatherInterval) {
                window.weatherInterval =
                    setInterval(loadWeather, 15 * 60 * 1000);
            }

        }


        /* =====================================
           2. HIGHLIGHT CURRENT PAGE
           ===================================== */

        var currentPage =
            location.pathname.split('/').pop() || 'index.html';

        document.querySelectorAll('nav a').forEach(function (link) {

            var href = link.getAttribute('href');

            if (href && href.split('/').pop() === currentPage) {
                link.style.color = '#c8b1e3';
                link.style.fontWeight = 'bold';
            }

        });


        /* =====================================
           3. WELCOME NOTIFICATION
           ===================================== */

        if (!sessionStorage.getItem('welcomed')) {

            var toast = document.createElement('div');

            toast.textContent =
                'Welcome to my personal website!';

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


        /* =====================================
           4. BACK TO TOP BUTTON
           ===================================== */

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

        }, { passive: true });

        topButton.addEventListener('click', function () {

            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });

        });


        /* =====================================
           5. GALLERY LIGHTBOX
           ===================================== */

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


        /* =====================================
           6. AUTO HIDE HEADER - SINGLE SYSTEM
           ===================================== */

        var mainHeader = document.querySelector('header');

        if (mainHeader) {

            var lastScroll = window.scrollY;
            var scrollUpDistance = 0;

            mainHeader.style.transition =
                'transform 0.4s ease';

            mainHeader.style.willChange = 'transform';

            window.addEventListener('scroll', function () {

                var currentScroll = window.scrollY;
                var difference = currentScroll - lastScroll;

                if (currentScroll <= 80) {

                    mainHeader.style.transform = 'translateY(0)';
                    scrollUpDistance = 0;

                } else if (difference > 0) {

                    scrollUpDistance = 0;
                    mainHeader.style.transform = 'translateY(-100%)';

                } else if (difference < 0) {

                    scrollUpDistance += Math.abs(difference);

                    if (scrollUpDistance >= 50) {

                        mainHeader.style.transform = 'translateY(0)';
                        scrollUpDistance = 0;

                    }
                }

                lastScroll = currentScroll;

            }, { passive: true });

        }

    });

}


/* =====================================
   7. ABOUT ME - VIDEO FLIPBOOK
   ===================================== */

const albumPages = [
    {
        video: "./video1_fixed.mp4",
        name: "Hanan Miqayla",
        description: "Only girl and most cuddly one."
    },
    {
        video: "./video2_fixed.mp4",
        name: "Adam Rafael",
        description: "The youngest and most mischievous one."
    },
    {
        video: "./video3_fixed.mp4",
        name: "Adam Miqael",
        description: "The eldest and my first baby at heart "
    }
];

let currentPage = 0;

function updateFlipbook(direction) {

    const page = document.getElementById("turnPage");
    const number = document.getElementById("pageNumber");

    if (!page || !number) return;

    const oldVideo = page.querySelector("video");

    if (oldVideo) {
        oldVideo.pause();
    }

    const selected = albumPages[currentPage];

    page.classList.remove("turn-next", "turn-prev");

    page.innerHTML = `
        <div class="page-content">

            <video controls playsinline preload="metadata">
                <source src="${selected.video}" type="video/mp4">
                Your browser does not support video.
            </video>

            <h3>${selected.name}</h3>
            <p>${selected.description}</p>

        </div>
    `;

    const newVideo = page.querySelector("video");

    newVideo.load();

    void page.offsetWidth;

    page.classList.add(
        direction === "next" ? "turn-next" : "turn-prev"
    );

    number.textContent =
        `Page ${currentPage + 1} / ${albumPages.length}`;

    setTimeout(() => {
        page.classList.remove("turn-next", "turn-prev");
    }, 700);
}

function nextPage() {

    if (currentPage < albumPages.length - 1) {
        currentPage++;
        updateFlipbook("next");
    }
}

function previousPage() {

    if (currentPage > 0) {
        currentPage--;
        updateFlipbook("prev");
    }
}


/* =====================================
   8. SPOTIFY MUSIC PLAYER
   ===================================== */

function playSpotifyTrack(trackId, trackName, button) {

    const player = document.getElementById("spotifyFrame");
    const title = document.getElementById("songTitle");

    if (!player || !title) return;

    player.src =
        "https://open.spotify.com/embed/track/" +
        trackId +
        "?utm_source=generator&theme=0";

    title.textContent = "Now Playing: " + trackName;

    document.querySelectorAll(".song-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");
}


/* =====================================
   9. INTERNSHIP ENVELOPE INTERACTION
   ===================================== */

function toggleEnvelope(envelope) {
    envelope.classList.toggle("open");
}


/* =====================================
   10. GRADUATION INTERACTION
   ===================================== */

function toggleGraduation(cap) {
    cap.classList.toggle("open");
}
