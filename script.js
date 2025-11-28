const user=[
  {
    "name": "Shahrukh Khan",
    "image": "https://i.pinimg.com/1200x/ad/0d/f4/ad0df40497a90af340fe0a564461891f.jpg",
    "company": "Red Chillies Entertainment",
    "description": "Shahrukh Khan is a globally recognized actor and producer known for his impactful roles and entrepreneurship."
  },
  {
    "name": "Virat Kohli",
    "image": "https://i.pinimg.com/736x/07/5e/48/075e485ce76533190078a2775149db99.jpg",
    "company": "One8 & Wrogn",
    "description": "Virat Kohli is a world-class cricketer and entrepreneur, leading multiple successful lifestyle and sports brands."
  },
  {
    "name": "Cristiano Ronaldo",
    "image": "https://i.pinimg.com/1200x/eb/2a/e6/eb2ae6afe768a309566d28f81438d6fc.jpg",
    "company": "CR7 Brand",
    "description": "Cristiano Ronaldo is an international football icon and founder of the globally popular CR7 fashion and lifestyle brand."
  },
  {
    "name": "Snax Gaming",
    "image": "https://i.pinimg.com/736x/f4/b0/08/f4b008cfeda27a819301d95ed4c975cf.jpg",
    "company": "Snax Esports ",
    "description": "Snax Gaming is a popular esports player and content creator known for his strategic gameplay and gaming brand."
  },
  {
    "name": "Jacqueline Fernandez",
    "image": "https://i.pinimg.com/736x/cd/56/aa/cd56aa73bf1eeca98f6f1af3aeb1f1ae.jpg",
    "company": "JF Beauty & Wellness",
    "description": "Jacqueline Fernandez is a well-known actress and model with ventures in beauty, wellness, and fashion."
  }
]

var main=document.querySelector('main')


let val=""

 user.forEach(function(elem){
 

val = val+`<div class="card">
<img src="${elem.image}" alt="">
<h2>${elem.name}</h2>
<p class="com">${elem.company}</p>
<p>${elem.description}</p>
        </div>  `
 })

   main.innerHTML=val