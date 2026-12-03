const showButton = document.querySelector('#AboutButton');
const message = document.querySelector('#Aboutparagraph');

showButton.addEventListener("click", function() {
    console.log("Button clicked!");
    message.hidden = false;
});

const input = document.getElementById("moviename");
const addBtn = document.getElementById("addBtn");
const movieList = document.getElementById("movieList");

addBtn.addEventListener("click", () => {
    const movieName = input.value.trim();
    if (movieName === "") return;
    }
{
    const li = document.createElement("li");
    li.textContent = movieName;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Remove";
    deleteBtn.onclick = () => li.remove();

    li.appendChild(deleteBtn);
    movieList.appendChild(li);
    input.value = "";
}