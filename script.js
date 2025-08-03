function uploadFile(type) {
  const fileInput = type === "notes" ? document.getElementById("noteFile") : document.getElementById("bookFile");
  const file = fileInput.files[0];
  if (!file) return alert("Please choose a file first.");

  const reader = new FileReader();
  reader.onload = function (e) {
    const stored = JSON.parse(localStorage.getItem(type)) || [];
    stored.push({
      name: file.name,
      data: e.target.result
    });
    localStorage.setItem(type, JSON.stringify(stored));
    alert("File uploaded to " + type);
    fileInput.value = ""; // clear after upload
  };
  reader.readAsDataURL(file);
}

