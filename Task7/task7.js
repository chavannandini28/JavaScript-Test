function debounce(func, delay){
let timer;

return function(...args){
clearTimeout(timer);

timer = setTimeout(()=>{
func.apply(this,args);
},delay);
};
}

function showResult(){
let value = document.getElementById("search").value;

document.getElementById("output").innerText =
"Search triggered for: " + value;

console.log("Search triggered for:", value);
}

const searchInput = document.getElementById("search");

searchInput.addEventListener(
"input",
debounce(showResult,500)
);