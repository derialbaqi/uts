const express = require('express')
const router = express.Router()
const UserModel = require('../models/users')
const bcrypt = require ('bcrypt')
const passwordCheck = require('../utils/passwordCheck')

//Routing  endpoint users utama
router.get('/', async(req, res) => {
    const users = await UserModel.findAll()
    res.status(200).json({
        data : users,
        metadata : "baca data users success"
    })
})

//Endpoint Method Post / Create Data
router.post('/register', async(req, res) => {
    
    const {nim, nama, password} = req.body
    
    const encryptedPassword = await bcrypt.hash(password, 10)

    const users = await UserModel.create({
        nim, nama, password: encryptedPassword
    })

    res.status(200).json({
        status : 200,
        data : users,
        metadata : "Data users berhasil ditambah "
    })
})

//endpoint Method Post / Login Mahasiswa
router.post('/login',async(req,res)=>{
    const {nim,password} = req.body
    const check = await passwordCheck(nim,password)
    if(check.compare === true){
        res.status(200).json({
            users: check.dataUser,
            metadata:"Login Berhasil"
        })
    }else{
        res.status(400).json({
            error:"Data Invalid"
        })
    }
})
//update mahasiswa
router.put("/update", async (req, res) => {
    const { nim, password, passwordBaru } = req.body;
    const check = await passwordCheck(nim, password);
  
    if (check.compare) {
      // Password lama sesuai, lanjutkan dengan pembaruan
      const encryptedPassword = await bcrypt.hash(passwordBaru, 10); // Enkripsi password baru
      
      const updatedUser = await UserModel.update(
        { password: encryptedPassword },
        { where: { nim: nim } }
      );
      
      if (updatedUser[0] === 1) {
        // Pembaruan berhasil
        res.status(200).json({
          metadata: "Password pengguna berhasil diperbarui",
        });
      } else {
        // Tidak ada pengguna yang diperbarui (mungkin nim tidak ditemukan)
        res.status(404).json({
          error: "Pengguna tidak ditemukan",
        });
      }
    } else {
      // Password lama tidak sesuai
      res.status(400).json({
        error: "Password lama tidak sesuai",
      });
    }
});
  

router.delete("/delete", async (req, res) => {
    const { nim, password } = req.body;
  
    const check = await passwordCheck(nim, password);
  
    if (check.compare == true) {
      const users = await UserModel.destroy({ where: { nim: nim } });
      res.status(200).json({
        deleted: users,
        metadata: "User Deleted From Database👌",
      });
    } else {
      res.status(404).json({
        error: "Please Try Again!",
      });
    }
  });

module.exports = router