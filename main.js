let title = document.getElementById("title");
let price = document.getElementById("price");
let amount = document.getElementById("amount");
let date = document.getElementById("date");
let sheet = document.getElementById("sheet");
let other = document.getElementById("other");
let discount = document.getElementById("discount");
let total = document.getElementById("total");
let count = document.getElementById("count");
let category = document.getElementById("category");
let create = document.getElementById("create");
let number = document.getElementById("number");

let mood = "create";
let tem;
//get total
function getTotal() {
  if (price.value != "") {
    let result = +price.value * +amount.value + +other.value - +discount.value;
    total.innerHTML = result;
    total.style.background = "#229617";
  } else {
    total.innerHTML = "";
    total.style.background = "#951d1d";
  }
}
price.addEventListener("keyup", () => {
  getTotal();
});
amount.addEventListener("keyup", () => {
  getTotal();
});
other.addEventListener("keyup", () => {
  getTotal();
});
discount.addEventListener("keyup", () => {
  getTotal();
});
// create product
let dataPro;
if (localStorage.product != null) {
  dataPro = JSON.parse(localStorage.product);
} else {
  dataPro = [];
}
create.addEventListener("click", () => {
  let newPro = {
    date: date.value,
    sheet: sheet.value,
    number: number.value,
    title: title.value.toLowerCase(),
    price: price.value,
    amount: amount.value,
    other: other.value,
    discount: discount.value,
    total: total.innerHTML,
    count: count.value,
    category: category.value.toLowerCase(),
  };
  if (title.value != "" && price.value != "" && category.value != "") {
    if (mood === "create") {
      if (newPro.count > 1) {
        for (let i = 0; i < newPro.count; i++) {
          dataPro.push(newPro);
        }
      } else {
        dataPro.push(newPro);
      }
    } else {
      dataPro[tem] = newPro;
      create.innerHTML = "create";
      count.style.display = "block";
    }
    clearData();
  }

  localStorage.setItem("product", JSON.stringify(dataPro));

  showData();
});

//clear data
function clearData() {
  title.value = "";
  price.value = "";
  amount.value = "";
  date.value = "";
  sheet.value = "";
  number.value = "";
  other.value = "";
  discount.value = "";
  total.innerHTML = "";
  count.value = "";
  category.value = "";
}
//show data
function showData() {
  let table = "";
  for (let i = 0; i < dataPro.length; i++) {
    table += `
        <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].date}</td>
            <td>${dataPro[i].sheet}</td>
            <td>${dataPro[i].number}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].amount}</td>
            <td>${dataPro[i].other}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
          </tr>
        `;
  }

  document.getElementById("tbody").innerHTML = table;
  if (dataPro.length > 0) {
    document.getElementById("deleteAll").innerHTML = `
      <button onclick="deleteAllData()">Delete All ${dataPro.length} item </button>
    `;
  } else {
    document.getElementById("deleteAll").innerHTML = "";
  }
}
showData(); //كتبتها لوحدها علشان يفضل عارد الداتا

//delete data
function deleteData(i) {
  dataPro.splice(i, 1);
  localStorage.setItem("product", JSON.stringify(dataPro));
  showData();
}

//delete All Data

function deleteAllData() {
  if (!confirm(`Are You sure you want to delete ${dataPro.length} item`))
    return;
  dataPro.splice(0);
  localStorage.clear();
  clearData();
  showData();
}
//count

//update data
function updateData(i) {
  date.value = dataPro[i].date;
  sheet.value = dataPro[i].sheet;
  number.value = dataPro[i].number;
  title.value = dataPro[i].title;
  price.value = dataPro[i].price;
  amount.value = dataPro[i].amount;
  other.value = dataPro[i].other;
  discount.value = dataPro[i].discount;
  count.style.display = "none";
  category.value = dataPro[i].category;
  getTotal();
  mood = "update";
  tem = i;
  create.innerHTML = "update";
  scroll({
    top: 0,
    left: 0,
    behavior: "smooth",
  });
}
// search
searchMood = "title";
function getSearchMood(id) {
  let search = document.getElementById("search");
  if (id == "searchTitle") {
    searchMood = "title";
  } else {
    searchMood = "category";
  }
  search.focus();
  search.placeholder = `search by ${searchMood}`;
  search.value = "";
  showData();
}

function searchData(value) {
  let table = "";
  if (searchMood === "title") {
    for (let i = 0; i < dataPro.length; i++) {
      if (dataPro[i].title.includes(value.toLowerCase())) {
        table += `
      <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].date}</td>
            <td>${dataPro[i].sheet}</td>
            <td>${dataPro[i].number}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].amount}</td>
            <td>${dataPro[i].other}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
          </tr>
        `;
      } else {
      }
    }
  } else {
    for (let i = 0; i < dataPro.length; i++) {
      if (dataPro[i].category.includes(value.toLowerCase())) {
        table += `
      <tr>
            <td>${i + 1}</td>
            <td>${dataPro[i].date}</td>
            <td>${dataPro[i].sheet}</td>
            <td>${dataPro[i].number}</td>
            <td>${dataPro[i].title}</td>
            <td>${dataPro[i].price}</td>
            <td>${dataPro[i].amount}</td>
            <td>${dataPro[i].other}</td>
            <td>${dataPro[i].discount}</td>
            <td>${dataPro[i].total}</td>
            <td>${dataPro[i].category}</td>
            <td><button onclick="updateData(${i})" id="update">update</button></td>
            <td><button onclick="deleteData(${i})" id="delete">delete</button></td>
          </tr>
        `;
      } else {
      }
    }
  }
  document.getElementById("tbody").innerHTML = table;
}
