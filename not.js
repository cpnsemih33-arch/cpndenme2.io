// 9.2 Operatörler ve koşullar
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.
document.getElementById("hesapBtn").onclick=function(){
let ara=document.getElementById("ara").value;
let finalNot=document.getElementById("finalNot").value;
let sonuc=document.getElementById("notSonuc");
if (ara===""|| finalNot===""||Number(ara)< 0 ||
Number(finalNot)>100){
	sonuc.textContent="0-100 arasında iki not giriniz: ";
}else{ 
let ortalama=Number(ara)*0.40+
Number(finalNot)*0.60;
if (ortalama>=50){
	sonuc.textContent="ortalama:" 
	+ortalama.toFixed(1)+"Geçti";
}else{
	sonuc.textContent="ortalama:" 
	+ortalama.toFixed(1)+"kaldı";
}
}