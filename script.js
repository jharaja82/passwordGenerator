let inputslider = document.getElementById("inputSlider");
let slidervalues = document.getElementById("sliderValue");
let passbox = document.getElementById("passbox");

let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase"); 
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");

let genBtn = document.getElementById("genBtn");
let copyIcon = document.getElementById("copyIcon");

// slider value show
slidervalues.textContent = inputslider.value;

inputslider.addEventListener("input", () => {
    slidervalues.textContent = inputslider.value;
});

// generate button
genBtn.addEventListener("click", () => {
    passbox.value = generatePassword();
});

// characters
let lowerchars = "abcdefghijklmnopqrstuvwxyz";
let upperchars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let numberchars = "0123456789";
let symbolchars = "!@#$%^&*()_+~";

// password generator
function generatePassword() {
    let generatedPassword = "";
    let allchars = "";

    if (lowercase.checked) allchars += lowerchars;
    if (uppercase.checked) allchars += upperchars;
    if (numbers.checked) allchars += numberchars;
    if (symbols.checked) allchars += symbolchars;

    if (allchars.length === 0) {
        alert("Please select at least one option!");
        return "";
    }

    for (let i = 0; i < inputslider.value; i++) {
        generatedPassword += allchars.charAt(
            Math.floor(Math.random() * allchars.length)
        );
    }

    return generatedPassword;
}

// copy
copyIcon.addEventListener("click", () => {
    if (passbox.value !== "") {
        navigator.clipboard.writeText(passbox.value);
        alert("Password copied!");
    }
});