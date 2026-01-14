const socket = io();

function sendMsg() {
    const msg = document.getElementById("msg").value;
    socket.emit("message", msg);
    document.getElementById("msg").value = "";
}

socket.on("message", (msg) => {
    const messages = document.getElementById("messages");
    messages.innerHTML += `<p>${msg}</p>`;
});
