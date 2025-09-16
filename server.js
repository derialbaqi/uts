const express = require('express')
const cors = require('cors')
const port = 2003

const sequelize = require('./db.config')
sequelize.sync().then(()=> console.log('ready'))

const userEndpoint = require('./routes/users')
const listEndpoint = require('./routes/user_list')


const app = express()
app.use(cors())
app.use(express.json())

//list endpoint 
app.use('/users', userEndpoint)
app.use('/list', listEndpoint)


app.listen(port,  () => console.log(`running server on port ${port}`))