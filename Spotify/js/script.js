let currentActiveLine = null;

const audio = document.getElementById("audio");
const container = document.getElementById("lyricsContainer");
const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
const progressBar = document.getElementById("progressBar");
const volumeBtn = document.getElementById('volumeBtn');
const volumeSlider = document.getElementById('volumeSlider');

const delayStart = 13.0; 
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
const silentTail = 5; 

const minus1Btn = document.getElementById("minus1Btn");
const audioSource = document.querySelector("#audio source");
const bgVideo = document.getElementById("bgVideo");

let isMinus1Mode = false;


const toggleBtn = document.getElementById('toggleLyricsBtn');
const lyricsContainer = document.getElementById('lyricsContainer');
const videoContainer = document.getElementById('videoContainer');

let isFavorite = false;

favoriteBtn.addEventListener("click", () => {
    isFavorite = !isFavorite;

    if (isFavorite) {
        favoriteBtn.classList.add("active"); // Full star fill
        // Color: maroon in light, gold in dark
        favoriteIcon.classList.remove("text-maroon-700");
        favoriteIcon.classList.add("text-gold");
    } else {
        favoriteBtn.classList.remove("active"); // Outline only
        favoriteIcon.classList.remove("text-gold");
        favoriteIcon.classList.add("text-maroon-700");
    }
});

let lyricsVisible = false;



// Toggle slider visibility when clicking the button
volumeBtn.addEventListener('click', () => {
    volumeSlider.classList.toggle('show');
});

// Update audio volume in real-time
volumeSlider.addEventListener('input', (e) => {
    audio.volume = e.target.value;
});

toggleBtn.addEventListener('click', () => {
    lyricsVisible = !lyricsVisible;

    if (lyricsVisible) {
        lyricsContainer.style.opacity = "1";
        lyricsContainer.style.pointerEvents = "auto"; // clickable
    } else {
        lyricsContainer.style.opacity = "0";
        lyricsContainer.style.pointerEvents = "none"; // ignore clicks when hidden
    }
});


// 1. ADDED INSTRUMENTAL CREDITS TO THE START
const lyrics = [
    { isCredit: true, text: '"Imno ng PUP" by S. Calabig, S. Roldan at R. Amaranto', time: -11 },
    { words: [{ word: "Sintang", time: 0 }, { word: "Paaralan", time: 0.8 }] },
    { words: [{ word: "Tanglaw", time: 2.2 }, { word: "ka", time: 3.0 }, { word: "ng", time: 3.3 }, { word: "bayan", time: 3.7 }] },
    { words: [{ word: "Pandayan", time: 5.2 }, { word: "ng", time: 6.3 }, { word: "isip", time: 6.4 }, { word: "ng", time: 8.0 }, { word: "kabataan", time: 8.5 }] },
    { words: [{ word: "Kami", time: 10.5 }, { word: "ay", time: 11.5 }, { word: "dumating", time: 12 }, { word: "nang", time: 13 }, { word: "salat", time: 14 }, { word: "sa", time: 14.5 }, { word: "yaman", time: 15 }] },
    { words: [{ word: "Hanap", time: 16.8 }, { word: "na", time: 17.2 }, { word: "dunong", time: 17.7 }, { word: "ay", time: 20 }, { word: "iyong", time: 20.8 }, { word: "alay", time: 21.5 }] },
    { words: [{ word: "Ang", time: 23 }, { word: "layunin", time: 23.5 }, { word: "mong", time: 24.5 }, { word: "makatao", time: 25.5 }] },
    { words: [{ word: "Dinarangal", time: 29 }, { word: "ang", time: 31 }, { word: "Pilipino", time: 32.5 }] },
    { words: [{ word: "Ang", time: 34.8 }, { word: "iyong", time: 35 }, { word: "aral,", time: 35.5 }, { word: "diwa,", time: 37 }, { word: "adhikang", time: 38.4 }, { word: "taglay", time: 39.5 }] },
    { words: [{ word: "PUP,", time: 40.5 }, { word: "aming", time: 41 }, { word: "gabay", time: 42 }] },
    { words: [{ word: "Paaralang", time: 43 }, { word: "dakila", time: 46.5 }] },
    { words: [{ word: "PUP,", time: 49 }, { word: "pinagpala", time: 51.5 }] },
    { words: [{ word: "Gagamitin", time: 56 }, { word: "ang", time: 59 }, { word: "karunungan", time: 60 }] },
    { words: [{ word: "Mula", time: 61 }, { word: "sa", time: 61.3 }, { word: "iyo,", time: 61.5 }, { word: "para", time: 64 }, { word: "sa", time: 64.5 }, { word: "bayan", time: 65 }] },
    { words: [{ word: "Ang", time: 67.8 }, { word: "iyong", time: 68.3 }, { word: "aral,", time: 68.7 }, { word: "diwa,", time: 69.9 }, { word: "adhikang", time: 71.5 }, { word: "taglay", time: 72.5 }] },
    { words: [{ word: "PUP,", time: 73.3 }, { word: "aming", time: 74.9 }, { word: "gabay", time: 76 }] },
    { words: [{ word: "Paaralang", time: 77 }, { word: "dakila", time: 79.5 }] },
    { words: [{ word: "PUP,", time: 82 }, { word: "pinagpala", time: 85.5 }] }
];

