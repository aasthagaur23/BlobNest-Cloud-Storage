// ================= LOGIN =================
const blobServiceSasUrl = "https://blobnestaastha01.blob.core.windows.net/?sv=2026-02-06&ss=b&srt=sco&sp=rwdlc&se=2026-07-12T01:12:00Z&st=2026-07-11T16:57:00Z&spr=https&sig=NCJQE3VTayidWDKqGrxZHlpfmawrgXkRnHPNn4oMkp4%3D";
const containerName = "uploads";
const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {

    loginBtn.addEventListener("click", function () {

        const email = document.getElementById("email").value;
        const password = document.getElementById("password").value;
        const errorMessage = document.getElementById("errorMessage");

        if (email === "" || password === "") {

            errorMessage.innerHTML = "Please enter email and password";
            errorMessage.style.color = "red";

        } else {

            window.location.href = "dashboard.html";

        }

    });

}
// ================= Upload =================





// ================= DASHBOARD =================

const uploadBtn = document.getElementById("uploadBtn");
const fileInput = document.getElementById("fileInput");
const fileTable = document.getElementById("fileTable");
const totalFiles = document.getElementById("totalFiles");
const storageUsed = document.getElementById("storageUsed");
const searchInput = document.getElementById("searchInput");
const logoutBtn = document.getElementById("logoutBtn");



// ================= Upload =================

if (uploadBtn) {

    uploadBtn.addEventListener("click", function () {

        fileInput.click();

    });


    fileInput.addEventListener("change", function () {

        const file = fileInput.files[0];
const formData = new FormData();
formData.append("file", file);

fetch("http://localhost:3000/upload", {
    method: "POST",
    body: formData
})
.then(response => response.json())
.then(data => {
    console.log(data);
    alert("File uploaded to Azure successfully!");
})
.catch(error => {
    console.error(error);
    alert("Upload failed!");
});
        if (file) {

            const row = fileTable.insertRow(-1);

            
// File Icon + Name

let icon = "📁";

const ext = file.name.split(".").pop().toLowerCase();

if (ext === "pdf") {
    icon = "📄";
}
else if (ext === "png" || ext === "jpg" || ext === "jpeg") {
    icon = "🖼";
}
else if (ext === "doc" || ext === "docx") {
    icon = "📝";
}
else if (ext === "ppt" || ext === "pptx") {
    icon = "📊";
}
else if (ext === "xls" || ext === "xlsx") {
    icon = "📈";
}
else if (ext === "zip" || ext === "rar") {
    icon = "🗜";
}
else if (ext === "mp4") {
    icon = "🎥";
}
else if (ext === "mp3") {
    icon = "🎵";
}

row.insertCell(0).innerHTML = `${icon} ${file.name}`;
            row.insertCell(1).innerHTML =
                (file.size / 1024 / 1024).toFixed(2) + " MB";

            row.insertCell(2).innerHTML =
                file.name.split(".").pop().toUpperCase();

            const today = new Date().toLocaleDateString();

            row.insertCell(3).innerHTML = today;

            row.insertCell(4).innerHTML =
                `<button onclick="deleteFile(this)">Delete</button>`;

            updateCounter();
            updateStorage();

            fileInput.value = "";

        }

    });

}



// ================= Delete =================

function deleteFile(button) {

    const row = button.parentElement.parentElement;

    row.remove();

    updateCounter();
    updateStorage();

}



// ================= Counter =================

function updateCounter() {

    if (totalFiles) {

        totalFiles.innerHTML = fileTable.rows.length - 1;

    }

}



// ================= Storage Used =================

function updateStorage() {

    if (!storageUsed) return;

    let total = 0;

    const rows = fileTable.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {

        const size = rows[i].cells[1].innerHTML;

        total += parseFloat(size);

    }

    storageUsed.innerHTML = total.toFixed(2) + " MB";

}



// ================= Search =================

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        const filter = searchInput.value.toLowerCase();

        const rows = fileTable.getElementsByTagName("tr");

        for (let i = 1; i < rows.length; i++) {

            const firstCell = rows[i].getElementsByTagName("td")[0];

            if (firstCell) {

                const text = firstCell.textContent.toLowerCase();

                if (text.includes(filter)) {

                    rows[i].style.display = "";

                } else {

                    rows[i].style.display = "none";

                }

            }

        }

    });

}



// ================= Logout =================

if (logoutBtn) {

    logoutBtn.addEventListener("click", function () {

        window.location.href = "index.html";

    });

}



// ================= Start =================

if (fileTable) {

    updateCounter();
    updateStorage();

}