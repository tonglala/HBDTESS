document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('celebrate-btn');
    const modal = document.getElementById('final-message');
    const closeBtn = document.getElementById('close-modal-btn');
    const lightningDivs = document.querySelectorAll('.lightning');

    // Auto trigger confetti a few times on load
    setTimeout(() => fireConfetti(), 500);
    setTimeout(() => fireConfetti(), 1500);

    btn.addEventListener('click', () => {
        // Play Music (Playlist Logic)
        const audio = document.getElementById('birthday-audio');
        const playlist = ['music.mp3', 'music2.mp3'];
        let currentTrack = 0;

        if (audio && audio.paused) {
            audio.volume = 0.5;
            audio.loop = false; // Disable loop to handle playlist manually
            audio.src = playlist[0];
            audio.play().catch(e => console.log("Audio play failed:", e));

            // When one song ends, play the next
            audio.onended = () => {
                currentTrack = (currentTrack + 1) % playlist.length;
                audio.src = playlist[currentTrack];
                audio.play();
            };
        }

        // Lightning Effect
        lightningDivs.forEach(div => {
            div.classList.remove('flash');
            void div.offsetWidth; // trigger reflow
            div.classList.add('flash');
        });

        // Massive Confetti
        fireConfetti();
        fireThunderConfetti();

        // Show Modal after animation delay
        setTimeout(() => {
            modal.classList.add('show');
            // More confetti when modal appears!
            fireConfetti();
        }, 1200);
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    function fireConfetti() {
        confetti({
            particleCount: 100,
            spread: 70,
            origin: { y: 0.6 },
            colors: ['#FFD700', '#FF8C00', '#FFFFFF', '#FFA500'] // Zenitsu colors
        });
    }

    function fireThunderConfetti() {
        var end = Date.now() + 1000;

        // go Buckeyes!
        var colors = ['#FFD700', '#FF4500'];

        (function frame() {
            confetti({
                particleCount: 5,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: colors
            });
            confetti({
                particleCount: 5,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: colors
            });

            if (Date.now() < end) {
                requestAnimationFrame(frame);
            }
        }());
    }
});
