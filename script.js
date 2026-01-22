let item_container = document.createElement("div");
item_container.classList.add("items-container");
document.body.appendChild(item_container);

function createcards(obj) {
  let items = document.createElement("div");
  // item_container.classList.add('items-container')
  items.classList.add("items");
  item_container.appendChild(items);
  //items

  let img = document.createElement("img");
  img.classList.add("img");
  img.src = obj.imgurl;
  items.appendChild(img);
  let span = document.createElement("span");
  span.classList.add("tag");
  span.textContent = obj.label;
  items.appendChild(span);

  let info = document.createElement("div");
  info.classList.add("info");

  let h3 = document.createElement("h3");
  items.appendChild(info);
  h3.textContent = obj.title;

  let p = document.createElement("p");
  p.classList.add("subhead");
  p.textContent = obj.sub;

  let link = document.createElement("a");
  link.href = obj.linkurl;
  link.textContent = "visit";

  let edit = document.createElement("button");
  edit.classList.add("edit");
  edit.textContent = "✎";
  edit.addEventListener("click", function () {
    debugger;
    wrapper.classList.add("blur");
    item_container.classList.add("blur");
    form.style.display = "block";
    // let find=obj.id
    let newitem = arr.find((filter) => filter.id === obj.id);
    document.querySelector(".id").value = newitem.id;
    document.querySelector(".title").value = newitem.title;
    document.querySelector(".sub").value = newitem.sub;
    document.querySelector(".label").value = newitem.label;
    document.querySelector(".imgurl").value = newitem.imgurl;
    document.querySelector(".linkurl").value = newitem.linkurl;
  });

  //del btn
  let del = document.createElement("button");
  del.classList.add("del");
  del.textContent = "🗑";
  del.addEventListener("click", function () {
    arr = arr.filter((filter) => filter.id !== obj.id);
    localStorage.setItem("newarr", JSON.stringify(arr));
    items.remove();
  });

  // items.appendChild(info)
  info.appendChild(h3);
  info.appendChild(p);
  info.appendChild(link);
  info.appendChild(edit);
  info.appendChild(del);
}

let plusicon = document.querySelector(".addbtn");
let wrapper = document.querySelector(".wrapper");
let form = document.querySelector("#form");
// let x=document.querySelector(".x")
let cancel = document.querySelector(".cancel");
plusicon.addEventListener("click", function () {
    debugger
  wrapper.classList.add("blur");
  item_container.classList.add("blur");
  
  document.querySelector(".title").value = "";
  document.querySelector(".sub").value = "";
  document.querySelector(".label").value = "";
  document.querySelector(".imgurl").value = "";
  document.querySelector(".linkurl").value = "";
  if (form.style.display === "block") {
    form.style.display = "none";
    wrapper.classList.remove("blur");
    item_container.classList.remove("blur");
  } else {
    form.style.display = "block";
  }
});
cancel.addEventListener("click", function () {
  form.style.display = "none";
  wrapper.classList.remove("blur");
  item_container.classList.remove("blur");
});

let arr = JSON.parse(localStorage.getItem("newarr")) || [];

arr.forEach(createcards);

form.addEventListener("submit", function (element) {
  debugger;
  element.preventDefault();
  wrapper.classList.remove("blur");
  item_container.classList.remove("blur");
  let id = document.querySelector(".id").value;
  let title = document.querySelector(".title").value;
  let sub = document.querySelector(".sub").value;
  let label = document.querySelector(".label").value;
  let imgurl = document.querySelector(".imgurl").value;
  let linkurl = document.querySelector(".linkurl").value;
  //   arr.forEach((element) => {
  //     if (element.id === Number(id)) {
  //       objs = {
  //         title: title.value,
  //         sub: sub.value,
  //         label: label.value,
  //         imgurl: imgurl.value,
  //         linkurl: linkurl.value,
  //       };
  //     } else if(element.id === null || element.id === undefined) {
  //       objs = {
  //         id: Date.now(),
  //         title: title.value,
  //         sub: sub.value,
  //         label: label.value,
  //         imgurl: imgurl.value,
  //         linkurl: linkurl.value,
  //       };
  //       arr.push(objs);
  //     }
  //   });
  if (id) {
    let item = arr.find((e) => e.id === Number(id));
    item.title = title;
    item.sub = sub;
    item.label = label;
    item.imgurl = imgurl;
    item.linkurl = linkurl;
  } else {
    arr.push({
      id: Date.now(),
      title,
      sub,
      label,
      imgurl,
      linkurl
    });
}
item_container.innerHTML = "";
arr.forEach(createcards);
localStorage.setItem("newarr", JSON.stringify(arr));
//   createcards(objs);
  form.style.display = "none";
  document.querySelector(".title").value = "";
  document.querySelector(".sub").value = "";
  document.querySelector(".label").value = "";
  document.querySelector(".imgurl").value = "";
  document.querySelector(".linkurl").value = "";

  localStorage.setItem("data", JSON.stringify(data)); // if using localStorage
  renderCards(); // function to re-render all cards
});
let input = document.querySelector(".search");
input.addEventListener("input", function () {
  let filtered = arr.filter((ar) => {
    return ar.title.includes(input.value);
  });

  item_container.innerHTML = "";
  filtered.forEach(createcards);
});

let dropdown = document.querySelector(".alltags");

dropdown.addEventListener("change", function (e) {
  const selectedValue = e.target.value;
  let filteredCards = [];
  if (selectedValue === "" || selectedValue === "All") {
    filteredCards = arr;
  } else {
    filteredCards = arr.filter((card) => card.label === selectedValue);
  }
  item_container.innerHTML = "";
  filteredCards.forEach(createcards);
});
// let del=document.querySelectorAll('.del')
