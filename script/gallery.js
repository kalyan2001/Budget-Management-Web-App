$(document).ready(function () {
  let storedImages = JSON.parse(localStorage.getItem("galleryImages")) || [];

  function saveImages() {
    localStorage.setItem("galleryImages", JSON.stringify(storedImages));
  }

  function displayImages() {
    $("#image-gallery").empty();
    if (storedImages.length === 0) {
      $("#image-gallery").html("<p>No receipts uploaded yet.</p>");
      return;
    }

    storedImages.forEach((imageData, index) => {
      let imgElement = `
                <div class="image-item">
                    <img src="${imageData.src}" alt="Receipt ${index + 1}" />
                    <p class="image-name">${imageData.name}</p>
                    <button class="delete-image" data-index="${index}">❌</button>
                </div>`;
      $("#image-gallery").append(imgElement);
    });
  }

  function handleFileUpload(files) {
    for (let file of files) {
      if (!file.type.startsWith("image/")) {
        alert("❌ Only image files are allowed!");
        continue;
      }

      if (file.size > 5 * 1024 * 1024) {
        alert("⚠️ File too large! Max allowed size is 5MB.");
        continue;
      }

      let reader = new FileReader();
      reader.onload = function (event) {
        storedImages.push({
          src: event.target.result,
          name: file.name,
        });
        saveImages();
        displayImages();
      };
      reader.readAsDataURL(file);
    }
  }

  $("#image-upload").change(function (event) {
    handleFileUpload(event.target.files);
  });

  $("#drop-area").on("dragover", function (event) {
    event.preventDefault();
    $(this).addClass("dragging");
  });

  $("#drop-area").on("dragleave", function () {
    $(this).removeClass("dragging");
  });

  $("#drop-area").on("drop", function (event) {
    event.preventDefault();
    $(this).removeClass("dragging");
    let files = event.originalEvent.dataTransfer.files;
    handleFileUpload(files);
  });

  $("#image-gallery").on("click", ".delete-image", function () {
    let index = $(this).data("index");
    storedImages.splice(index, 1);
    saveImages();
    displayImages();
  });

  $("#clear-gallery").click(function () {
    if (confirm("⚠️ Are you sure you want to clear all uploaded images?")) {
      localStorage.removeItem("galleryImages");
      storedImages = [];
      displayImages();
    }
  });

  displayImages();
});
