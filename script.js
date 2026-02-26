const API_URL = "https://svgmaster-backend.onrender.com/"; // change later for hosting

async function generate() {

  const prompt = document.getElementById("prompt").value;

  if (!prompt) {
    alert("Enter something first!");
    return;
  }

  document.getElementById("result").innerHTML = "Generating...";

  try {

    const res = await fetch("https://svgmaster-backend.onrender.com/generate", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ prompt })
    });

    const data = await res.json();

    if (!data.svg) {
      throw new Error("No SVG returned");
    }

    document.getElementById("result").innerHTML = data.svg;

    const downloadBtn = document.getElementById("download");
    downloadBtn.style.display = "block";

    downloadBtn.onclick = () => {
      const blob = new Blob([data.svg], { type: "image/svg+xml" });
      const url = URL.createObjectURL(blob);

      const a = document.createElement("a");
      a.href = url;
      a.download = "design.svg";
      a.click();
    };

  } catch (err) {

    document.getElementById("result").innerHTML =
      "❌ Error: " + err.message;
  }
}