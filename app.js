// app.js

const API = "http://127.0.0.1:8000";

// CREATE
async function createStudent() {
  const data = {
    id: document.getElementById("id").value,
    name: document.getElementById("name").value,
    course: document.getElementById("course").value
  };

  await fetch(`${API}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });

  alert("Student Created!");
}

// GET
async function getStudents() {
  const res = await fetch(`${API}/students`);
  const data = await res.json();

  let output = "";
  data.forEach(s => {
    output += `<p>${s.id} - ${s.name} (${s.course})</p>`;
  });

  document.getElementById("output").innerHTML = output;
}