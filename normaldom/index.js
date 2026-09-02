const root = document.getElementById("container");
const button = document.getElementById("btn");

console.log(root);
const h2 = document.createElement("h2");
const img = document.createElement("img");

const div = document.createElement("div");

function showData() {
  try {
    h2.innerText = "welcome to Dom";
    h2.style.color = "red";
    h2.style.backgroundColor = "cyan";

    img.src ="https://cdn.pixabay.com/photo/2024/05/26/10/15/bird-8788491_1280.jpg";
    img.setAttribute("height", 200);
    img.setAttribute("width", 200);

    div.appendChild(h2);
    div.appendChild(img);

    div.style.border = "dotted 2px";

    root.appendChild(div);

    button.remove();

  } catch (e) {
    console.log(e);
  } finally {

  }
  
}
button.addEventListener("click", showData);
