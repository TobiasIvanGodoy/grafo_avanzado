
for (let i=0; i<=1; i++)
    {    
    const nodoPrueba = document.getElementById(`${i}`);

    let offsetX = 0;
    let offsetY = 0;
    let mouseX = 0;
    let mouseY = 0;
    let agarrado = false;

    nodoPrueba.addEventListener("mousedown", (e) => {
        agarrado = true;
        offsetX = nodoPrueba.offsetLeft - e.clientX;
        offsetY = nodoPrueba.offsetTop - e.clientY;
    });

    document.addEventListener("mousemove", (e) => {
        if (!agarrado) return;

        e.preventDefault;
        
        mouseX = e.clientX + offsetX;
        mouseY = e.clientY + offsetY;

        nodoPrueba.style.left = mouseX + "px";
        nodoPrueba.style.top = mouseY + "px";
    })

    document.addEventListener("mouseup", function() {
        agarrado = false
    })}