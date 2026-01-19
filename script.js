// ===== Popup Toggle =====
function togglePopup() {
    document.getElementById('profilePopup').classList.toggle('active');
}

// ===== Terminal Commands =====
let tempVal = 22, humVal = 45;

function handleCommand() {
    const input = document.getElementById('botInput');
    const terminal = document.getElementById('terminal');
    if (!input.value.trim()) return;
    const command = input.value.trim().toUpperCase();
    terminal.innerHTML += `<p>> ${command}</p>`;

    if(command==='STATUS'){
        terminal.innerHTML += `<p>> Temp: ${tempVal}°C, Hum: ${humVal}%</p>`;
    } else if(command==='LIGHT'){
        terminal.innerHTML += `<p>> LED toggled</p>`;
    } else if(command==='FAN'){
        terminal.innerHTML += `<p>> Fan toggled</p>`;
    } else {
        terminal.innerHTML += `<p>> Unknown command</p>`;
    }

    terminal.scrollTop = terminal.scrollHeight;
    input.value='';
}

function sendCommand(cmd){
    const terminal = document.getElementById('terminal');
    terminal.innerHTML += `<p>> ${cmd} executed</p>`;
    terminal.scrollTop = terminal.scrollHeight;
}

// ===== Sensor Simulation =====
function updateGauges(){
    tempVal = (20 + Math.random()*10).toFixed(1);
    humVal = (40 + Math.random()*20).toFixed(0);
    document.getElementById('temp-val').textContent = tempVal+'°C';
    document.getElementById('hum-val').textContent = humVal+'%';
}

// ===== Chart.js Live =====
const ctx = document.getElementById('liveChart').getContext('2d');
const liveChart = new Chart(ctx, {
    type:'line',
    data:{ labels:[], datasets:[
        {label:'Temperature (°C)', data:[], borderColor:'red', fill:false},
        {label:'Humidity (%)', data:[], borderColor:'blue', fill:false}
    ]},
    options:{ responsive:true, animation:false, scales:{ x:{ title:{display:true,text:'Time'} }, y:{ beginAtZero:true } } }
});
function updateChart(){
    const now = new Date();
    const timeLabel = now.getHours()+':'+now.getMinutes()+':'+now.getSeconds();
    if(liveChart.data.labels.length>20){
        liveChart.data.labels.shift();
        liveChart.data.datasets[0].data.shift();
        liveChart.data.datasets[1].data.shift();
    }
    liveChart.data.labels.push(timeLabel);
    liveChart.data.datasets[0].data.push(tempVal);
    liveChart.data.datasets[1].data.push(humVal);
    liveChart.update();
}

// ===== Wi-Fi / Bluetooth Simulation =====
function connectWiFi(){
    const status = document.getElementById('connectionStatus');
    status.textContent="📶 Connecting to Wi-Fi...";
    status.style.color="orange";
    setTimeout(()=>{ status.textContent="✅ Wi-Fi Connected!"; status.style.color="green"; },2000);
}
function connectBluetooth(){
    const status = document.getElementById('connectionStatus');
    status.textContent="🔵 Connecting Bluetooth...";
    status.style.color="orange";
    setTimeout(()=>{ status.textContent="✅ Bluetooth Connected!"; status.style.color="blue"; },2000);
}

// ===== Live Update =====
setInterval(()=>{ updateGauges(); updateChart(); },2000);
