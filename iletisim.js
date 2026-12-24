// 11.1 Fonksiyon ve submit olayı
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.
function selamVer(ad){
	return "Teşekkürler," + ad + "Mesajınızı kontrol edildi. Gönderim yapılmadı.";
}
document.getElementById("iletisimForm").
addEventListener("submit",function(olay){
	olay.preventDefault();
	let ad=document.getElementById("ad").value;
	document.getElementById("mesajSonuc").textContent=selamVer(ad);
});