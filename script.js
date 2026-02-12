const API = "http://localhost:5000/api/notes";
const form = document.getElementById(
"noteForm");
const container = document.getElementById("notesContainer");
const searchInput = document.getElementById("search");
const searchBtn = document.getElementById("searchBtn");
const formSection = document.getElementById("formSection");
const addBtn = document.getElementById("addBtn");
const allBtn = document.getElementById("allBtn");


form.addEventListener("submit", async (e)=>{
    e.preventDefault();

    const title = document.getElementById("title").value;
    const content = document.getElementById("content").value;

    await fetch(API, {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({title,content})
    });

    form.reset();
    container.innerHTML = "";
});

async function loadNotes(){
    const res = await fetch(API);
    const notes = await res.json();

    displayNotes(notes);

}

function displayNotes(notes){
    container.innerHTML = "";

    notes.forEach(note => {
        const div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            <h3>${note.title}</h3>
            <p>${note.content}</p>
            <button onclick = "deleteNote(${note.id})">Delete</button>
            `;

            container.appendChild(div);

    });
}

async function deleteNote(id){
    await fetch(`${API}/${id}`, {method: "DELETE"});
    loadNotes();
}

searchBtn.addEventListener("click", async () => {
  const searchValue = document.getElementById("search").value.toLowerCase();

  const res = await fetch("/api/notes");
  const notes = await res.json();

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(searchValue)
  );

  displayNotes(filtered);
});

addBtn.addEventListener("click", () => {
    formSection.style.display = "block";
    container.innerHTML = "";
});

allBtn.addEventListener("click", async() => {
    formSection.style.display = "none";
    container.innerHTML = "";

    const res = await fetch(API);
    const notes = await res.json();
    displayNotes(notes);
});


