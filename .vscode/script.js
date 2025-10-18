let arr = [];
let txt = document.querySelector("#txt");
let add = document.querySelector("#add");
let mainDiv = document.querySelector("#mainDiv");
let count = 1;

add.addEventListener("click", function () {
    let obj = {};
    obj.id = count;
    obj.title = txt.value;
    if (obj.title === "" || obj.title.trim() == "") {
        alert("Write Something");
    } else {
        arr.push(obj);
        addUI(obj);
        storeInLocalStorage();
    }
    obj.status = "Pending";
    count++;
});

function addUI(obj) {
    let div = document.createElement("div");
    div.classList.add("task-list-item");
    let span = document.createElement("span");
    let checkBox = document.createElement("input");
    checkBox.setAttribute("type", "checkbox");

    let editBtn = document.createElement("button");
    editBtn.classList.add("edit-btn");
    editBtn.innerText = "Edit";

    let deleteBtn = document.createElement("button");
    deleteBtn.innerHTML = "Delete";
    deleteBtn.classList.add("delete-btn");

    span.innerHTML = obj.title;
    div.append(checkBox);
    div.append(span);
    div.append(editBtn)
    div.append(deleteBtn);

    checkBox.addEventListener("click", function () {
        if (checkBox.checked === true) {
            span.style.textDecoration = "line-through";
            obj.status = "Completed";
            console.log(arr);
        } else {
            obj.status = "Pending";
            span.style.textDecoration = "none";
        }
        storeInLocalStorage();
    });

    if (obj.status == "Completed") {
        checkBox.checked = true;
        span.style.textDecoration = "line-through";
    }

    deleteBtn.addEventListener("click", removeTask);

    deleteBtn.addEventListener("click", function () {
        alert("Are you sure you want to delete this task?");
        arr = arr.filter((item) => {
            if (item.id != obj.id) {
                return true;
            }
        });
        console.log(arr);
        removeTask(div);
        storeInLocalStorage();
    });

    editBtn.addEventListener("click", function () {
        let newTitle = prompt("Edit your task:", obj.title);
        if (newTitle !== null && newTitle.trim() !== "") {
            obj.title = newTitle.trim();
            span.innerHTML = obj.title;
            storeInLocalStorage();
        }
    });

    mainDiv.append(div);
    txt.value = "";
    console.log(arr);
}

function removeTask(div) {
    div.remove();
}

function storeInLocalStorage() {
    localStorage.setItem("items", JSON.stringify(arr));
}

function getLocalStorage() {
    if (localStorage.getItem("items")) {
        arr = JSON.parse(localStorage.getItem("items"));
    }

    arr.forEach((element) => {
        addUI(element);
    });
}

getLocalStorage();