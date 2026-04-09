const chatBox = document.getElementById("chat-box");
const input = document.getElementById("command");
const sendBtn = document.getElementById("send-btn");
const voiceBtn = document.getElementById("voice-btn");

// Add message to chat
function addMessage(text, className) {
    const msg = document.createElement("div");
    msg.className = className;
    msg.innerText = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Show typing dots
function showTyping() {
    const typing = document.createElement("div");
    typing.className = "bot typing";
    typing.innerHTML = `<span></span><span></span><span></span>`;
    chatBox.appendChild(typing);
    chatBox.scrollTop = chatBox.scrollHeight;
    return typing;
}

// Send command
function sendCommand() {
    const cmd = input.value.trim();
    if (!cmd) return;

    addMessage(cmd, "user");
    input.value = "";

    const typingElem = showTyping();

    fetch("/command", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ command: cmd })
    })
    .then(res => res.json())
    .then(data => {
        typingElem.remove();
        addMessage(data.response, "bot");
        speak(data.response);
    });
}

// Voice input
function startVoice() {
    fetch("/voice")
        .then(res => res.json())
        .then(data => {
            const text = data.command || "";
            if (!text) return alert("Kuch suna nahi 😅");

            addMessage(text, "user");
            input.value = text;

            const typingElem = showTyping();

            fetch("/command", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ command: text })
            })
            .then(res => res.json())
            .then(data => {
                typingElem.remove();
                addMessage(data.response, "bot");
                speak(data.response);
            });
        })
        .catch(err => console.error(err));
}

// Speech synthesis
function speak(text) {
    const utter = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utter);
}

// Event listeners
sendBtn.addEventListener("click", sendCommand);
voiceBtn.addEventListener("click", startVoice);

// Enter key logic: Enter → send, Shift+Enter → new line
input.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendCommand();
    }
});
