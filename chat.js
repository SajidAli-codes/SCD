function toggleChat() {
    const body = document.getElementById("chatBody");
    body.style.display = body.style.display === "none" ? "block" : "none";
}

async function loadMessages() {
    const res = await fetch("/messages");
    const msgs = await res.json();

    const box = document.getElementById("chatMessages");
    box.innerHTML = "";

    msgs.forEach(m => {
        if (m.sender === "bot" || m.sender === "admin" || m.sender === "user") {
            const line = document.createElement("div");
            line.className = "message " + m.sender;
            line.innerHTML = `<b>${m.sender}:</b> ${m.message}`;
            box.appendChild(line);
        }
    });

    box.scrollTop = box.scrollHeight;
}

async function sendMessage() {
    const username = document.getElementById("chatUser").value || "Guest";
    const text = document.getElementById("chatInput").value;

    if (!text) return;

    await fetch("/send", {
        method: "POST",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({username: username, message: text})
    });

    document.getElementById("chatInput").value = "";

    loadMessages();
}

document.getElementById("sendBtn").addEventListener("click", sendMessage);

setInterval(loadMessages, 2000);
loadMessages();
