const relaciones = [[0,1,"rel1"], [0,2,"rel2"], [2,3,"rel3"], [2,4,"rel4"], [1,5,"rel5"]];

function actualizarPos() {
    for (const relacion of relaciones) {
        const inicio = $(document.getElementById(`${relacion[0]}`));
        const final = $(document.getElementById(`${relacion[1]}`));
        const rel = document.getElementById(`${relacion[2]}`)

        let pos1 = inicio.position();
        let pos2 = final.position();

        rel.setAttribute("x1", pos1.left + inicio.outerWidth() / 2);
        rel.setAttribute("y1", pos1.top + inicio.outerHeight() / 2);

        rel.setAttribute("x2", pos2.left + final.outerWidth() / 2);
        rel.setAttribute("y2", pos2.top + final.outerHeight() / 2);

    }
    
}
function inicializarPos() {
    for (const relacion of relaciones) {

        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        const rel = document.createElementNS("http://www.w3.org/2000/svg", "line");
        rel.id = `${relacion[2]}`;

        svg.appendChild(rel)
        document.body.appendChild(svg);
        
        
    }
    actualizarPos();
}

inicializarPos();

for (let i=0; i<=5; i++)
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

        e.preventDefault();
        
        mouseX = e.clientX + offsetX;
        mouseY = e.clientY + offsetY;

        nodoPrueba.style.left = mouseX + "px";
        nodoPrueba.style.top = mouseY + "px";

        actualizarPos();
    })

    document.addEventListener("mouseup", function() {
        agarrado = false
    })}

