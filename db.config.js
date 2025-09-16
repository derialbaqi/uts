const {Sequelize} = require ('sequelize')

const sequelize =  new Sequelize('todoapp','root','',{
    dialect: 'mysql',
    host: 'localhost'
})

module.exports = sequelize