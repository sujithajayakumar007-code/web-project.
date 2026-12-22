function change(){
	var input=document.getElementById("user-input");
	var list=document.getElementById("main1");
	var item=document.createElementById("main2");
	var label=document.getElementById("user-id");
	item.textcontent=input.value;
	list.append(item);
	input.value="";
}
