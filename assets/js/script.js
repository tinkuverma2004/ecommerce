let index =1

// get from html 

let bannercontainer=document.getElementById('bannercontainer')
let product=document.getElementById('prdct')

let morebtn = document.getElementById("morebtn")
let createbtn=document.getElementById("create")
let place=document.getElementById("place")


// createbtn.addEventListener("click",async()=>{
//     try {
//        await createschema(); 
//        place.textContent="schema created!"
//     } catch (err) {
//        console.log(err.message) 
//        place.textContent="error"
//     }
// });
// banner 
 function showbanner(){
    for (const element of banner) {
        bannercontainer.innerHTML+=`
         <div class="mainx">
            <div class="main_inner">
                <div class="main_left">
                    <p class="winter_head">${element.offer}</p>
                    <h1 class="mega_head">${element.heading}</h1>
                    <p class="para1">${element.description}</p>
                    <button class="shopbtn">SHOP NOW</button>
                </div>
                <div class="main_right">
                    <img class="girl" src="${element.img}" alt="">
                </div>
            </div>
        </div>

        `   
    }
    setInterval(()=>{
       if(index>banner.length-1){
        index=1
        startslider(index)
       }
       else{
        startslider(index)
        index++
       }
       
    },3000)
 }

 showbanner()


 function startslider(index){
    let mainx=document.querySelectorAll('.mainx')
    console.log(index)
    mainx.forEach (main=>{
        let width =Math.ceil((main.offsetWidth))
        console.log(width * index)
        main.style.transform = `translateX(-${width * index}px)`
    })

 }


//  homeproduct 


 function showproducttotal(arr){
    for (const element of arr) {
         product.innerHTML+=`
        <div class="tshirt_box " data-slug=${element.slug}   >
                <div class="tshirt_image"><img src="${element.img[0]}" ></div>
                <div class="tshirt_content">

                    <div class="tshirt_left">
                        <p class="para_height"><b>${element.name}</b></p>
                        <p class="para_height">${element.category} ${element.subCategory}</p>
                    </div>
                    <div class="tshirt_right">
                        <p>$${element.priceWithDiscount}</p>
                    </div>
                </div>
            </div>
    `    
    }
 }

 showproducttotal(products.slice(0,3))

 function handelproductclick (){
    document.querySelectorAll('.tshirt_box').forEach((x)=>{
    x.addEventListener('click',()=>{
       let slug =x.getAttribute('data-slug')
       window.location.href='/pages/product.html?slug='+slug
    })
 })

}


handelproductclick()


 
function morebtnn(){
    morebtn.addEventListener("click",()=>{
        showproducttotal(products.slice(3,51))

    })
    

}
morebtnn()
 

