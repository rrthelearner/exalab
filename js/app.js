
async function loadLabs(){
  let res = await fetch('data/labs.json');
  let labs = await res.json();

  let container = document.getElementById('labContainer');

  labs.forEach(lab=>{
    // cards
    container.innerHTML += `
      <div class="col-md-4 card-item">
        <div class="card p-3">
          <h5>${lab.title}</h5>
          <p>${lab.desc}</p>
          <a href="${lab.link}" class="btn btn-sm btn-primary">Start</a>
        </div>
      </div>
    `;

    // sidebar
    let sec = document.getElementById(lab.category);
    if(sec){
      sec.innerHTML += `<a href="${lab.link}">${lab.title}</a>`;
    }
  });
}

function toggleSection(id){
  let el = document.getElementById(id);
  el.style.display = el.style.display === "block" ? "none" : "block";
}

function searchLabs(){
  let input = document.getElementById("search").value.toLowerCase();
  let cards = document.getElementsByClassName("card-item");
  for(let i=0;i<cards.length;i++){
    let text = cards[i].innerText.toLowerCase();
    cards[i].style.display = text.includes(input) ? "" : "none";
  }
}

function toggleDarkMode(){
  document.body.classList.toggle("dark");
}

loadLabs();
