function viewNote(noteName) {
    alert("You selected: " + noteName);
}

function uploadNote() {
    const fileInput = document.getElementById("noteFile");
    const message = document.getElementById("uploadMessage");

    if (fileInput.files.length === 0) {
        message.textContent = "Please select a notes file!";
        return;
    }

    message.textContent =
        "File selected: " + fileInput.files[0].name;
}
