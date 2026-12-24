// 10.1 Diziler ve for döngüsü
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.

// 10.2 Diziye eleman ekleme
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.
let beceriler=["java","css"]
document.getElementById("beceriBtn").oneclick=function(){
	let liste=document.getElementById("beceriListesi");

	liste.innerHTML="";
	for(let i=0;i<beceriler.length;i++){
		let li=document.createElement("li");
		li.textContent=beceriler[i];
		liste.appendChild(li);
	}
}
  document.getElementById("ekleBtn").onclick=
  function(){
let kutu=document.getElementById("yeniBeceri");
 if (kutu.value.trim()!==""){
		beceriler.push(kutu.value.trim());
		kutu.value="";
		document.getElementById("beceriBtn").click();
  }}