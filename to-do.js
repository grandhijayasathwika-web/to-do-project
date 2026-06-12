
   
    function addTask(){
        let task=document.getElementById("task").value;
        if (task === "") {
        alert("Enter a task");
        return;
    }
    let li=document.createElement("li");
    li.innerText=task;
    let btn=document.createElement("button");
    btn.innerText="complete"
    btn.onclick = () => {
        li.style.textDecoration="line-through";
    }
    li.appendChild(btn);
    document.getElementById("list").appendChild(li)
    document.getElementById("task").value="";

}