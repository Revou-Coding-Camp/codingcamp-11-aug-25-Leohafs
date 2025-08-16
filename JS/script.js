window.addEventListener("load", () => {
  const name = prompt("Masukkan nama Anda:");
  const nameOutput = document.getElementById("user-name-output");

  if (name && name.trim() !== "") {
    nameOutput.textContent = name.trim();
  } else {
    nameOutput.textContent = "Guest";
  }
});

const form = document.getElementById("message-form");
const output = document.getElementById("output");

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("user-name").value;
  const birthdate = document.getElementById("birthdate").value;
  const message = document.getElementById("message").value;
  const gender =
    document.querySelector('input[name="gender"]:checked')?.value ||
    "Belum dipilih";

  output.innerHTML = `
      <h2 class="text-xl font-semibold mb-2">Hasil Input:</h2>
      <p><strong>Nama:</strong> ${name}</p>
      <p><strong>Tanggal Lahir:</strong> ${birthdate}</p>
      <p><strong>Jenis Kelamin:</strong> ${gender}</p>
      <p><strong>Pesan:</strong> ${message}</p>
    `;
  output.classList.remove("hidden");
});
