const form=document.getElementById("form");
const userinput=document.getElementById("userinput");
const list=document.getElementById("display");

let notes=JSON.parse(localStorage.getItem("notes")) || []

form.addEventListener('submit',e=>{
    e.preventDefault();
    const note=userinput.value;
    if(note==""){
        alert(" Please enter a valid note!");
        return;
    }
    notes.push(note);
    localStorage.setItem("notes", JSON.stringify(notes));
    Displaynotes();
    userinput.value="";
});

function Displaynotes(){
   list.innerHTML="";
   notes.forEach(note => {
     const li=document.createElement('li');
     li.innerHTML=note;
     list.appendChild(li);
   });
};

Displaynotes()