// let h2 = document.querySelector("h2")
// console.dir(h2.innerText)

// h2.innerText = h2.innerText + " from Apna college"
// console.dir(h2.innerText)



// let divs = document.querySelectorAll(".box")

// let idx = 1;
// for(div of divs){
//     div.innerText = `new value is : ${idx}`;
//     idx++;
// }




// let div = document.querySelector("div")
// console.log(div)

// let id = div.getAttribute("id")
// console.log(id)



// let name = div.getAttribute("name")
// console.log(name)



// let para = document.querySelector("p")
// console.log(para.setAttribute("class","newClass"))





// let div = document.querySelector("div");
// div.style.backgroundColor = "green";







// let newBtn = document.createElement("button")
// newBtn.innerText = "Click Me!"
// console.log(newBtn)



// let div = document.querySelector("div")
// div.prepend(newBtn)





// let newButton = document.createElement("button")
// newButton.innerText = "Click ME!"
// newButton.style.color = "white"
// newButton.style.backgroundColor = "red"

// document.querySelector("body").append(newButton)









// let para = document.querySelector("p")
// para.classList.add("newClass")








let modeBtn = document.querySelector("#mode");
let currMode = "light";
modeBtn.addEventListener("click",() => {
    if(currMode == "light"){
        currMode = "dark"
        document.querySelector("body").style.backgroundColor = "black"
    }
    else{
        currMode = "light"
        document.querySelector("body").style.backgroundColor = "white"

    }
    console.log(currMode)
})