const flatWords = [];
let wordIdx = 0;

// RENDER LYRICS
lyrics.forEach((line) => {
    const lineDiv = document.createElement("div");
    lineDiv.classList.add(
        "lyric-line",
        "transition-all",
        "duration-500"
    );

    if (line.isCredit) {
        // Create a stacked layout for credits
        lineDiv.setAttribute("data-type", "credits");
        lineDiv.style.display = "flex";
        lineDiv.style.flexDirection = "column";
        lineDiv.style.marginBottom = "4rem"; // Space before lyrics start

        const titleSpan = document.createElement("span");
        titleSpan.textContent = "Imno ng PUP";
        titleSpan.classList.add("text-gold", "font-black");
        titleSpan.style.fontSize = "2.2rem";
        titleSpan.style.lineHeight = "1";

        const authorSpan = document.createElement("span");
        authorSpan.textContent = "by S. Calabig, S. Roldan at R. Amaranto";
        authorSpan.classList.add("text-maroon-700", "dark:text-white/60");
        authorSpan.style.fontSize = "1rem";
        authorSpan.style.marginTop = "0.5rem";

        lineDiv.appendChild(titleSpan);
        lineDiv.appendChild(authorSpan);
        
        flatWords.push({
            time: line.time, // -12
            line: lineDiv,
            element: lineDiv, 
            isCredit: true
        });
    } else {
        // Standard word-by-word rendering
        line.words.forEach((w) => {
            const span = document.createElement("span");
            span.classList.add("word");
            span.id = "word-" + wordIdx;
            span.textContent = w.word + " ";
            lineDiv.appendChild(span);

            flatWords.push({
                ...w,
                element: span,
                line: lineDiv
            });
            wordIdx++;
        });
    }
    container.appendChild(lineDiv);
});

    console.log("Lyrics rendered:", flatWords.length);
    

    // SAFE PLAY ICON

    function updatePlayIcon() {
        if (!audio || !playIcon) return;

        if (audio.paused) {
            playIcon.innerHTML = `
                <div class="ml-1 border-t-[12px] border-t-transparent 
                            border-l-[20px] border-l-white 
                            border-b-[12px] border-b-transparent"></div>`;
        } else {
            playIcon.innerHTML = `
                <div class="flex gap-1.5">
                    <div class="w-2 h-6 bg-white rounded-full"></div>
                    <div class="w-2 h-6 bg-white rounded-full"></div>
                </div>`;
        }
    }

    if (playBtn && audio) {
        playBtn.addEventListener("click", () => {
            if (audio.paused) {
                audio.play().catch(() => {
                    console.warn("Playback blocked.");
                });
            } else {
                audio.pause();
            }
        });

        audio.addEventListener("play", updatePlayIcon);
        audio.addEventListener("pause", updatePlayIcon);
        audio.addEventListener("ended", () => {
            audio.currentTime = 0;
            updatePlayIcon();
        });
    }

    if (bgVideo && audio) {

    audio.addEventListener("play", () => {
        bgVideo.currentTime = audio.currentTime;
        bgVideo.play().catch(()=>{});
    });

    audio.addEventListener("pause", () => {
        bgVideo.pause();
    });

    audio.addEventListener("ended", () => {
        bgVideo.pause();
        bgVideo.currentTime = 0;
    });

}


// MINUS 1 TOGGLE

const minus1Icon = document.getElementById("minus1Icon");

if (minus1Btn && audio) {

minus1Btn.addEventListener("click", () => {

    const currentTime = audio.currentTime;
    const wasPlaying = !audio.paused;

    if (!isMinus1Mode) {

        audioSource.src = "audio/pup-hymn-minus-1.mp3";

        if (minus1Icon) {
            minus1Icon.src = "picture/icon-on.png";
        }

    } else {

        audioSource.src = "audio/pup-hymn.mp3";

        if (minus1Icon) {
            minus1Icon.src = "picture/icon-off.png";
        }
    }

    isMinus1Mode = !isMinus1Mode;

    audio.load();

    audio.addEventListener("loadedmetadata", () => {

        audio.currentTime = currentTime;

        if (wasPlaying) {
            audio.play();
        }

    }, { once:true });

});

}

   
    // SYNC LOGIC
   
    if (audio) {
let animationId = null;

function formatTime(time) {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60)
        .toString()
        .padStart(2, "0");
    return `${minutes}:${seconds}`;
}

function updateTimeDisplay() {
    if (!audio || !audio.duration) return;

    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
}

