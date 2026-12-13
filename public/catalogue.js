const list = document.getElementById("catalogue")

function makeRow(item){
 const row = document.createElement("div")
 row.className = "item"

 const info = document.createElement("div")
 info.className = "info"

 const title = document.createElement("h2")
 title.textContent = item.name

 const tags = document.createElement("p")
 tags.className = "tags"
 tags.textContent = item.category + " / " + item.difficulty

 const desc = document.createElement("p")
 desc.textContent = item.description

 info.append(title, tags, desc)

 const pic = document.createElement("div")
 pic.className = "pic"

 if (item.image){
  const img = document.createElement("img")
  img.src = item.image
  img.alt = item.name
  pic.appendChild(img)
 }

 row.append(info, pic)
 return row
}

async function loadCatalogue(){
 try{
  const res = await fetch("/api/ciphers")
  const items = await res.json()
  items.forEach(item => list.appendChild(makeRow(item)))
 }catch(err){
  console.log(err)
  list.textContent = "could not load the catalogue"
 }
}

const filterBtn = document.getElementById("filterBtn")
const filters = document.getElementById("filters")
const categoryBox = document.getElementById("category")
const difficultyBox = document.getElementById("difficulty")
const sortBox = document.getElementById("sort")

async function loadCatalogue(){
 const params = new URLSearchParams()

 if (categoryBox.value) params.set("category", categoryBox.value)
 if (difficultyBox.value) params.set("difficulty", difficultyBox.value)
 if (sortBox.value) params.set("sort", sortBox.value)

 try{
  const res = await fetch("/api/ciphers?" + params)
  const items = await res.json()

  list.textContent = ""

  if (items.length === 0){
   list.textContent = "no ciphers match"
   return
  }

  items.forEach(item => list.appendChild(makeRow(item)))
 }catch(err){
  console.log(err)
  list.textContent = "could not load the catalogue"
 }
}

filterBtn.addEventListener("click",()=>{
 filters.classList.toggle("hidden")
})

categoryBox.addEventListener("change", loadCatalogue)
difficultyBox.addEventListener("change", loadCatalogue)
sortBox.addEventListener("change", loadCatalogue)

loadCatalogue()