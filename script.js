console.log("JS is connected XD");
let title = document.getElementById("title");
let taskInput = document.getElementById("taskInput");
let addbtn = document.getElementById("addbtn");
let message = document.getElementById("message");
let TaskList = document.getElementById("TaskList");
let taskcount = document.getElementById("taskcount")
let count = 0 ;

addbtn.addEventListener("click", function(){
    let tasktext = taskInput.value
    if(tasktext === "" ){
        message.textContent="Please enter a task XD"
        return;
    }
    let li = document.createElement("li")
    let taskspan= document.createElement("span")
    taskspan.textContent = tasktext

    let noteInput = document.createElement("input")
    noteInput.type="text"
    noteInput.placeholder="Add Note :3"

    let deletebtn = document.createElement("button")
    deletebtn.textContent = "Delete"
    
    li.appendChild(taskspan)
    li.appendChild(noteInput)
    li.appendChild(deletebtn)
    TaskList.appendChild(li)

    count++
    taskcount.textContent = count
    message.textContent = "Task Added Successfully :)"

    taskInput.value = ""
    deletebtn.addEventListener("click", function(){
        li.remove()
        count--;
        taskcount.textContent = count
        message.textContent = "Task Deleted :D"
    })
})