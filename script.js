function uploadPDF(){

let fileInput = document.getElementById("pdfUpload");
let file = fileInput.files[0];

if(!file){
alert("Please select a PDF");
return;
}

let list = document.getElementById("pdfList");

let li = document.createElement("li");
let link = document.createElement("a");

link.href = URL.createObjectURL(file);
link.download = file.name;
link.textContent = "Download " + file.name;

li.appendChild(link);
list.appendChild(li);

fileInput.value="";
}