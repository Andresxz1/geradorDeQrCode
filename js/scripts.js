const container = document.querySelector(".container");
const qrCodeBtn = document.querySelector("#qr-form button");
const input = document.querySelector("#qr-form input");
const qrCOdeImg = document.querySelector("#qr-code img");
const pErroDigiteAlgo = document.querySelector("#erroDigiteAlgo");
function generateQrCode(){
    const qrCOdeInputValue = input.value;
    if(!qrCOdeInputValue){
        pErroDigiteAlgo.classList.add("active");
        return;
    };
    qrCodeBtn.innerHTML = "gerando QR Code...";
    qrCOdeImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrCOdeInputValue}`;
    qrCOdeImg.addEventListener("load", () => {
        container.classList.add("active");
        qrCodeBtn.innerHTML = "QR Code gerado.";

    });

};

qrCodeBtn.addEventListener("click", () => {
    generateQrCode();
});

input.addEventListener("click", () =>{
    pErroDigiteAlgo.classList.remove("active");
    qrCodeBtn.innerHTML = "Gerar QR Code";

});
