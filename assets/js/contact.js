let cartdata ={}
let username = null

function getlocalcartdata() {
    cartdata = JSON.parse(localStorage.getItem("cart")) || {}
    for (const key in maindata) {
        if(maindata[key].islogined){
            username = key
            return
        }
       
    }
}

function savelocalcartdata() {
    localStorage.setItem("cart", JSON.stringify(cartdata))
}


function getusercart() {
    return cartdata[username]
}


function findproduct(arr) {
    let productss = []    
    console.log(arr)
    for (const element of products) {
        for (const arrelement of arr) {
           
            if (element.slug == arrelement.slug) {
                element.quantity = arrelement.qyt
                productss.push(element)
                break
            }
        }

    }
console.log(productss)
    return productss
}

function donateshowproducts (product) {
    console.log(product)
    let basicmain = document.getElementById("basic_main")
    for (const element of product) {
        basicmain.innerHTML +=`
        <div class="basic">
                            <div class="basic_inner1">
                                <img class="imageinner" src="${element.img[0]}" alt="">
                            </div>
                            <div class="basic_inner2">

                                <div class="basic_basic">
                                    <div class="basic_1">
                                        <div class="para_basic">
                                            <p class="paragraph" >${element.name}</p>
                                            <p class="paragraph_black" >${element.colors[0].colorName}/${element.sizes[0].size}</p>
                                        </div>
                                        <div>
                                           <p class="paragraph" ><U>Change</U></p> 
                                        </div>


                                    </div>

                                    <div class="basic_2">

                                        <div>
                                            <p class="paragraph_1">${element.quantity}</p>
                                        </div>
                                        <div>
                                            <p class="paragraph">${element.priceWithDiscount}</p>
                                        </div>


                                    </div>
                                </div>



                            </div>

                        </div>`
        
    }
}


document.addEventListener("DOMContentLoaded",()=>{
    getlocalcartdata()
    let usercartdata =getusercart()

    let cartproducts = findproduct(usercartdata)
    donateshowproducts(cartproducts)
    subtotal(cartproducts)
})

function subtotal(arr) {
    let subtotalprice = 0
    for (const element of arr) {
        console.log(element.quantity)
        subtotalprice += (Number(element.priceWithoutDiscount)*Number(element.quantity))
    }
    document.getElementById("Subtotal").textContent = `$${subtotalprice}`
    document.getElementById("discount").textContent = `$${Math.ceil((subtotalprice * 20) / 100)}`
    document.getElementById("total").textContent = `$${subtotalprice - Math.ceil((subtotalprice * 20) / 100)}`

}   


let shipping= document.querySelector(".ship1")
shipping.addEventListener("click",()=>{
    shipping.textContent="Order confirm"
    shipping.style.backgroundColor="black"
    shipping.style.color="white"
    shipping.style.fontSize="20px"
   
})