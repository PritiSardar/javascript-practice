
// 3. The Mirror Mirror: Imagine you have a string, and you need to create a new string that is a mirror image of the original. Write a function that appends the reversed version of the original string to itself. 

let original_string = "abc";
let reverse_String = "";
let mirror_String = "";
function mirror(){

   for(let i=original_string.length-1; i>=0; i--)
    {
      reverse_String = reverse_String +original_string[i]

    }

    mirror_String = original_string + reverse_String;
    console.log(mirror_String)
}
mirror()

