let maindata = {}
 
let login = document.getElementById('login')
let overlayProfile = document.getElementById('overlay-profile')
let signup = document.getElementById('signup')
let overlayLogin = document.getElementById('overlay-login')
let registration = document.getElementById('registration')
let overlayRegi = document.getElementById('overlay-regi')
let loginn = document.getElementById('loginn')
let actionbtn = document.getElementById('actionbtn')
let loginaction = document.getElementById('login-action')
let toast=document.querySelector('.container_main')
let cross =document.getElementById('cross')
let userName= document.getElementById('userName')
let logout =document.getElementById('logout')
let searchbtn= document.getElementById('searchbtn')
let input=document.querySelector(".search_input")
let searchinput=document.getElementById('searchinput')

let bandage= document.getElementById("bandage")

function bandagebtn(){
bandage.addEventListener("click",()=>{
    window.location.href="/index.html?q="
})
}
bandagebtn()


overlayProfile.addEventListener('click', (e) => {
    e.stopPropagation()
})
overlayLogin.addEventListener('click', (e) => {
    e.stopPropagation()
})
overlayRegi.addEventListener('click', (e) => {
    e.stopPropagation()
})


login.addEventListener('click', (e) => {
    e.stopPropagation()
    overlayProfile.style.display = 'block'


})

signup.addEventListener('click', (e) => {
    e.stopPropagation()
    overlayLogin.style.display = "block"
    overlayProfile.style.display = 'none'

})

registration.addEventListener('click', (e) => {
    e.stopPropagation()
    overlayRegi.style.display = "block"
    overlayLogin.style.display = "none"
})


loginn.addEventListener('click', (e) => {
    e.stopPropagation()
    overlayLogin.style.display = "block"
    overlayRegi.style.display = "none"

})

cross.addEventListener('click',()=>{
    toast.classList.remove('active')
})
 

document.addEventListener('click', () => {
    overlayProfile.style.display = 'none'
    overlayLogin.style.display = "none"
    overlayRegi.style.display = "none"
    searchinput.style.display="none"
   
    
   


})



function handlelogin(enterUsername){
    for (const key in maindata) {
        maindata[key].islogined=false
    }
    maindata[enterUsername].islogined=true
    savedatatolocal(maindata)
    
}


function handelshowuser (username =undefined){
    if (username){
        userName.textContent="Hello" +" "+ username
        signup.style.display="none"
        logout.style.display="block"
    } else{
        userName.textContent="hello user"
        signup.style.display="block"
        logout.style.display="none"
    }
}



    logout.addEventListener("click",()=>{
        for (const key in maindata) {
            maindata[key].islogined = false   
        }
         savedatatolocal()
        handelshowuser()
       
    })
    



function getdatafromlocal() {
    maindata = JSON.parse(localStorage.getItem('user')) || {}
    
}


function savedatatolocal() {
    localStorage.setItem('user', JSON.stringify(maindata))
}

document.addEventListener('DOMContentLoaded', () => {
    let loder = document.getElementById('overlay-loder')
    loder.classList.add('active')

    setTimeout(()=>{
        loder.classList.remove("active")
    },1000)
    getdatafromlocal()
    for (const key in maindata) {
        if (maindata[key].islogined){
             handelshowuser(key)
             break
            
        } 
        
    }
   
})  

actionbtn.addEventListener('click',async () => { 
    overlayRegi.style.display = "none"


    // get registration data 
    let username = document.getElementById('username')
    let useremail = document.getElementById('useremail')
    let userpassword = document.getElementById('userpassword')
    let userrepassword = document.getElementById('userrepassword')
    let usernumber = document.getElementById('usernumber')



    maindata[username.value] = {
        username: username.value,
        email: useremail.value,
        password: userpassword.value,
        repassword: userrepassword.value,
        number: usernumber.value,
        islogined: true
    }

    let userData = {
      username:  username.value,
      email: useremail.value,
      phoneNumber: "1234567765",
      password:userpassword.value,
      role: "user"
   }
   console.log(userData)
   let responseUser = await createuser(userData)
   console.log(responseUser)
//    document.getElementById('actionbtn').reset()
})

loginaction.addEventListener('click', async() => {
    overlayLogin.style.display = "none"
let enterUsername = document.getElementById('enterUsername')
let enterPassword = document.getElementById('enterPassword')
formlogin(enterUsername.value, enterPassword.value)
let login = {
      username: enterUsername.value,
      password: enterPassword.value,
   }
   console.log(login)
   let UserLogin = await loginuser(login)
   console.log(UserLogin)

   
   
    })
 

 function formlogin(fullname , password){
         if (maindata[fullname]) {
        if (maindata[fullname].password == password) {
            // toast.classList.add('active')
            showtoast('success',"login successfully...")
            handlelogin(fullname)
    
        }
        else {
            showtoast('error',"password not match")
           
        }

    }
    else {
        showtoast('error',"no user found")
        
    }
}


document.addEventListener('keypress',(e)=>{
    if(e.key == "Enter") {
        if(input.value.trim()==""){
            return
        }else{
            window.location.href="/pages/shop.html?q="+encodeURIComponent(input.value.trim())
        }
    }
})



// searchbar 
searchbtn.addEventListener('click',(e)=>{
    e.stopPropagation()
    searchinput.style.display="block"
})

searchinput.addEventListener('click',(e)=>{
    e.stopPropagation()
})

let cartnav =document.getElementById("cartnav")
    cartnav.addEventListener("click",()=>{
     window.location.href = "/pages/cart.html"
})
