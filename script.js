function addTask(){
    const input=document.getElementById("taskinput")
    const taskText =input.value.trim();

    if(taskText==="") return;

    const li=document.createElement("li");
    li.textContent=taskText;


    li.addEventListener("click",()=>{
        li.classList.toggle("completed");
    });




const deleteBtn=document.createElement("button");
deleteBtn.textContent="Delete";
deleteBtn.addEventListener("click",(n)=>{
    n.stopPropagation();
    li.remove();
})

li.appendChild(deleteBtn);
document.getElementById("taskList").appendChild(li);
input.value="";

}