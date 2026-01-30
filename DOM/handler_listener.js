let listener_btn = document.getElementById("listener")
let handler_btn = document.getElementById("handler")

console.log(listener_btn);
console.log(handler_btn);

// listener_btn.addEventListener("click", function(){
//     alert('First Listener')
// })
// listener_btn.addEventListener("click", function(){
//     console.log('Second Listener')
// })


// // it will override, both handler will execute but last one will show
// handler_btn.onclick = function() {
//     console.log("First Handler");        
// }
// handler_btn.onclick = function() {
//     console.log("Second Handler");        
// }


let image = document.querySelector("img");
image.addEventListener("mouseover", function() {
    image.src = "./img1.jpg"
})
image.addEventListener("mouseout", function() {
    image.src = "./img.jpg"
})
console.log(image);
