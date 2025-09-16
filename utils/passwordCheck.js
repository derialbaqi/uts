const bcrypt = require('bcrypt')   
const UserModel = require('../models/users')

const passwordCheck = async(nim, password) => {
    const dataUser  = await UserModel.findOne({ where: { nim: nim } })  
    const compare = await bcrypt.compare(password, dataUser.password)
    return {compare, dataUser}
}

module.exports = passwordCheck 