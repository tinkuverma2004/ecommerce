const API_KEY="sk_all_lifc9c4eded8a8551789f7c291ed309165988ae7a9fbf45556"
const SCHEMA_API="https://www.backcrafter.shop/api/v1/schema"

async function createschema(Schema){
arguments
     let response= await fetch(`${SCHEMA_API}/create`,{
        method:"POST",
        headers:{
            "content-type":"application/json",
            "api-key":API_KEY
        }, 
        body:JSON.stringify(Schema)
    })
    let responseData=await response.json()
    console.log(responseData)
}

let orderSchema ={
  name:"User_order",
  fields:[
    {name:"user_id", type:"string" , required:"true"},
    { name:"orders",type:"array", fields:[
       {name:"quantity", type:"number" },
       {name:"product_slug", type:"string" },


    ]}
  ]
} 

let cartSchema ={
  name:"User_cart",
  fields:[
    {name:"user_id", type:"string" , required:true},
    {name:"products" , type:"array" , fields:[{name:"product-slug", type:"string"},
       {name:"quantity", type:"number" },
       {name:"cart_total", type:"number" },

    ]}
  ]
}

const ProductsSchema = {
  
  "name": "productss",
  "fields": [
    {
      "name": "name",
      "type": "string",
      "required": true
    },
    {
      "name": "priceWithDiscount",
      "type": "number",
      "required": true
    },
    {
      "name": "priceWithoutDiscount",
      "type": "number",
      "required": true
    },
    {
      "name": "discountPercent",
      "type": "number",
      "required": true
    },
    {
      "name": "description",
      "type": "string",
      "required": true
    },
    {
      "name": "colors",
      "type": "array",
      "required": true,
      "fields": {
        "type": "object",
        "properties": [
          {
            "name": "colorName",
            "type": "string",
            "required": true
          },
          {
            "name": "colorCode",
            "type": "string",
            "required": true
          },
          {
            "name": "stock",
            "type": "number",
            "required": true
          }
        ]
      }
    },
    {
      "name": "sizes",
      "type": "array",
      "required": true,
      "fields": {
        "type": "object",
        "properties": [
          {
            "name": "size",
            "type": "string",
            "required": true
          },
          {
            "name": "priceIncrease",
            "type": "number",
            "required": true
          },
          {
            "name": "stock",
            "type": "number",
            "required": true
          }
        ]
      }
    },
    {
      "name": "img",
      "type": "array",
      "required": true,
    },
    {
      "name": "category",
      "type": "string",
      "required": true
    },
    {
      "name": "subCategory",
      "type": "string",
      "required": true
    },
    {
      "name": "fabric",
      "type": "string",
      "required": true
    },
    {
      "name": "slug",
      "type": "string",
      "required": true
    }
  ]
}



async function createproductdata(schema, data) {
    let response = await fetch(`https://www.backcrafter.shop/api/v1/store/bulkcreate`, {
        method: "POST",
        headers: {
            "content-type": "application/json",
            'api-key': "sk_all_lifc9c4eded8a8551789f7c291ed309165988ae7a9fbf45556",
        },
        body: JSON.stringify({
            schema: schema,
            data: data
        })
    })
    let responsedata = await response.json()
    console.log(responsedata)
    return {
        response: responsedata,
        code: response.status
    }
}