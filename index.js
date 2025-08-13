const express =  require('express')
const app =  express()
import path from path




app.use(express.static(path.join(__dirname,'/frontend/dist')))
app.get('/',(req,res)=>{
  const __dirname = path.resolve()
  res.sendFile(path.join(__dirname,'/frontend/dist/index.html'))
})


app.listen(5500,()=>console.log('server started'))