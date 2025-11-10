const backendURL = "http://localhost:3000"; // серверийн IP-г энд сольж болно

// Файл илгээх
async function uploadFile() {
  const fileInput = document.getElementById("fileInput");
  const category = document.getElementById("categorySelect").value;
  const formData = new FormData();
  formData.append("file", fileInput.files[0]);
  formData.append("category", category);

  const res = await fetch(`${backendURL}/upload`, {
    method: "POST",
    body: formData,
  });
  const data = await res.json();
  if (data.success) {
    alert("Файл амжилттай хадгалагдлаа!");
    loadFiles();
  }
}

// Файлын жагсаалт ачаалах
async function loadFiles() {
  const res = await fetch(`${backendURL}/files`);
  const files = await res.json();
  const list = document.getElementById("fileList");
  list.innerHTML = "";
  files.forEach(f => {
    const li = document.createElement("li");
    li.innerHTML = `<a href="${backendURL}${f.path}" target="_blank">${f.name}</a> (${f.category})`;
    list.appendChild(li);
  });
}

window.onload = loadFiles;
