// Display persona info from login page
const params = new URLSearchParams(window.location.search);
const persona = params.get("persona");
const role = params.get("role");
const skills = params.get("skills");

document.addEventListener("DOMContentLoaded", () => {
  const userInfo = document.getElementById("userInfo");
  if (userInfo) {
    userInfo.innerHTML = `
      <p><strong>Persona:</strong> ${persona}</p>
      <p><strong>Role:</strong> ${role}</p>
      <p><strong>Skills:</strong> ${skills}</p>
    `;
  }

  // Handle AI recommendation
  const queryForm = document.getElementById("queryForm");
  const results = document.getElementById("results");
  const toolList = document.getElementById("toolList");

  queryForm?.addEventListener("submit", function (e) {
    e.preventDefault();
    const query = document.getElementById("query").value.toLowerCase();
    toolList.innerHTML = "";

    if (query.includes("write") || query.includes("content")) {
      toolList.innerHTML += `
        <li>
          <strong><a href="https://www.copy.ai" target="_blank">Copy.ai</a></strong> – Great for content writing
        </li>`;
    }

    if (query.includes("image") || query.includes("graphic")) {
      toolList.innerHTML += `
        <li>
          <strong><a href="https://www.canva.com/ai/" target="_blank">Canva AI</a></strong> – AI for graphics & images
        </li>`;
    }

    if (query.includes("code") || query.includes("program")) {
      toolList.innerHTML += `
        <li>
          <strong><a href="https://github.com/features/copilot" target="_blank">GitHub Copilot</a></strong> – AI coding assistant
        </li>`;
    }

    if (!toolList.innerHTML) {
      toolList.innerHTML = `<li>No matching tools found. Try rephrasing your query.</li>`;
    }

    results.style.display = "block";
  });
});
