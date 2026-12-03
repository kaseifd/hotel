import c from "cors"
import express from "express"
import {MongoClient} from "mongodb"

const app = express()

app.use(c())
app.use(express.urlencoded({extended:false}))
app.use(express.json())

app.get("/regist-client", (req, res)=> {
    res.send("Cliente registrado")
})
app.get("/edit-client", (req, res)=> {
    res.send("Cliente editado")
})

app.get("/check-in", (req, res)=> {
    res.send("Ha llegado el cliente")
})

app.listen(3000)