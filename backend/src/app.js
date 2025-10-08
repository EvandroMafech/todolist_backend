const express = require("express") 
const router = require("./router")
const cors = require("cors")
const path = require("path")

const app = express()  

// app.use(express.static(path.join(__dirname, "..","..", "frontend"))); // serve arquivos estáticos da pasta public
app.use(express.static(path.join("frontend"))); // serve arquivos estáticos da pasta public
app.use(cors())
app.use(express.json())
app.use(router)

module.exports = app