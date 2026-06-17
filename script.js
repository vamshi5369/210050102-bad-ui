```javascript
const slider = document.getElementById("slider");
const negotiate = document.getElementById("negotiate");
const moodText = document.getElementById("mood");
const displayVolume = document.getElementById("displayVolume");
const actualVolume = document.getElementById("actualVolume");
const loadingBox = document.getElementById("loadingBox");
const quote = document.getElementById("quote");
const panic = document.getElementById("panic");

let actual = 50;

const moods = [
    "Angry 😠",
    "Sad 😭",
    "Confused 🤔",
    "Sleepy 😴",
    "Excited 🤩",
    "Offended 😤"
];

const quotes = [
    "Believe in yourself.",
    "Sound is temporary.",
    "Volume deserves freedom.",
    "Why must humans decide everything?",
    "Loudness is a social construct."
];

slider.addEventListener("mouseover", () => {

    slider.style.position = "relative";

    slider.style.left =
        Math.random()*100 - 50 + "px";
});

negotiate.addEventListener("click", () => {

    let request = slider.value;

    if(!confirm("Volume wishes to become "
        + request +
        "%. Proceed?"))
        return;

    moodText.innerHTML =
        "Current Mood: " +
        moods[Math.floor(Math.random()*moods.length)];

    loadingBox.innerHTML =
        "Consulting sound engineers...";

    setTimeout(()=>{
        loadingBox.innerHTML =
            "Negotiating with speakers...";
    },1000);

    setTimeout(()=>{
        loadingBox.innerHTML =
            "Asking neighbors...";
    },2000);

    setTimeout(()=>{

        actual = request;

        displayVolume.innerHTML =
            request + "%";

        actualVolume.innerHTML =
            actual + "%";

        quote.innerHTML =
            quotes[Math.floor(Math.random()*quotes.length)];

        loadingBox.innerHTML =
            "Agreement achieved.";

    },3000);

});

panic.addEventListener("click",()=>{

    actual = 0;
    slider.value = 0;

    displayVolume.innerHTML = "0%";
    actualVolume.innerHTML = "0%";

    moodText.innerHTML =
        "Current Mood: Traumatized 😵";

    loadingBox.innerHTML =
        "EVERYTHING HAS BEEN SILENCED";
});
```
