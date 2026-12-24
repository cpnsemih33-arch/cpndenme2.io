// 11.1 Ortak tema fonksiyonu ve click olayı
// TODO: Tema kodunu buraya ekleyi
function temaDeğiştir(){
document.body.classList.toggle("koyu");
}
document.getElementById("temaBtn").addEventListener("click",temaDeğiştir);