function updateLyricsFrame() {

    if (!audio || !audio.duration) {
        animationId = requestAnimationFrame(updateLyricsFrame);
        return;
    }

    const currentTimeRaw = audio.currentTime;
    const currentTime = currentTimeRaw - delayStart;

    // SYNC VIDEO
    if (bgVideo && Math.abs(bgVideo.currentTime - currentTimeRaw) > 0.3) {
        bgVideo.currentTime = currentTimeRaw;
    }

    // UPDATE SLIDER
    if (!progressBar.dragging) {
        progressBar.value = (currentTimeRaw / audio.duration) * 100;
    }

    updateTimeDisplay();

    let activeLine = null;

    flatWords.forEach((wordObj, i) => {

        const nextTime = flatWords[i + 1]
            ? flatWords[i + 1].time
            : wordObj.time + 2;

        const wordDuration = Math.max(nextTime - wordObj.time, 0.1);
        const elapsed = currentTime - wordObj.time;

        let progress = 0;

        if (currentTime >= nextTime || audio.ended) {
            progress = 1;
        } else if (elapsed > 0) {
            progress = Math.min(elapsed / wordDuration, 1);
        }

        if (currentTime >= wordObj.time) {
            activeLine = wordObj.line;
            wordObj.element.style.setProperty("--progress", (progress * 100) + "%");
        } else {
            wordObj.element.style.setProperty("--progress", "0%");
        }

    });

    document.querySelectorAll(".lyric-line").forEach(line => {
    line.style.cursor = "pointer"; // visually clickable
});

    if (activeLine) {

        activeLine.classList.add("active-line");

        if (currentActiveLine !== activeLine) {

            currentActiveLine = activeLine;

            activeLine.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

        }
    }

    animationId = requestAnimationFrame(updateLyricsFrame);
}

function startAnimation() {
    if (animationId) cancelAnimationFrame(animationId);
    updateLyricsFrame();
}

function stopAnimation() {
    if (animationId) cancelAnimationFrame(animationId);
}

audio.addEventListener("play", startAnimation);
audio.addEventListener("pause", stopAnimation);
audio.addEventListener("ended", stopAnimation);

    function setSpeed(speed) {
    if (!audio) return;

    audio.playbackRate = speed;

    document.querySelectorAll(".speed-btn").forEach(btn => {
        btn.classList.remove("active-speed");
        if (btn.textContent.includes(speed)) {
            btn.classList.add("active-speed");
        }
    });
    
}
progressBar.addEventListener("input", () => {
    if (!audio.duration) return;
    progressBar.dragging = true;

    // stop animation while dragging
    stopAnimation();
    const seekTo = (progressBar.value / 100) * audio.duration;
    audio.currentTime = seekTo;
    if (bgVideo) {
        bgVideo.currentTime = seekTo;
    }

});

progressBar.addEventListener("change", () => {
    progressBar.dragging = false;
    forceUpdateAfterSeek();
    if (!audio.paused) {
        startAnimation();
    }

});
function forceUpdateAfterSeek() {
    const currentTime = audio.currentTime - delayStart;
    let activeLine = null;
    flatWords.forEach((wordObj, i) => {

        const nextTime = flatWords[i + 1]
            ? flatWords[i + 1].time
            : audio.duration;

        const wordDuration = Math.max(nextTime - wordObj.time, 0.05);
        const elapsed = currentTime - wordObj.time;

        let progress = 0;

        if (elapsed > 0) {
            progress = Math.min(elapsed / wordDuration, 1);
        }

        if (currentTime >= wordObj.time) {
            activeLine = wordObj.line;

            wordObj.element.style.setProperty(
                "--progress",
                (progress * 100) + "%"
            );
        } else {
            wordObj.element.style.setProperty("--progress", "0%");
        }
    });

    document.querySelectorAll(".lyric-line").forEach(line => {
        line.classList.remove("active-line");
    });

    if (activeLine) {

        activeLine.classList.add("active-line");

        
        currentActiveLine = activeLine;

        activeLine.scrollIntoView({
            behavior: "auto",
            block: "center"
        });
    }

    updateTimeDisplay();
}
    }



// DARK MODE LOGIC
function toggleDarkMode() {
    const html = document.documentElement;
    const body = document.getElementById("mainBody");
    const darkIcon = document.getElementById('theme-icon-dark');
    const lightIcon = document.getElementById('theme-icon-light');

    // 1. Toggle the 'dark' 
    html.classList.toggle("dark");
    const isDark = html.classList.contains("dark");

    // 2. Update the background image
    if (body) {
    }

    // 3. Update the Icons
    if (darkIcon && lightIcon) {
        darkIcon.classList.toggle('hidden', !isDark);
        lightIcon.classList.toggle('hidden', isDark);
    }

    // 4. Save preference
    localStorage.setItem('theme', isDark ? 'dark' : 'light');

    
}

  document.addEventListener("DOMContentLoaded", () => {
    const html = document.documentElement;
    const body = document.getElementById("mainBody");
    const darkIcon = document.getElementById('theme-icon-dark');
    const lightIcon = document.getElementById('theme-icon-light');

    const savedTheme = localStorage.getItem('theme');

    if (savedTheme === 'dark') {
        html.classList.add('dark');
        darkIcon.classList.remove('hidden');
        lightIcon.classList.add('hidden');
    } else {
        html.classList.remove('dark');
        darkIcon.classList.add('hidden');
        lightIcon.classList.remove('hidden');
    }
});
