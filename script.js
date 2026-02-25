let logos = [];
let showNames = false;

async function loadLogos() {
    try {
        const response = await fetch("logos/logos.json");
        logos = await response.json();
        populateGrid();
    } catch (error) {
        console.error("Error loading logos:", error);
    }
}

function shuffle(array) {
    return array.sort(() => 0.5 - Math.random());
}

function populateGrid() {
    if (logos.length < 24) {
        alert("Add at least 24 logo files to /logos folder.");
        return;
    }

    const grid = document.getElementById("bingo-grid");
    grid.innerHTML = "";

    const shuffled = shuffle([...logos]).slice(0, 24);
    shuffled.splice(12, 0, "FREE SPACE");

    shuffled.forEach(fileName => {
        const cell = document.createElement("div");
        cell.className = "cell";

        if (fileName === "FREE SPACE") {
            cell.innerHTML = "<strong>FREE SPACE</strong>";
            cell.classList.add("marked");
        } else {
            const clubName = fileName.replace(/\.[^/.]+$/, "");

            const img = document.createElement("img");
            img.src = `logos/${fileName}`;
            img.alt = clubName;

            const name = document.createElement("div");
            name.className = "logo-name";
            name.innerText = clubName;
            if (showNames) name.style.display = "block";

            cell.appendChild(img);
            cell.appendChild(name);
        }

        cell.addEventListener("click", () => {
            cell.classList.toggle("marked");
            checkBingo();
        });

        grid.appendChild(cell);
    });
}

function toggleNames() {
    showNames = !showNames;
    document.querySelectorAll(".logo-name").forEach(el =>
        el.style.display = showNames ? "block" : "none"
    );
}

function toggleDarkMode() {
    document.body.classList.toggle("dark");
}

function checkBingo() {
    const cells = Array.from(document.querySelectorAll(".cell"));
    const winPatterns = [
        [0,1,2,3,4],[5,6,7,8,9],[10,11,12,13,14],
        [15,16,17,18,19],[20,21,22,23,24],
        [0,5,10,15,20],[1,6,11,16,21],
        [2,7,12,17,22],[3,8,13,18,23],[4,9,14,19,24],
        [0,6,12,18,24],[4,8,12,16,20]
    ];

    winPatterns.forEach(pattern => {
        if (pattern.every(i => cells[i].classList.contains("marked"))) {
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
        }
    });
}

async function downloadPDF() {
    const { jsPDF } = window.jspdf;
    const canvas = await html2canvas(document.querySelector(".grid"));
    const imgData = canvas.toDataURL("image/png");
    const pdf = new jsPDF();
    pdf.addImage(imgData, 'PNG', 10, 10, 190, 190);
    pdf.save("LogoBingo.pdf");
}

loadLogos();
