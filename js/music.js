// js/music.js

export function initMusicPlayer() {
    const playerHTML = `
        <div id="music-player-panel">
            <button id="prev-btn">&lt;&lt;</button>
            <div id="song-title-container">
                <span id="song-title">LOADING...</span>
            </div>
            <button id="next-btn">&gt;&gt;</button>
            
            <div class="volume-container">
                <div class="volume-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="#161618" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
                        <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
                    </svg>
                </div>
                <input type="range" id="volume-slider" min="0" max="1" step="0.01" value="0.5">
            </div>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', playerHTML);

    const playlist = [
        { name: "1. HOTHAM - TO", file: "../assets/sounds/ICARUS.mp3" },
        { name: "2. HARU HARU", file: "../assets/sounds/Haru Haru.mp3" },
        { name: "3. NO BATIDÃO", file: "../assets/sounds/NO BATIDÃO.mp3" }
    ];

    let currentTrack = 0;
    const bgMusic = new Audio(playlist[currentTrack].file);
    bgMusic.volume = 0.5;

    const playerPanel = document.getElementById('music-player-panel');
    const songTitle = document.getElementById('song-title');
    const volumeSlider = document.getElementById('volume-slider');
    const magicLine = document.getElementById('magic-line');

    songTitle.innerText = playlist[currentTrack].name;

    // Thay đổi âm lượng
    volumeSlider.addEventListener('input', (e) => {
        bgMusic.volume = e.target.value;
    });

    // Chuyển bài
    function loadTrack(index) {
        bgMusic.src = playlist[index].file;
        songTitle.innerText = playlist[index].name;
        bgMusic.play();
        magicLine.classList.add('active');
        playerPanel.classList.add('show');
    }

    document.getElementById('next-btn').onclick = (e) => {
        e.stopPropagation();
        currentTrack = (currentTrack + 1) % playlist.length;
        loadTrack(currentTrack);
    };

    document.getElementById('prev-btn').onclick = (e) => {
        e.stopPropagation();
        currentTrack = (currentTrack - 1 + playlist.length) % playlist.length;
        loadTrack(currentTrack);
    };

    // Điều khiển chính từ Nav
    magicLine.onclick = () => {
        if (bgMusic.paused) {
            bgMusic.play();
            magicLine.classList.add('active');
            playerPanel.classList.add('show');
        } else {
            bgMusic.pause();
            magicLine.classList.remove('active');
            playerPanel.classList.remove('show');
        }
    };

    bgMusic.onended = () => {
        currentTrack = (currentTrack + 1) % playlist.length;
        loadTrack(currentTrack);
    };
}