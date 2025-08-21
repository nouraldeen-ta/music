const songs = [
    {
        title: "Song 1",
        artist: "Artist 1",
        file: "music/song1.mp3"
    },
    {
        title: "Song 2",
        artist: "Artist 2",
        file: "music/song2.mp3"
    },
    {
        title: "Song 3",
        artist: "Artist 3",
        file: "music/song3.mp3"
    },
    {
        title: "Song 4",
        artist: "Artist 4",
        file: "music/song4.mp3"
    },
    {
        title: "Song 5",
        artist: "Artist 5",
        file: "music/song5.mp3"
    }, {
        title: "Song 6",
        artist: "Artist 6",
        file: "music/song6.mp3"
    },

];

let currentIndex = 0;
let isPlaying = false;

const audio = document.getElementById('audio');
const playBtn = document.getElementById('play');
const nextBtn = document.getElementById('next');
const prevBtn = document.getElementById('prev');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const progress = document.getElementById('progress');
const progressBar = document.getElementById('progress-bar');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const volumeSlider = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');

// Load initial song
function loadSong(index) {
    const song = songs[index];
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.file;
    updatePlaylistUI();
}

function playSong() {
    audio.play();
    isPlaying = true;
    playBtn.textContent = '⏸️';
}

function pauseSong() {
    audio.pause();
    isPlaying = false;
    playBtn.textContent = '▶️';
}

playBtn.addEventListener('click', () => {
    isPlaying ? pauseSong() : playSong();
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % songs.length;
    loadSong(currentIndex);
    playSong();
});

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex);
    playSong();
});

audio.addEventListener('timeupdate', updateProgress);
audio.addEventListener('ended', () => {
    // Auto play next song
    currentIndex = (currentIndex + 1) % songs.length;
    loadSong(currentIndex);
    playSong();
});

function updateProgress() {
    const { duration, currentTime } = audio;
    const percent = (currentTime / duration) * 100;
    progress.style.width = percent + '%';

    currentTimeEl.textContent = formatTime(currentTime);
    durationEl.textContent = isNaN(duration) ? '0:00' : formatTime(duration);
}

progressBar.addEventListener('click', (e) => {
    const width = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
});

volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
});

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
}

function createPlaylistUI() {
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = `${song.title} - ${song.artist}`;
        li.addEventListener('click', () => {
            currentIndex = index;
            loadSong(index);
            playSong();
        });
        playlistEl.appendChild(li);
    });
}

function updatePlaylistUI() {
    const listItems = playlistEl.querySelectorAll('li');
    listItems.forEach((li, index) => {
        li.classList.toggle('active', index === currentIndex);
    });
}

loadSong(currentIndex);
createPlaylistUI();
