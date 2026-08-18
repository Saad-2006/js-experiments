const main = document.querySelector(".main");
const cursor = document.querySelector(".abcd");

// Updates the custom cursor's position to match the mouse coordinates
main.addEventListener("mousemove", function(details) {
    cursor.style.left = details.clientX + "px";
    cursor.style.top = details.clientY + "px";
});