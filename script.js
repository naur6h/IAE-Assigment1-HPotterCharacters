const API = "https://hp-api.onrender.com/api/characters";

let data = [];

// fetch data dari API
fetch(API)
  .then(res => res.json())
  .then(res => {
    data = res;
    showData(data);
  });

// nampilin ke halaman
function showData(list) {
  const container = document.getElementById("container");
  container.innerHTML = "";

  list.forEach(item => {
    container.innerHTML += `
      <div class="card" onclick="showDetail('${item.name}')">
        <img src="${item.image || 'https://via.placeholder.com/100'}">
        <h3>${item.name}</h3>
        <p>${item.house || '-'}</p>
      </div>
    `;
  });
}

// fiter
document.getElementById("filter").onchange = function () {
  let val = this.value;

  if (val == "all") {
    showData(data);
  } else {
    showData(data.filter(x => x.house == val));
  }
};

// search bar
document.getElementById("search").oninput = function () {
  let keyword = this.value.toLowerCase();

  let result = data.filter(item =>
    item.name.toLowerCase().includes(keyword)
  );

  showData(result);
};

// tampilkan detail (modal)
function showDetail(name) {
  const item = data.find(x => x.name == name);

  const modal = document.getElementById("modal");
  const body = document.getElementById("modal-body");

  body.innerHTML = `
    <h2>${item.name}</h2>
    <img src="${item.image}" width="120">
    <p>Actor: ${item.actor}</p>
    <p>House: ${item.house || '-'}</p>
    <p>Species: ${item.species}</p>
    <p>Status: ${item.alive ? 'Alive' : 'Dead'}</p>
  `;

  modal.style.display = "flex";
}

// close button
document.getElementById("close").onclick = function () {
document.getElementById("modal").style.display = "none";
};