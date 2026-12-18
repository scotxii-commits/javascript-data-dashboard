const DATA = [
  {month:"Jan",category:"Coffee",orders:42,revenue:1260},{month:"Jan",category:"Tea",orders:18,revenue:360},
  {month:"Feb",category:"Coffee",orders:51,revenue:1530},{month:"Feb",category:"Accessories",orders:12,revenue:480},
  {month:"Mar",category:"Coffee",orders:64,revenue:1920},{month:"Mar",category:"Tea",orders:25,revenue:500},
  {month:"Apr",category:"Accessories",orders:20,revenue:800},{month:"Apr",category:"Coffee",orders:58,revenue:1740},
  {month:"May",category:"Tea",orders:31,revenue:620},{month:"May",category:"Accessories",orders:17,revenue:680},
  {month:"Jun",category:"Coffee",orders:73,revenue:2190},{month:"Jun",category:"Tea",orders:29,revenue:580}
];
const $ = id => document.querySelector(id);
const money = value => `$${value.toLocaleString(undefined,{maximumFractionDigits:0})}`;

function fillSelect(id, values) {
  values.forEach(value => {
    const option = document.createElement("option");
    option.value = option.textContent = value;
    $(id).append(option);
  });
}

function filtered() {
  return DATA.filter(row =>
    ($("#category").value === "all" || row.category === $("#category").value) &&
    ($("#month").value === "all" || row.month === $("#month").value));
}

function drawChart(rows) {
  const canvas = $("#chart"), ctx = canvas.getContext("2d");
  const byMonth = {};
  rows.forEach(row => byMonth[row.month] = (byMonth[row.month] || 0) + row.revenue);
  const entries = Object.entries(byMonth);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if (!entries.length) { ctx.fillText("No data for this filter", 30, 50); return; }
  const max = Math.max(...entries.map(([,value]) => value));
  const barWidth = Math.min(90, (canvas.width - 80) / entries.length - 18);
  entries.forEach(([month,value], index) => {
    const height = (value / max) * 260;
    const x = 45 + index * ((canvas.width - 80) / entries.length);
    const y = 310 - height;
    ctx.fillStyle = "#7b2d43"; ctx.fillRect(x,y,barWidth,height);
    ctx.fillStyle = "#17202a"; ctx.font = "16px system-ui";
    ctx.fillText(month, x, 338); ctx.fillText(money(value), x, y - 8);
  });
}

function render() {
  const rows = filtered();
  const revenue = rows.reduce((sum,row) => sum + row.revenue, 0);
  const orders = rows.reduce((sum,row) => sum + row.orders, 0);
  const byCategory = {};
  rows.forEach(row => byCategory[row.category] = (byCategory[row.category] || 0) + row.revenue);
  $("#revenue").textContent = money(revenue);
  $("#orders").textContent = orders;
  $("#average").textContent = orders ? money(revenue / orders) : "$0";
  $("#top").textContent = Object.entries(byCategory).sort((a,b) => b[1]-a[1])[0]?.[0] || "—";
  $("#rows").innerHTML = rows.map(row => `<tr><td>${row.month}</td><td>${row.category}</td><td>${row.orders}</td><td>${money(row.revenue)}</td></tr>`).join("");
  drawChart(rows);
}

fillSelect("#category", [...new Set(DATA.map(row => row.category))]);
fillSelect("#month", [...new Set(DATA.map(row => row.month))]);
$("#category").addEventListener("change", render);
$("#month").addEventListener("change", render);
render();
