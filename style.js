let form = document.querySelector("#form");
let input = document.querySelector("#input");
let ul = document.querySelector("#Lists");
let p = document.querySelector("#p");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // refreshni to'xtatadi
    let value  = input.value.trim()

      
    
    if (value === "") {
        p.textContent="Iltimos text kiriting❌"
        setTimeout(function(){
            p.textContent = ""
         }, 1000)


    } else {
        let li = document.createElement("li");
        li.textContent = input.value;
    
        // delete button
        let btn = document.createElement("button");
        btn.textContent = "🗑️";
    
        
        li.appendChild(btn);
        ul.appendChild(li);
        
        input.value = "";
    };

});

 

ul.addEventListener("click", (e) => {
    if (e.target.tagName == "BUTTON") {
        e.target.parentElement.remove()
    }
});