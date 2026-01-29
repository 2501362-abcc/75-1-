let trainingList = [];

let dateInput = document.getElementById("date");
let menuInput = document.getElementById("menu");
let countInput = document.getElementById("count");
let setInput = document.getElementById("set");
let weightInput = document.getElementById("weight");
let addBtn = document.getElementById("addBtn");
let list = document.getElementById("list");
let total = document.getElementById("total");


let savedData = localStorage.getItem("training");
if (savedData) {
  trainingList = JSON.parse(savedData);
  sortByDateNew();
}

addBtn.addEventListener("click", function () {
  if (
    dateInput.value === "" ||
    menuInput.value === "" ||
    countInput.value === "" ||
    setInput.value === "" ||
    weightInput.value === ""
  ) {
    alert("すべて入力してください");
    return;
  }

  let training = {
    date: dateInput.value,
    menu: menuInput.value,
    count: Number(countInput.value),
    set: Number(setInput.value),
    weight: Number(weightInput.value)
  };

  trainingList.push(training);
  save();
  sortByDateNew();

  dateInput.value = "";
  menuInput.value = "";
  countInput.value = "";
  setInput.value = "";
  weightInput.value = "";
});


function display() {
  list.innerHTML = "";

  trainingList.forEach((item, index) => {
    let li = document.createElement("li");

    li.textContent =
      item.date + " / " +
      item.menu + " " +
      item.weight + "kg " +
      item.count + "回 × " +
      item.set + "セット";

    let deleteBtn = document.createElement("span");
    deleteBtn.textContent = " 削除";
    deleteBtn.className = "delete";

    deleteBtn.addEventListener("click", function () {
      if (!confirm("この筋トレ記録を削除しますか？")) return;
      trainingList.splice(index, 1);
      save();
      display();
    });

    li.appendChild(deleteBtn);
    list.appendChild(li);
  });

  total.textContent =
    "記録件数：" + trainingList.length + "件（最終更新：" + getNowTime() + "）";
}


function save() {
  localStorage.setItem("training", JSON.stringify(trainingList));
}


function sortByDateNew() {
  trainingList.sort((a, b) => new Date(b.date) - new Date(a.date));
  display();
}


function getNowTime() {
  let now = new Date();
  return (
    now.getHours().toString().padStart(2, "0") +
    ":" +
    now.getMinutes().toString().padStart(2, "0")
  );
}
