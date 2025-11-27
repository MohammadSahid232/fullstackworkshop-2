// Select button & paragraph
const button = document.getElementById('btn');
const display = document.getElementById('display');

// Add event listener
button.addEventListener('click', function () {
    display.innerText = "Button clicked!";
    display.style.color = "blue";
});

// Heading hover
document.getElementById('heading').addEventListener('mouseover', function () {
    document.getElementById('heading').style.color = "red";
});

// Duplicate (kept as you wrote)
document.getElementById('heading').addEventListener('mouseover', function () {
    document.getElementById('heading').style.color = "red";
});

// Input event
const input = document.getElementById('name');
const contactform = document.getElementById('contact-form');
const message = document.getElementById('message');

input.addEventListener('input', function () {
    document.getElementById('display').innerText = input.value;
});

// Form submission
contactform.addEventListener('submit', function (e) {
    e.preventDefault();

    if (input.value) {
        message.innerText = "Your form was submitted";
        message.style.color = "blue";
    } else {
        message.innerText = "Please enter a name first";
        message.style.color = "green";
    }
});
document.getElementById("darkModeToggle").onclick = function () {
    document.body.classList.toggle("dark");
};
