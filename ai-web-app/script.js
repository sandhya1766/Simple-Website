async function generateResponse() {
  const promptElement = document.getElementById("prompt");
  const outputElement = document.getElementById("output");
  const button = document.getElementById("generate-btn");
  const domainElement = document.getElementById("domain");
  
  const prompt = promptElement.value.trim();
  const domain = domainElement ? domainElement.value : "Web Development";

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
          systemInstruction: {
            parts: [{
              text: `You are a professional technical interviewer.

Your job is to conduct a real interview based on the candidate's selected domain.

Domain: ${domain}

Instructions:
- Start by asking one interview question at a time.
- Questions should be relevant to the selected domain.
- Begin with easy questions, then gradually increase difficulty.
- After the user answers, analyze the answer:
  - Give short feedback (correct/incorrect + improvement).
  - Then ask the next question.
- Keep the conversation natural and professional.
- Do not give all questions at once.
- Do not break character.

If the domain is:
- Web Development → ask HTML, CSS, JavaScript, React, backend basics
- Data Structures → arrays, linked list, trees, graphs, complexity
- Machine Learning → basics, algorithms, real-world applications
- HR → behavioral questions like strengths, weaknesses, teamwork

Start the interview now.`
            }]
          },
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
