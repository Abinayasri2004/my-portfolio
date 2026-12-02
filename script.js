// Get the dark mode button and the HTML root element
var modeBtn = document.getElementById("modeBtn");
var root = document.documentElement;

// Check whether dark mode is currently active
function isDark() {
    var theme = root.getAttribute("data-theme");

    if (theme) {
        return theme === "dark";
    }

    return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

// Change the button text based on the current theme
function setLabel() {
    if (isDark()) {
        modeBtn.textContent = "Light mode";
    } else {
        modeBtn.textContent = "Dark mode";
    }
}

// Add click event to switch between dark mode and light mode
modeBtn.addEventListener("click", function () {
    if (isDark()) {
        root.setAttribute("data-theme", "light");
    } else {
        root.setAttribute("data-theme", "dark");
    }

    setLabel();
});

// Set the correct button text when the page loads
setLabel();


// Back to top button
var upBtn = document.getElementById("upBtn");

// Show the button after scrolling down
window.addEventListener("scroll", function () {
    if (window.scrollY >= 300) {
        upBtn.hidden = false;
    } else {
        upBtn.hidden = true;
    }
});

// Scroll to the top when the button is clicked
upBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// Display the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();
