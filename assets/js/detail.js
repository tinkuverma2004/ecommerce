let slug;

let cartdata={}







// dom content 
document.addEventListener('DOMContentLoaded', () => {

    let quary = new URLSearchParams(window.location.search)
    slug = quary.get('slug')
    getcartdata()
    let product = findproduct(slug)
    showIntoHTML(product)
})
//   slug 
function findproduct(slug) {
    for (const element of products) {
        if (element.slug == slug) {
            return element
        }

    }
}

// small image get 
function getImage() {
  let threeimg = document.querySelectorAll('.threeimg')
  let main_image = document.getElementById('main_image')
  threeimg.forEach((image) => {
    image.addEventListener("click", () => {
      let imageTag = image.querySelector('img')
      main_image.src = imageTag.src

    })
  })
}

// show small image 
function showImages(arr) {
  let gallery = document.getElementById("gallery")
  for (const element of arr) {
    gallery.innerHTML += `
  <div class="threeimg"> <img class="imgx1" src="${element}" alt=""></div>
  
  
  `
  }
  getImage()
}


//  show product 
let producontainer = document.getElementById('product_container')

function showIntoHTML(product) { 

    producontainer.innerHTML = `
    <div class="product_main">
            <div class="product_left">
        
                <div class="product_image">
                    <img class="prdct_image"  id="main_image" src="${product.img[0]} "alt="">
                    <div  ><i id="heart"  class="fa-regular fa-heart fa-2xl heart" style="color:black;" ></i></div>
                    
                   
                    
                </div>
                <div class="product_img" id="gallery">
                    
                  
                    
                </div>
        
        
            </div>
            <div class="product_right">
                <div class="product_inner">
                    <div class="abstract_main">
                        <div class="abstract">
                            <p>${product.name}</p>
                            <p>$${product.priceWithDiscount}</p>
                        </div>
                        <div class="mrp">
                            <p class="clr">MRP incl.of all taxes</p>
                        </div>
        
                        <div class="relax">
                            <p>Relaxed-fit shirt. Camp collar and short sleeves. Button-up front.</p>
                        </div>
                    </div>
        
                    <div class="color_main">
                        <div class="color">
                            <p>Color</p>
                            <div class="color_icon" id="colorbtn">
                               
                                
        
                            </div>
                        </div>
        
                        <div class="sizz">
                            <p class="clr">Size</p>
                            <div class="sizee" id="sizebtn">
                               
                            </div>
                            <p class="para_find">FIND YOUR SIZE | MEASURMENT GUIDE</p>
                        </div>
        
        
                        <div class="button">
                            <div>
                                <button class="btn" id="bttn">ADD</button>
                                 <button class="btn" id="gocart" style="display:none;">Go cart</button>
                            
                            </div>
        
                            <div class="numbr">
                                <div>
                                    <button id="decrease" class="mines"> - </button>
                                </div>
                                <div>
                                    <p id="numbers" class="pa">1</p>
                                </div>
                                <div>
                                    <button id="increase" class="mines"> + </button>
                                </div>
                            </div>


                        </div>

                    </div>


                </div>
            </div>
        </div>`
    clickbtn()
    
    productsize(product.sizes)
    productcolor(product.colors)
    clickonsize()
    clickoncolor()
    clickaddbtn()
    IconColor()
    
    showImages(product.img)


}

// counter 

let count = 0
function clickbtn() {
    let increase = document.getElementById('increase')
    let decrease = document.getElementById('decrease')
    let numbers = document.getElementById('numbers')


    increase.addEventListener('click', () => {
        //  alert('hello')
        count++;
        numbers.textContent = count;

    })

    decrease.addEventListener('click', () => {
        if (count > 1) {
            count--;
            numbers.textContent = count;
        }
    })
}

//   add btn  
function clickaddbtn() {
    let addbtn = document.getElementById('bttn')
    let gocart=document.getElementById("gocart")

    addbtn.addEventListener('click', (e) => {
        e.stopPropagation()

        let user = null;
        for (const key in maindata) {
            if (maindata[key].islogined) {
                user = key
                break;
            }
        }
        gocart.addEventListener("click",()=>{
     window.location.href = "/pages/cart.html?q="

})

        if (user == null) {
            overlayLogin.style.display = "block"
        }
        else {
            let number = document.getElementById('numbers')
            if(!cartdata[user]){
                cartdata[user]=[]
            }cartdata[user].push({
                slug:slug,
                qyt:number.textContent
            })
            savecartdata()
             showtoast('success',"add to cart successfuly...")
             addbtn.style.display="none"
             gocart.style.display="block"

        }
    })
}
// size function 
function productsize(sizes) {

    let sizebtn = document.getElementById('sizebtn')

    for (const element of sizes) {



        sizebtn.innerHTML += `
        <button class="sizex "  >${element.size}</button>
        `

    }
}

// color function 
function productcolor(color) {
    let colorbtn = document.getElementById('colorbtn')

    for (const element of color) {
        colorbtn.innerHTML += `
         <div class="colors1" style="background-color: ${element.colorCode}" ></div>
        `

    }
}
//  size of products 
function clickonsize() {
    let sizex = document.querySelectorAll('.sizex').forEach(element => {
        element.addEventListener("click", () => {
            element.classList.toggle('sizexx')
        })

    });


}
//  colors of product 
function clickoncolor() {
    let colors = document.querySelectorAll('.colors1').forEach(element => {
        element.addEventListener("click", () => {
            element.classList.toggle('colors_border')
        })

    });


}

//  get data From local 
function getdatalocal() {
    maindata = JSON.parse(localStorage.getItem('user')) || {}
    // console.log(maindata)
}
getdatalocal()

//  like btn 
function IconColor() {
    let heart_icon = document.getElementById('heart')


    heart_icon.addEventListener("click", () => {
        if (heart_icon.style.color == "black") {
            heart_icon.style.color = "red"
        } else {
            heart_icon.style.color = "black"
        }
        heart_icon.classList.toggle('fa-solid')
    })

}


function getcartdata(){
    cartdata=JSON.parse(localStorage.getItem('cart')) || {}
}

function savecartdata(){
   localStorage.setItem("cart",JSON.stringify(cartdata))
}



function showActive(){
    let 
}



