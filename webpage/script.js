// JavaScript: สิ่งที่เกิดขึ้นตอนกด
const input = document.getElementById("homework-input");
const button = document.getElementById("add-button");
const list = document.getElementById("homework-list");

button.addEventListener("click", () => {
  const name = input.value.trim();
  if (name === "") return;

  const item = document.createElement("li");
  const title = document.createElement("span");
  title.className = "title";
  title.textContent = name;
  const del = document.createElement("button");
  del.className = "delete";
  del.textContent = "ลบ";
  item.append(title, del);
  list.appendChild(item);
  input.value = "";
});

list.addEventListener("click", (event) => {
  const item = event.target.closest("li");
  if (!item) return;

  if (event.target.classList.contains("delete")) {
    item.remove();
    return;
  }

  const title = item.querySelector(".title");
  const answer = prompt("แก้ชื่อการบ้าน", title.textContent);
  if (answer === null) return;

  const name = answer.trim();
  if (name === "") return;
  title.textContent = name;
});
