let cookies = 0;

const cookieGetter = document.getElementById("cookie-getter");
const cookieDisplay = document.getElementById("cookie-display");

cookieGetter.addEventListener("click", () => {
    cookies++;

    if (cookies < 0) {
        cookieDisplay.textcontent = `How on earth did you get negative cookies? I mean, I guess rules are rules and you have ${cookies} cookies...`;
    } else if (cookies == 0) {
        cookieDisplay.textContent = "You really don't want a cookie...? You have none...";
    } else if (cookies == 1) {
        cookieDisplay.textContent = "Now we're talking! You got a cookie! Only one, though.";
    } else if (cookies <= 10) {
        cookieDisplay.textContent = `You've got ${cookies} cookies... Ain't that nice?`;
    } else {
        cookieDisplay.textContent = `Alright, hold your horses, there. You have ${cookies} cookies. By my calculations, that is ${cookies - 10} too many. How about a nice refreshing carrot?`;
    }
});
