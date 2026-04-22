let url="https://catfact.ninja/fact";
let response=fetch(url)
response.then((v)=>{
return v.json()
}).then((contest)=>{
    console.log(cat-facts)
    for (item in cat-facts){
        console.log(cat-facts[item])
        ihtml += `  <div id="cardContainer" class="row"><div class="card" style="width: 18rem;">
        <img src="..." class="card-img-top" alt="...">
        <div class="card-body">
          <h5 class="card-title">Cat facts${cat-facts[item]}</h5>
          <p class="card-text">a href="#">visit here</p>
          <a href="#" class="btn btn-primary">Go somewhere</a>
        </div>
      </div>`

      cardContainer.innerHTML = "allcards";
    }
})

