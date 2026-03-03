function openUniverse(title, description){
  document.getElementById("uTitle").innerText = title;
  document.getElementById("uDesc").innerText = description;
  document.getElementById("popup").style.display = "flex";
}

function closeUniverse(){
  document.getElementById("popup").style.display = "none";
}