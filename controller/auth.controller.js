
const API_KEY="sk_all_lic3087c7e2d5b3e9d63413ab784b39674626f39946d2a3d32"
const AUTH_API="https://www.backcrafter.shop/api/v1/user"
const SCHEMA_API="https://www.backcrafter.shop/api/v1/schema"
const STORE_API="https://www.backcrafter.shop/api/v1/store"



async function createuser(data) {
    let response=await fetch(`${AUTH_API}/create`,{
        method:"POST",
        headers:{
            "content-type":"application/json",
            "api-key":API_KEY
        },
        body:JSON.stringify({...data})
    })
    return await response.json()
}




async function loginuser(data) {
    let response=await fetch(`${AUTH_API}/login`,{
        method:"POST",
        headers:{
            "content-type":"application/json",
            "api-key":API_KEY
        },
        body:JSON.stringify({...data})
    })
    return await response.json()
}

