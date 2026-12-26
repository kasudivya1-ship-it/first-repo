const $ = (id) => document.getElementById(id);

function renderRecent(items) {
  $("recent").innerHTML = items.map(value => {
    const cls = value === "W" ? "wicket" : ["4", "6"].includes(value) ? "boundary" : "";
    return `<span class="ball ${cls}">${value}</span>`;
  }).join("");
}

async function loadMatch() {
  const response = await fetch("/api/match");
  const data = await response.json();
  $("team1").textContent = data.team1;
  $("team2").textContent = data.team2;
  $("score").textContent = data.score;
  $("overs").textContent = `${data.overs} overs`;
  $("status").textContent = data.status;
  $("target").textContent = data.target;
  $("format").textContent = data.format;
  $("venue").textContent = data.venue;
  $("innings").textContent = data.innings;
  $("batter1").textContent = data.batter1.name;
  $("batter1score").innerHTML = `${data.batter1.runs} <small>(${data.batter1.balls})</small>`;
  $("batter2").textContent = data.batter2.name;
  $("batter2score").innerHTML = `${data.batter2.runs} <small>(${data.batter2.balls})</small>`;
  $("bowler").textContent = data.bowler.name;
  $("bowlerscore").textContent = `${data.bowler.overs} - ${data.bowler.runs} - ${data.bowler.wickets}`;
  renderRecent(data.recent);
}

async function loadInsights() {
  const response = await fetch("/api/insights");
  const data = await response.json();
  $("probability").textContent = `${data.win_probability}%`;
  $("probability-bar").style.width = `${data.win_probability}%`;
  $("summary").textContent = data.summary;
  $("crr").textContent = data.current_run_rate;
  $("rrr").textContent = data.required_run_rate;
  $("needed").textContent = data.runs_needed;
  $("note").textContent = data.note;
}

$("update-btn").addEventListener("click", async () => {
  const button = $("update-btn");
  button.disabled = true;
  button.textContent = "Updating...";
  try {
    const response = await fetch("/api/demo-update", { method: "POST" });
    const data = await response.json();
    await loadMatch();
    await loadInsights();
    button.textContent = `Updated: ${data.outcome}`;
  } catch (error) {
    button.textContent = "Update failed";
  }
  setTimeout(() => {
    button.disabled = false;
    button.innerHTML = 'Simulate next ball <span>→</span>';
  }, 1100);
});

loadMatch();
loadInsights();
