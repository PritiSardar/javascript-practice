// The Magical Sorting Hat: Imagine you are creating a magical sorting hat for a wizard school. Implement a JavaScript function that takes an array of student names and assigns them to one of the four houses (Gryffindor (length less than 6), Hufflepuff(length less than 8), Ravenclaw(length less than 12), or Slytherin (length greater than or equal to 12)) based on the length of their names.

let Students = ["mayu", "priti", "vaishnavi", "gayatri", "shauryaMayurPhirke"]
let Houses = [];
function assignHouses() {
    for (let i = 0; i < Students.length; i++) {
        if (Students[i].length < 6) {
            Houses.push("Gryffindor")
        }
        else if (Students[i].length < 8) {
            Houses.push("Hufflepuff")
        }
        else if (Students[i].length < 12) {
            Houses.push("Ravenclaw")
        }
        else if (Students[i].length >= 12) {
            Houses.push("Slytherin")
        }
    }

}

assignHouses()
console.log(Houses)
