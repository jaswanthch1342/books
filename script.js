const searchInput = document.getElementById("searchInput");
const books = document.querySelectorAll(".book-card");
const categoryButtons = document.querySelectorAll(".category-btn");

let currentCategory = "all";

categoryButtons.forEach(button => {

button.addEventListener("click", () => {

categoryButtons.forEach(btn => btn.classList.remove("active"));

button.classList.add("active");

currentCategory = button.dataset.category;

filterBooks();

});

});


searchInput.addEventListener("keyup", () => {

filterBooks();

});


function filterBooks(){

const searchText = searchInput.value.toLowerCase();

books.forEach(book => {

const title = book.querySelector("h2").textContent.toLowerCase();

const matchesSearch = title.includes(searchText);

const matchesCategory = currentCategory === "all" || book.classList.contains(currentCategory);

if(matchesSearch && matchesCategory){

book.style.display="block";

}else{

book.style.display="none";

}

});

}