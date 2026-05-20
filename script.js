let input = document.querySelector("#input");
let button = document.querySelector("#button");
let lists = document.querySelector("#lists");

button.addEventListener("click", function(){
    if(input.value.trim() !== ""){
        let li = document.createElement("li");
        li.textContent = input.value;

        let close = document.createElement("i");
        close.innerHTML = `<i class="ri-close-large-fill"></i>`;
        close.addEventListener("click", function(){
            li.remove();
            close.remove();
        })

        lists.appendChild(close);
        lists.appendChild(li);
        input.value = "";
        lists.style.cursor = "pointer";
    }
    else{
        alert("Please enter an item.");
    }
})

lists.addEventListener("click", function(dets){
    if(dets.target.tagName === "LI"){
        dets.target.classList.toggle("strikeThrough");
    }
})