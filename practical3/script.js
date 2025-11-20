const handlesubmit = () => {
    const input = document.getElementById('chatText');
    const chatOutput = document.getElementById('chatOutput');
    const message = input.value.trim();
    if (message) {
        const msgDiv = document.createElement('div');
        msgDiv.textContent = message;
        msgDiv.style.background = "#e5e5e5";
        msgDiv.style.padding = "8px 12px";
        msgDiv.style.borderRadius = "8px";
        msgDiv.style.alignSelf = "flex-end";
        chatOutput.appendChild(msgDiv);
        input.value = "";
        chatOutput.scrollTop = chatOutput.scrollHeight;
    }
}
document.getElementById('chatText').addEventListener('keydown', function(e) {
    if (e.key === 'Enter') {
        if (e.shiftKey) {
            // Insert new line
            const start = this.selectionStart;
            const end = this.selectionEnd;
            this.value = this.value.substring(0, start) + "\n" + this.value.substring(end);
            this.selectionStart = this.selectionEnd = start + 1;
            e.preventDefault();
        } else {
            // Submit message
            handlesubmit();
            e.preventDefault();
        }
    }
});