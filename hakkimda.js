// 11.2 jQuery
// TODO: Öğretmen rehberindeki kodu buraya ekleyin.
if (typeof jQuery !=="underfined"){
$(document).ready(function(){
})
$("#detayBtn").click(function(){
	$("#detay").slideToggle();
	$("#detayBtn").	Attr(
	"aria-expanded",
	$(this).is(":visible"));
	});
  });	
});
$("#vurguBtn").click(function(){
	$("$vurgu").Toggleclass("vurgu");
});
});
}else{
	document.getElementById("detayBtn").textContent="jQuery için internet gerekli";
}}