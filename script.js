var popupoverlay =document.querySelector(".popup-overlay")
var popupbox =document.querySelector(".popup-box")
var addbutton=document.getElementById("add-popup-button")
addbutton.addEventListener("click",function(){
    popupoverlay.style.display='block'
    popupbox.style.display='block'  
})
//select container,add-book,book-title,book-author,book description.input

var container=document.querySelector(".container")
var addbook=document.getElementById("add-book")
var booktitleinput=document.getElementById("book-title-input")
var bookauthorinput=document.getElementById("book-author-input")
var bookdisinput=document.getElementById("book-dis-input")

addbook.addEventListener("click",function(event){
    event.preventDefault()
    var div=document.createElement("div")
    div.setAttribute("class","book-container")
    div.innerHTML=`<h2>${booktitleinput.value}</h2><br>
            <h5>${bookauthorinput.value} </h5>
            <p>${bookdisinput.value}</p> <br>
            <button onclick="deletebook(event)">Delete</button>`
    container.append(div)
    popupoverlay.style.display='none'
    popupbox.style.display='none'  
})

function deletebook(event){
    event.target.parentElement.remove()
}