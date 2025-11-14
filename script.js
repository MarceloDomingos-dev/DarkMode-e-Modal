
function openModal(num) {
    const modal = document.getElementById("modal");
    const modalText = document.getElementById("modalText");

    modalText.textContent = "Conteúdo do Card " + num + ": Lorem ipsum dolor sit amet, consectetur adipiscing elit...";
    modal.style.display = "flex";
}


function closeModal() {
    document.getElementById("modal").style.display = "none";
}


document.getElementById("modal").addEventListener("click", (e) => {
    if (e.target.id === "modal") closeModal();
});

const switchBtn = document.getElementById("switchBtn");

document.getElementById("themeSwitch").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    switchBtn.classList.toggle("active");
});