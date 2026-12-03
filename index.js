import c from "cors"
import express from "express"
import {MongoClient} from "mongodb"

const app = express()

app.get("/regist-client", (req, res)=> {
    res.send("Cliente registrado")
})
app.get("/edit-client", (req, res)=> {
    res.send("cliente editado")
})

app.listen(3000)