let recipes=document.querySelector(".rec")
function abc(url){
    recipes.innerHTML=""
    let res=new XMLHttpRequest()
res.open("GET",url,true)
res.onload=()=>{
if(res.readyState==4 && res.status==200 ){
let data = JSON.parse(res.responseText)
let recipe=data.recipes;
recipe.forEach((ele) => {
    recipes.innerHTML+=`
    <div class="card">
<img src="${ele.image}">
<div class="div1">
<h2>${ele.name}</h2>
<p> ${ele.ingredients}</p>
<a href="">see recipe ></a>
</div>
</div>
<hr class="hr">
    `
});
}
}
res.send();
}
abc("https://dummyjson.com/recipes")
let input =document.querySelector("input")
input.addEventListener("input",()=>{
    let value = input.value;
let search=`https://dummyjson.com/recipes/search?q=${value}`    
abc(search)
})
