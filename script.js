
function addLoad() {
    const row = `
    <tr>
        <td><input type="text" placeholder="Equipment"></td>
        <td><input type="number" step="0.01"></td>
        <td><input type="number" step="0.1" value="1"></td>
    </tr>`;
    document.getElementById("loadTable").insertAdjacentHTML("beforeend", row);
}

function calculateLoad() {
    const rows = document.querySelectorAll("#loadTable tr");
    let totalLoad = 0;

    rows.forEach(row => {
        const load = Number(row.cells[1].querySelector("input").value);
        const df = Number(row.cells[2].querySelector("input").value);
        if (load > 0 && df > 0) {
            totalLoad += load * df;
        }
    });

    document.getElementById("load").value = totalLoad.toFixed(2);
    const res = document.getElementById("loadResult");
    res.style.display = "block";
    res.innerHTML = `<strong>Total Connected Load:</strong> ${totalLoad.toFixed(2)} kW`;
}

function calculateCable() {
    const load = Number(document.getElementById("load").value);
    const phase = document.getElementById("phase").value;
    const pf = Number(document.getElementById("pf").value);
    const length = Number(document.getElementById("length").value);

    let voltage = phase === "single" ? 230 : 415;
    let current = phase === "single"
        ? (load * 1000) / (voltage * pf)
        : (load * 1000) / (Math.sqrt(3) * voltage * pf);

    current = current.toFixed(2);

    let cable;
    if (current <= 16) cable = "2.5 sqmm";
    else if (current <= 25) cable = "4 sqmm";
    else if (current <= 32) cable = "6 sqmm";
    else if (current <= 40) cable = "10 sqmm";
    else if (current <= 63) cable = "16 sqmm";
    else if (current <= 80) cable = "25 sqmm";
    else cable = "35 sqmm & above";

    let vd = ((current * length) / 1000).toFixed(2);

    document.getElementById("current").innerText = current;
    document.getElementById("cable").innerText = cable;
    document.getElementById("vd").innerText = vd;
    document.getElementById("resultBox").style.display = "block";
}

