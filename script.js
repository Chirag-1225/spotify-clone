const playButtons = document.querySelectorAll(".song-item");
const mainPlayBtn = document.querySelector(".play-main");
const currentSongText = document.querySelector(".current-song p");
const progressBar = document.querySelector(".progress input");
const timeText = document.querySelectorAll(".progress span");

const songs = [
  {
    name: "On-Top-Karan-Aujla.mp3",
    file: "songs/On-Top-Karan-Aujla.mp3"
  },
  {
    name: "Oouuu-Karan-Aujla.mp3",
    file: "songs/Oouuu-Karan-Aujla.mp3"
  },
  {
    name: "Softly-Karan-Aujla.mp3",
    file: "songs/Softly-Karan-Aujla.mp3"
  },
  {
    name: "They-Know-Karan-Aujla.mp3",
    file: "songs/They-Know-Karan-Aujla.mp3"
  },
  {
    name: "Try-Me-Karan-Aujla.mp3",
    file: "songs/Try-Me-Karan-Aujla.mp3"
  }
];

let currentIndex = 0;
let audio = new Audio(songs[currentIndex].file);
let isPlaying = false;

function playSong(index) {
  currentIndex = index;
  audio.src = songs[currentIndex].file;
  currentSongText.innerText = songs[currentIndex].name;
  audio.play();
  isPlaying = true;
  mainPlayBtn.className = "fa-regular fa-circle-pause play-main";
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  mainPlayBtn.className = "fa-regular fa-circle-play play-main";
}

playButtons.forEach((item, index) => {
  item.addEventListener("click", () => {
    playSong(index);
  });
});

mainPlayBtn.addEventListener("click", () => {
  if (isPlaying) {
    pauseSong();
  } else {
    playSong(currentIndex);
  }
});

document.querySelector(".fa-forward-step").addEventListener("click", () => {
  currentIndex++;

  if (currentIndex >= songs.length) {
    currentIndex = 0;
  }

  playSong(currentIndex);
});

document.querySelector(".fa-backward-step").addEventListener("click", () => {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = songs.length - 1;
  }

  playSong(currentIndex);
});

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progressBar.value = (audio.currentTime / audio.duration) * 100;
    timeText[0].innerText = formatTime(audio.currentTime);
    timeText[1].innerText = formatTime(audio.duration);
  }
});

progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value * audio.duration) / 100;
});

audio.addEventListener("ended", () => {
  currentIndex++;

  if (currentIndex >= songs.length) {
    currentIndex = 0;
  }

  playSong(currentIndex);
});

function formatTime(time) {
  let minutes = Math.floor(time / 60);
  let seconds = Math.floor(time % 60);

  if (seconds < 10) {
    seconds = "0" + seconds;
  }

  return minutes + ":" + seconds;
}