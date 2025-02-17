async function main(){
    const resp=await fetch("https://dummyjson.com/products")
    const  result = await resp.json()
    console.log("main:"+ result);
}
main()