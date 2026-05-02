const pianoKeys = document.querySelectorAll(".piano-keys .key"),
volumeSlider = document.querySelector(".volume-slider input"),
keysCheckbox = document.querySelector(".keys-checkbox input"),
melodySelect = document.querySelector(".melody-select"),
playMelodyBtn = document.querySelector(".play-melody-btn");

const melodies = {
    twinkle: ['a', 'a', 'g', 'g', 'h', 'h', 'g', '', 'f', 'f', 'd', 'd', 's', 's', 'a'],
    birthday: ['a', 'a', 's', 'a', 'f', 'd', '', 'a', 'a', 's', 'a', 'g', 'f'],
    jingle: ['d', 'd', 'd', '', 'd', 'd', 'd', '', 'd', 'g', 'a', 's', 'd']
};
let isPlayingMelody = false;
 
let allKeys = [],
audio = new Audio(`tunes/a.wav`); // by default, audio src is "a" tune

const playTune = (key) => {
    audio.src = `tunes/${key}.wav`; // passing audio src based on key pressed 
    audio.play(); // playing audio

    const clickedKey = document.querySelector(`[data-key="${key}"]`); // getting clicked key element
    clickedKey.classList.add("active"); // adding active class to the clicked key element
    setTimeout(() => { // removing active class after 150 ms from the clicked key element
        clickedKey.classList.remove("active");
    }, 150);
}

pianoKeys.forEach(key => {
    allKeys.push(key.dataset.key); // adding data-key value to the allKeys array
    // calling playTune function with passing data-key value as an argument
    key.addEventListener("click", () => playTune(key.dataset.key));
});

const handleVolume = (e) => {
    audio.volume = e.target.value; // passing the range slider value as an audio volume
}

const showHideKeys = () => {
    // toggling hide class from each key on the checkbox click
    pianoKeys.forEach(key => key.classList.toggle("hide"));
}

const pressedKey = (e) => {
    // if the pressed key is in the allKeys array, only call the playTune function
    if(allKeys.includes(e.key)) playTune(e.key);
}

const playMelody = () => {
    const selectedMelody = melodySelect.value;
    if(!selectedMelody || isPlayingMelody) return;
    
    isPlayingMelody = true;
    playMelodyBtn.innerText = "Reproduciendo...";
    const notes = melodies[selectedMelody];
    let currentNote = 0;
    
    const interval = setInterval(() => {
        if(currentNote >= notes.length) {
            clearInterval(interval);
            isPlayingMelody = false;
            playMelodyBtn.innerText = "Reproducir Automático";
            return;
        }
        
        const key = notes[currentNote];
        if(key) {
            playTune(key);
        }
        currentNote++;
    }, 400);
};

playMelodyBtn.addEventListener("click", playMelody);
keysCheckbox.addEventListener("click", showHideKeys);
volumeSlider.addEventListener("input", handleVolume);
document.addEventListener("keydown", pressedKey);