itemsContainer = document.getElementById("itemsContainer");

input = document.getElementById("input");

addBtn = document.getElementById("addBtn");

let items = [];

const storageKey = "items"

function showItems() {

    itemsContainer.innerHTML = null;

  for (const [idx, item] of Object.entries(items)) {

    const text = document.createElement("p");
    text.style.display = "inline"
    text.style.marginRight = "10px"

    text.textContent = item;

    const deleteBtn = document.createElement("button");
    deleteBtn.style.cursor = "pointer";

    deleteBtn.addEventListener("click", () => deleteItems(idx))

    deleteBtn.textContent = "delete";

    const div = document.createElement("div");
    div.style.marginBottom ="15px";

    div.appendChild(text);

    div.appendChild(deleteBtn);

    itemsContainer.appendChild(div)

  }


}


function addItems() {
    const value = input.value;
    if (!value) {
        alert("Don't be silly Pooky. Add an element （〃｀ 3'〃）! ")
    } else {
        items.push(value);
        showItems()
        input.value = ""
    }
    saveItems()
}

function deleteItems(idx) {
    items.splice(idx, 1)
    showItems()
    saveItems()
}

function saveItems() {
    const stringItems = JSON.stringify(items);
    localStorage.setItem(storageKey, stringItems)
}

function loadItems() {
    const oldItems = localStorage.getItem(storageKey, stringItems)

    if (oldItems) {
        items = JSON.parse(oldItems)
    }
    showItems()
}

showItems()

document.addEventListener("DOMContentLoaded", loadItems());

addBtn.addEventListener("click", () => addItems());