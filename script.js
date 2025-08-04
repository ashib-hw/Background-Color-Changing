const boxes = document.querySelectorAll(".box");
const body = document.querySelector("body");

body.addEventListener("mouseenter",function(){
    body.style.backgroundColor = "#f1819dff";
})
body.addEventListener("mouseleave",function(){
    body.style.backgroundColor = "white";
})

// Random color generator
function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

setInterval(() => {
    boxes.forEach(box => {
        box.style.backgroundColor = getRandomColor();
    });
}, 1500);

boxes.forEach(box => {
    box.addEventListener("click", () => {
        body.style.backgroundColor = box.style.backgroundColor;
    });
});
