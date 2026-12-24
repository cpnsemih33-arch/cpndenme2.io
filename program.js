// 10.3 Sayaç ve döngü
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.
let liste=["java","css"]
document.getElementById("planBtn").oneclick=function(){
	let liste=document.getElementById("hedefListesi");

	liste.innerHTML="";
	for(let i=1;i<5;i++){
		let li=document.createElement("li");
		li.textContent=i+". 30 dk kod yaz";
		liste.appendChild(li);
	}