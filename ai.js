async function askAI() {
  const prompt = document.getElementById("prompt").value;

  const res = await fetch("https://student-ai-dashboard-backend.onrender.com/ai", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ prompt })
  });

  const data = await res.json();
  document.getElementById("response").innerText = data.response;
}