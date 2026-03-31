async function generateResponse() {
  const promptElement = document.getElementById("prompt");
  const outputElement = document.getElementById("output");
  const button = document.getElementById("generate-btn");
  
  const prompt = promptElement.value.trim();
  if (!prompt) return;

  // Added your provided API Key
  const API_KEY = "AIzaSyDdo3kL15OeNzQQkQaz9L-B4GXwGmZi7QI";

  // UI loading state
  const originalBtnText = button.innerHTML;
  button.innerHTML = '<span>Generating</span> <span class="loading"></span>';
  button.disabled = true;
  button.style.opacity = '0.7';
  outputElement.innerHTML = '';

  try {
    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + API_KEY,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [{ text: prompt }],
            },
          ],
        }),
      }
    );

    const data = await response.json();

    let output = "";
    if (data.candidates && data.candidates.length > 0) {
      output = data.candidates[0].content.parts[0].text;
    } else if (data.error) {
      output = "Error: " + data.error.message;
    } else {
      output = "An unexpected error occurred.";
    }

    outputElement.innerText = output;
  } catch (error) {
    outputElement.innerText = "Error connecting to AI: " + error.message;
  } finally {
    // Restore UI state
    button.innerHTML = originalBtnText;
    button.disabled = false;
    button.style.opacity = '1';
  }
}
