
// Note Space Javascript

console.log("NoteSpace is running!");

// Getting the new note button

const newNoteButton = document.getElementById("new-note-btn");

// Getting the notes container

const notesContainer = document.querySelector(".notes-container");

// Getting the search input

const searchInput = document.getElementById("search-input");

//getting the sidebar buttons

const allNotesButton = document.getElementById("all-notes-btn");
const pinnedNotesButton = document.getElementById("pinned-notes-btn");
const deleteNotesButton = document.getElementById("deleted-notes-btn");

// getting category button

const personalCategoryButton = document.getElementById("personal-category-btn");
const studyCategoryButton = document.getElementById("study-category-btn");
const ideasCategoryButton = document.getElementById("ideas-category-btn");

// getting saved notes

let savedNotes = JSON.parse(localStorage.getItem("notes")) || [];

// getting deleted notes

let deletedNotes = JSON.parse(localStorage.getItem("deletedNotes")) || [];

//function to display a note

function displayNote(note, index) {

    //creating a new note card

    let noteCard = document.createElement("div");
    noteCard.classList.add("note-card");

    //creating title

    let title = document.createElement("h3");
    title.textContent = note.title;

    // creating content

    let content = document.createElement("p");
    content.textContent = note.content;

    //creating category

    let category = document.createElement("span");
    category.textContent = note.category || "Uncategorized";
    category.classList.add("note-category");

    //creating edit button

    let editButton = document.createElement("button");
    editButton.textContent = "Edit";

    //creating delete button

    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    //creating pin button

    let pinButton = document.createElement("button");

    if (note.pinned) {
        pinButton.textContent = "Unpin";
    } else {
        pinButton.textContent = "Pin";
    }

    //pinning and unpinning notes

    pinButton.addEventListener("click", function(){

        if (savedNotes[index].pinned) {
            savedNotes[index].pinned = false;
        } else {
            savedNotes[index].pinned = true;
        }

        //saving updated notes

        localStorage.setItem("notes", JSON.stringify(savedNotes));

        //updating the page

        refreshNotes();

    });

    //editing note

    editButton.addEventListener("click", function(){

        let newTitle = prompt("Enter new title:", note.title);

        if (newTitle === null || newTitle.trim() === ""){
            return;
        }

        let newContent = prompt("Enter new content:", note.content);

        if (newContent === null){
            return;
        }

        //updating note

        savedNotes[index].title = newTitle;
        savedNotes[index].content = newContent;

        //saving updated notes

        localStorage.setItem("notes", JSON.stringify(savedNotes));

        //updating the page

        refreshNotes();

    });

    // deleting note

    deleteButton.addEventListener("click", function(){

        let confirmDelete = confirm("Do you want to delete this note?");

        if(confirmDelete) {

            //moving note to deleted notes

            let deletedNote = savedNotes.splice(index, 1)[0];

            deletedNotes.push(deletedNote);

            //saving updated notes

            localStorage.setItem("notes", JSON.stringify(savedNotes));
            localStorage.setItem("deletedNotes", JSON.stringify(deletedNotes));

            //updating the page

            refreshNotes();

        }

    });

    // adding elements to note card

    noteCard.appendChild(title);
    noteCard.appendChild(category);
    noteCard.appendChild(content);
    noteCard.appendChild(editButton);
    noteCard.appendChild(deleteButton);
    noteCard.appendChild(pinButton);

    //Adding card to notes container

    notesContainer.appendChild(noteCard);

}

// refreshing all notes

function refreshNotes(){

    notesContainer.innerHTML = "";

    savedNotes.forEach(function(note, index){
        displayNote(note, index);
    });

}

//displaying pinned notes

function showPinnedNotes(){

    notesContainer.innerHTML = "";

    savedNotes.forEach(function(note, index){

        if (note.pinned) {
            displayNote(note, index);
        }

    });

}

//displaying notes by category

function showCategory(categoryName){

    notesContainer.innerHTML = "";

    savedNotes.forEach(function(note, index){

        if(note.category === categoryName){
            displayNote(note, index);
        }

    });

}

//displaying deleted notes

