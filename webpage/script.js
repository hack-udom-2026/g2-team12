const input = document.getElementById("homework-input");
const button = document.getElementById("add-button");
const list = document.getElementById("homework-list");

async function loadItems() {
  const res = await fetch("/api/items");
  const items = await res.json();
  list.replaceChildren();
  for (const item of items) {
    const li = document.createElement("li");
    li.dataset.id = item.id;
    const title = document.createElement("span");
    title.className = "title";
    title.textContent = item.title;
    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "ลบ";
    li.append(title, del);
    list.appendChild(li);
  }
}

loadItems();

button.addEventListener("click", async () => {
  const name = input.value.trim();
  if (name === "") return;

  await fetch("/api/items", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: name }),
  });
  input.value = "";
  await loadItems();
});

list.addEventListener("click", async (event) => {
  const item = event.target.closest("li");
  if (!item) return;
  const id = item.dataset.id;

  if (event.target.classList.contains("delete")) {
    await fetch(`/api/items/${id}`, { method: "DELETE" });
    await loadItems();
    return;
  }

  const title = item.querySelector(".title");
  const answer = prompt("แก้ชื่อการบ้าน", title.textContent);
  if (answer === null) return;

  const name = answer.trim();
  if (name === "") return;

  await fetch(`/api/items/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: name }),
  });
  await loadItems();
});
