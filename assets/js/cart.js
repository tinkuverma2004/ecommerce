// const { useReducer } = require("react")

let username = null
let cartdata = {}


function getlocalcartdata() {
    cartdata = JSON.parse(localStorage.getItem("cart")) || {}
}

function savelocalcartdata() {
    localStorage.setItem("cart", JSON.stringify(cartdata))
}

function getusercart() {
    return cartdata[username]
}

function findproduct(arr) {
    let productss = []    
    for (const element of products) {
        for (const arrelement of arr) {
            if (element.slug == arrelement.slug) {
                element.quantity = arrelement.qyt
                productss.push(element)
                break
            }
        }

    }

    return productss
}

document.addEventListener("DOMContentLoaded", () => {
    checklogin()
    getlocalcartdata()
    let usercartdata = getusercart()
    // console.log(usercartdata)
    let cartproducts = findproduct(usercartdata)
    cartshowproducts(cartproducts)
    subtotal(cartproducts)
})


function checklogin() {
    for (const key in maindata) {
        if (maindata[key].islogined) {
            username = key
            return
        }
    }
    window.location.href = "/index.html"
}


function cartshowproducts(product) {
    let cart_items = document.getElementById("cart_item")
    for (const element of product) {
        cart_items.innerHTML += `
        
         <!-- PRODUCT 1 -->
            <div class="card_x">
                <div class="close-btn" data-slug="${element.slug}">×</div>
                <img class="cartimg" src="${element.img[0]}">

                <div class="side-panel">
                    <div class="size-box">L</div>
                    <div class="color-box"></div>
                    <div class="qty">
                        <button class="plus" data-slug ="${element.slug}" >+</button>
                        <button id="${element.slug}" >${element.quantity}</button>
                        <button class="minus" data-slug ="${element.slug}" >-</button>
                    </div>
                </div>

                <div class="text-area">
                    <div class="category">${element.subCategory}</div>
                    <div class="product-name">${element.name}</div>
                    <div class="price" id="price-${element.slug}" >$${element.priceWithoutDiscount}</div>
                </div>
            </div>

          `
    }
    handelcontrolerclick()
    
}
function removedollar(text){
    return text.slice(1,text.length)
}

function ChnagePrice(price,sign){
  let numprice=Number(price)
  let subtotal=document.getElementById("Subtotal")
   let subtotalPrice=Number(removedollar(subtotal.textContent))

   if(sign=="+"){
    subtotalPrice +=numprice
  }else{
     subtotalPrice -=numprice

   }

   subtotal.textContent="$"+subtotalPrice
document.getElementById("discount").textContent=`$${Math.ceil((subtotalPrice*20)/100)}`
document.getElementById("total").textContent=`$${subtotalPrice-Math.ceil((subtotalPrice*20)/100)}`
}


function handelcontrolerclick() {
    let allminus = document.querySelectorAll(".minus")
    let allplus = document.querySelectorAll(".plus")

    allminus.forEach(btn => {
        btn.addEventListener("click", () => {
            let slug = btn.getAttribute("data-slug")
            let qyt = document.getElementById(slug)
           let price= document.getElementById("price-"+slug)
            let currentQty = Number(qyt.textContent)
            if (currentQty > 1) {
                qyt.textContent = currentQty - 1
  
                  let usercartdata=getusercart()
                for(const element of usercartdata){
                    if(element.slug ==slug){
                        element.qyt=currentQty-1
                        break
                    }
                }
                savelocalcartdata()
                ChnagePrice(removedollar(price.textContent),"-")
              
            }
            // qyt.textContent=Number(qyt.textContent)-1

        })
    })
    allplus.forEach(btn => {
        btn.addEventListener("click", () => {
            let slug = btn.getAttribute("data-slug")
            let qyt = document.getElementById(slug)
            let price= document.getElementById("price-"+slug)
            qyt.textContent = Number(qyt.textContent) + 1
              let usercartdata=getusercart()
                for(const element of usercartdata){
                    if(element.slug ==slug){
                        element.qyt=Number(qyt.textContent)
                        break
                    }
                }
                savelocalcartdata()
            ChnagePrice(removedollar(price.textContent),"+")
           
            
 
        })
    })

     let closebtn=document.querySelectorAll(".close-btn")
    
    closebtn.forEach(btn=>{
        btn.addEventListener("click",function(){
            let slug= this.getAttribute("data-slug")
            for(const element of cartdata[username]){
                if(element.slug==slug){
                    let index=cartdata[username].indexOf(element)
                    cartdata[username].splice(index,1)
                    savelocalcartdata()
                    window.location.reload()
                }
            }
            this.parentElement.remove()
            
        })
    })

}



function subtotal(arr) {
    let subtotalprice = 0
    for (const element of arr) {
        subtotalprice += (Number(element.priceWithoutDiscount))
    }
    document.getElementById("Subtotal").textContent = `$${subtotalprice}`
    document.getElementById("discount").textContent = `$${Math.ceil((subtotalprice * 20) / 100)}`
    document.getElementById("total").textContent = `$${subtotalprice - Math.ceil((subtotalprice * 20) / 100)}`

}

let continuebtn = document.querySelector(".continue-btn")
continuebtn.addEventListener("click",()=>{
    window.location.href="/pages/contact.html?"
})


   



