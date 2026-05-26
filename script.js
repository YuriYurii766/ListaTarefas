var input = document.getElementById("taskInput");
var btnadd = document.getElementById("addTaskBtn");
var list = document.getElementById("taskList");

btnadd.addEventListener("click", function(){
    var li = document.createElement("li");
    li.innerHTML = input.value;
    li.innerHTML += "<button>&times</button>";
    list.appendChild(li);
    var btnRemove = li.querySelector("button");
    btnRemove.addEventListener("click", function(){
        li.remove();
    });
})