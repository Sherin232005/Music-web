    const artistInput = document.getElementById('artistInput');
    const songList = document.getElementById('songList');
    const lyricsDiv = document.getElementById('lyrics');

    let currentArtist = '';

    function fetchSongs(artist) {
      if (!artist) {
        songList.innerHTML = '';
        lyricsDiv.textContent = 'Lyrics will appear here...';
        audio.src = '';
        return;
      }

      songList.innerHTML = '<li>Loading songs...</li>';
      lyricsDiv.textContent = 'Lyrics will appear here...';
      audio.src = '';

      fetch(`https://api.lyrics.ovh/suggest/${encodeURIComponent(artist)}`)
        .then(res => res.json())
        .then(data => {
          const songs = data.data;
          if (!songs || songs.length === 0) {
            songList.innerHTML = '<li>No songs found.</li>';
            return;
          }

          songList.innerHTML = '';
          songs.forEach(song => {
            if (!song.preview) return; 

            const li = document.createElement('li');
            li.textContent = `${song.title} - ${song.artist.name}`;

            const playBtn = document.createElement('button');
            playBtn.textContent = 'Play';
            playBtn.onclick = () => playSong(song);

            li.appendChild(playBtn);
            songList.appendChild(li);
          });
        })
        .catch(() => {
          songList.innerHTML = '<li>Failed to fetch songs.</li>';
        });
    }

    function fetchLyrics(artist, title) {
      lyricsDiv.textContent = 'Loading lyrics...';
      fetch(`https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(title)}`)
        .then(res => res.json())
        .then(data => {
          lyricsDiv.textContent = data.lyrics || 'Lyrics not found.';
        })
        .catch(() => {
          lyricsDiv.textContent = 'Failed to load lyrics.';
        });
    }

    artistInput.addEventListener('input', () => {
      const artist = artistInput.value.trim();
      if (artist !== currentArtist) {
        currentArtist = artist;
        fetchSongs(artist);
      }
    });
    const root = document.getElementById('root');



// --- 🎵 Enhanced Music Player Bar ---
const bar = document.createElement('div');
bar.id = 'playerBar'; // notice capital B to match CSS
bar.innerHTML = `
  <div id="playerInfo">No song playing</div>
  <div id="playerControls">
    <button id="playPauseBtn">▶</button>
    <span id="currentTime">0:00</span>
    <div id="progressContainer">
      <div id="progressBar">
        <div id="progressFill"></div>
      </div>
    </div>
    <span id="durationTime">0:00</span>
  </div>
`;
root.appendChild(bar);

const audio = new Audio();
audio.preload="auto";
const info = document.getElementById('playerInfo');
const btn = document.getElementById('playPauseBtn');
const progressFill = document.getElementById('progressFill');
const currentTimeEl = document.getElementById('currentTime');
const durationTimeEl = document.getElementById('durationTime');
const progressContainer = document.getElementById('progressContainer');

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

function playSong(song) {
  audio.src = song.preview;
  info.textContent = `${song.title} - ${song.artist.name}`;
  audio.play();
  btn.textContent = '⏸';
  fetchLyrics(song.artist.name, song.title);

  // Reset progress
  progressFill.style.width = '0%';
  currentTimeEl.textContent = '0:00';
  durationTimeEl.textContent = '0:00';

  audio.onloadedmetadata = () => {
    durationTimeEl.textContent = formatTime(audio.duration);
  };
}

audio.ontimeupdate = () => {
  if (audio.duration) {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressFill.style.width = `${progress}%`;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  }
};

progressContainer.addEventListener('click', (e) => {
  const rect = progressContainer.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const width = rect.width;
  const newTime = (clickX / width) * audio.duration;
  audio.currentTime = newTime;
});

btn.onclick = () => {
  if (audio.paused) {
    audio.play();
    btn.textContent = '⏸';
  } else {
    audio.pause();
    btn.textContent = '▶';
  }
};


    function showHome() {
  document.getElementById('home-content').style.display = 'block';
  document.getElementById('search').style.display = 'none';
  document.getElementById('playerBar').style.display = 'none';
}

function showSearch() {
  document.getElementById('home-content').style.display = 'none';
  document.getElementById('search').style.display = 'block';
   document.getElementById('playerBar').style.display = 'flex';
}

document.getElementById("searchBtn").addEventListener("click", function() {
    const query = document.getElementById("artistInput").value.trim();
    if(query && query !==currentArtist){
      currentArtist = query;
    }
    fetchSongs(query);
  
}
);
showHome();