function showDeletedNotes(){

    notesContainer.innerHTML = "";

    deletedNotes.forEach(function(note, index){

        let noteCard = document.createElement("div");
        noteCard.classList.add("note-card");

        let title = document.createElement("h3");
        title.textContent = note.title;

        let content = document.createElement("p");
        content.textContent = note.content;

        let restoreButton = document.createElement("button");
        restoreButton.textContent = "Restore";

        //creating permanently delete button

        let permanentDeleteButton = document.createElement("button");
        permanentDeleteButton.textContent = "Delete Permanently";

        //restoring deleted notes

        restoreButton.addEventListener("click", function(){

            savedNotes.push(note);

            deletedNotes.splice(index, 1);

            //saving updated notes

            localStorage.setItem("notes", JSON.stringify(savedNotes));
            localStorage.setItem("deletedNotes", JSON.stringify(deletedNotes));

            //updating the page

            showDeletedNotes();

        });

        //permanently deleting notes

        permanentDeleteButton.addEventListener("click", function(){

            let confirmDelete = confirm("Do you want to permanently delete this note?");

            if(confirmDelete){

                deletedNotes.splice(index, 1);

                //saving updated deleted notes

                localStorage.setItem("deletedNotes", JSON.stringify(deletedNotes));

                //updating the page

                showDeletedNotes();

            }

        });

        noteCard.appendChild(title);
        noteCard.appendChild(content);
        noteCard.appendChild(restoreButton);
        noteCard.appendChild(permanentDeleteButton);

        notesContainer.appendChild(noteCard);

    });

}

//updating active sidebar button

function updateActiveButton(activeButton){

    allNotesButton.classList.remove("active");
    pinnedNotesButton.classList.remove("active");
    deleteNotesButton.classList.remove("active");

    activeButton.classList.add("active");

}

//searching notes

searchInput.addEventListener("input", function(){

    let searchText = searchInput.value.toLowerCase();

    notesContainer.innerHTML = "";

    savedNotes.forEach(function(note, index){

        if(
            note.title.toLowerCase().includes(searchText) ||
            note.content.toLowerCase().includes(searchText)
        ){
            displayNote(note, index);
        }

    });

});

// displaying saved notes when page loads

refreshNotes();

//Creating a new note

newNoteButton.addEventListener("click", function(){

    //Asking for note title

    let noteTitle = prompt("Enter your note Title");

    if(noteTitle === null || noteTitle.trim() === ""){
        return;
    }

    // Asking for note content

    let noteContent = prompt("Enter your note content:");

    if(noteContent === null) {
        return;
    }

    //asking for note category

    let noteCategory = prompt("Enter category: Personal, Study, or Ideas");

    if(noteCategory === null){
        return;
    }

    noteCategory = noteCategory.toLowerCase().trim();

    if(
        noteCategory !== "personal" &&
        noteCategory !== "study" &&
        noteCategory !== "ideas"
    ){
        alert("Please enter Personal, Study, or Ideas");
        return;
    }

    //creating note object

    let newNote = {
        title: noteTitle,
        content: noteContent,
        category: noteCategory,
        pinned: false
    };

    // Adding note to saved notes

    savedNotes.push(newNote);

    // saving notes in local storage

    localStorage.setItem("notes", JSON.stringify(savedNotes));

    //Displaying the new note

    refreshNotes();

});

//showing pinned notes

pinnedNotesButton.addEventListener("click", function(event){

    event.preventDefault();

    updateActiveButton(pinnedNotesButton);

    showPinnedNotes();

});

//showing all notes

allNotesButton.addEventListener("click", function(event){

    event.preventDefault();

    updateActiveButton(allNotesButton);

    refreshNotes();

});

//showing recently deleted notes

deleteNotesButton.addEventListener("click", function(event){

    event.preventDefault();

    updateActiveButton(deleteNotesButton);

    showDeletedNotes();

});

//showing personal notes

personalCategoryButton.addEventListener("click", function(event){

    event.preventDefault();

    showCategory("personal");

});

//showing study notes

studyCategoryButton.addEventListener("click", function(event){

    event.preventDefault();

    showCategory("study");

});

//showing ideas notes

ideasCategoryButton.addEventListener("click", function(event){

    event.preventDefault();

    showCategory("ideas");

});
