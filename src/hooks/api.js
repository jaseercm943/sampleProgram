api=(url)=>{
   fetch(url).then(res=>{
    res.json().then(result)
   })
   return 
}