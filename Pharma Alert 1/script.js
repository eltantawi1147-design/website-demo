const medType = document.getElementById("medType")
const medUnit = document.getElementById("medUnit")
const addBtn = document.getElementById("addBtn")
const medList = document.getElementById("medList")
const search = document.getElementById("search")

let medicines = []

medType.addEventListener("change",function(){

const solid = ["Tablet","Capsule","Suppositories"]

medUnit.innerHTML=""

if(solid.includes(this.value)){

medUnit.innerHTML=`
<option>Box</option>
<option>Strip / Blister</option>
`

}else{

medUnit.innerHTML=`
<option>Box</option>
`

}

})

addBtn.onclick=function(){

const name = document.getElementById("medName").value
const type = medType.value
const unit = medUnit.value
const qty = document.getElementById("medQty").value
const exp = document.getElementById("medExp").value
const rem = document.getElementById("medRem").value

if(!name || !exp) return alert("Fill all fields")

medicines.push({
name,type,unit,qty,exp,rem
})

render()

}

function render(){

medList.innerHTML=""

medicines.forEach(m=>{

let today = new Date()
let exp = new Date(m.exp)

let daysLeft = Math.floor((exp-today)/(1000*60*60*24))

let div = document.createElement("div")

div.className="medicine"

div.innerHTML=`

<b>${m.name}</b>

<div class="small">

Unit: ${m.unit} • Exp: ${exp.toLocaleDateString()} • Qty: ${m.qty} • ${daysLeft} days left

</div>

`

medList.appendChild(div)

})

}

search.addEventListener("input",function(){

const value = this.value.toLowerCase()

const filtered = medicines.filter(m =>
m.name.toLowerCase().includes(value)
)

medList.innerHTML=""

filtered.forEach(m=>{

let today = new Date()
let exp = new Date(m.exp)

let daysLeft = Math.floor((exp-today)/(1000*60*60*24))

let div = document.createElement("div")

div.className="medicine"

div.innerHTML=`

<b>${m.name}</b>

<div class="small">

Unit: ${m.unit} • Exp: ${exp.toLocaleDateString()} • Qty: ${m.qty} • ${daysLeft} days left

</div>

`

medList.appendChild(div)

})

})