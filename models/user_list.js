const {Model, DataTypes} = require('sequelize')
const sequelize = require('../db.config')

class List extends Model { }

List.init({
    id:{
        allowNull:false,
        autoIncrement:true,
        primaryKey:true,
        type:DataTypes.INTEGER
    },
    nim:{
        type: DataTypes.STRING,
        
    },
    kegiatan:{
        type: DataTypes.STRING
    },
    status :{
        type: DataTypes.ENUM('aktif', 'tidak aktif'),
        defaultValue: 'aktif',
    },
    tanggal : {
        type : DataTypes.STRING
    }
},{
    sequelize,
    modelName : 'UserList'
})

module.exports = List