// <!-- The Local Storage Manager: You are working on a note-taking app, and you want to implement a function named save Note ToLocalStorage that takes a note object and saves it to the browser's local storage. -->
let User = {
    name: "priti",
    age:24
}

function saveNoteToLocalStorage(note_obj)
{


localStorage.setItem("user", JSON.stringify(note_obj))

// let data = localStorage.getItem("user")
// let use_obj = JSON.parse(data)
// console.log(use_obj.name)

}
saveNoteToLocalStorage(User)