//  productcart 
let productcart = document.getElementById('productcart')
let productarray = []
let tabindex = 1
let cartinput = document.getElementById("cart_input")
let two = document.getElementById("two")

document.addEventListener("DOMContentLoaded", () => {
    let quary = new URLSearchParams(window.location.search)
    let q = (quary.get("q"))

    findproduct(q)
    // let products=productarray.slice((tabindex-1)*12,(tabindex*12)-1)c 
    showcartproduct(productarray.slice((tabindex - 1) * 12, (tabindex * 12)))
    console.log(Math.ceil(productarray.length / 12))
    showPageNumber(productarray.length)
})
function findproduct(q = null) {
    if (q == null) {
        productarray = products
    } else {
        for (const element of products) {

            if (element.name.toLowerCase().includes(q.toLowerCase()) || element.category.toLowerCase().includes(q.toLowerCase()) || element.subCategory.toLowerCase().includes(q.toLowerCase())) {

                productarray.push(element)
                cartinput.value = q
            }

        }
    }
}

function showcartproduct(arr) {
    productcart.innerHTML = ""
    for (const element of arr) {
        productcart.innerHTML += `
        <div class="tshirt_box " data-slug=${element.slug}  >
                <div class="tshirt_image"><img src="${element.img[0]}" alt=""></div>
                <div class="tshirt_content">

                    <div class="tshirt_left">
                        <p class="para_height"><b>${element.name}</b></p>
                        <p class="para_height">${element.category} ${element.subCategory}</p>
                    </div>
                    <div class="tshirt_right">
                        <p>$${element.priceWithDiscount}</p>
                    </div>
                </div>
            </div>`

    }
    handelproductclick()
}


function handelNextPreButton() {
    let next = document.getElementById("next")
    let previous = document.getElementById("previous")

    next.addEventListener("click", () => {
        
        if(tabindex>=5){
            showtoast('error',"no more product")
            tabindex--
        }

         loderr()
        tabindex++
        showcartproduct(productarray.slice((tabindex - 1) * 12, (tabindex * 12)))

    })
    previous.addEventListener("click", () => {
         let pageNumber = document.querySelectorAll(".page-number")
        console.log("number",pageNumber);

         pageNumber.forEach(number => {
        number.addEventListener("click", () => {

            console.log(number);

            pageNumber.forEach(number=>number.classList.remove('one'))
            number.classList.add("one")
        })

    })


         if(tabindex<=1){
            showtoast('error',"no more product")
            tabindex++
        }
         loderr()
        tabindex--
        showcartproduct(productarray.slice((tabindex - 1) * 12, (tabindex * 12)))

    })
}
// showcartproduct(products.slice(1,12))

function handelproductclick() {
    document.querySelectorAll('.tshirt_box').forEach((x) => {
        x.addEventListener('click', () => {
            let slug = x.getAttribute('data-slug')
            window.location.href = '/pages/product.html?slug=' + slug
        })
    })

}

function showPageNumber(numberOfProduct) {
    let PageNumberConatiner = document.getElementById("Page-number-conatiner")

    for (let index = 1; index <= Math.ceil(numberOfProduct / 12); index++) {
        PageNumberConatiner.innerHTML += `  <button id="one" class="page-number  " data-tab=${index}>${index}</button>`

    }

    
    handelNextPreButton()
    handelPageNumberClick()
}

function handelPageNumberClick() {
    let pageNumber = document.querySelectorAll(".page-number")
    console.log("number",pageNumber);
    
    pageNumber.forEach(number => {
        number.addEventListener("click", () => {

            console.log(number);
            
            pageNumber.forEach(number=>number.classList.remove('one'))
            number.classList.add("one")
            loderr()

            let tab = number.getAttribute("data-tab")
            tabindex = tab
            showcartproduct(productarray.slice((tabindex - 1) * 12, (tabindex * 12)))
        })
    })
}

function loderr() {
    let loder = document.getElementById('overlay-loder')
    loder.classList.add('active')

    setTimeout(() => {
        loder.classList.remove("active")
    }, 1000)

}



