function showInfo(){

let name = document.getElementById("name").value
let age = document.getElementById("age").value
let city = document.getElementById("city").value

let text = `Salom ${name}! 
Siz ${age} yoshdasiz. 
Siz ${city} shahrida yashaysiz.`

document.getElementById("result").innerText = text

}