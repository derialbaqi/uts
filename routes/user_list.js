const express = require('express')
const router = express.Router()
const UserListModel = require('../models/user_list')

// Routing Endpoint untuk mendapatkan semua data user list
router.get('/', async (req, res) => {
  try {
      const userLists = await UserListModel.findAll();
      res.status(200).json({
          data: userLists,
          metadata: "Berhasil mendapatkan semua data user list"
      });
    } catch (error) {
      console.error(error);
      res.status(500).json({
          error: "Gagal mendapatkan data user list",
          metadata: error.message
      });
    }
});

// Endpoint untuk menambahkan data user list
router.post('/', async (req, res) => {
  const { nim, kegiatan, tanggal } = req.body;
  try {
    const newUserList = await UserListModel.create({
      nim: nim,
      kegiatan: kegiatan,
      tanggal: tanggal,
      status: 'aktif' // Ensure the status is set to 'aktif'
    });
    res.status(200).json({
      data: newUserList,
      metadata: "Data user list berhasil ditambahkan"
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Gagal menambahkan data user list",
      metadata: error.message
    });
  }
});

  
//Endpoint Method Get data aktif/noaktif by nim
router.get('/aktif/:nim',async (req, res) => {
    const nim = req.params.nim;
    const { Op } = require("sequelize");
    const list = await UserListModel.findOne({ 
      where: {
          [Op.and] : [
              {nim : nim},
              {status : 'aktif'}
            ]
        }
    })
    res.status(200).json({
      status : 200,
      data : list,
      metadata : `Menampilkan ${nim} dalam daftar list`
    })
  
})

router.get('/noaktif/:nim',async (req, res) => {
    const nim = req.params.nim;
    const { Op } = require("sequelize");
    const list = await UserListModel.findOne({ 
      where: {
          [Op.and] : [
              {nim : nim},
              {status : 'tidak aktif'}
            ]
        }
    })
    res.status(200).json({
        status : 200,
        data : list,
        metadata : `Menampilkan ${nim} dalam daftar list `
    })
})

  
//Endpoint Method Post / Pencarian
  router.post('/search', async(req, res) => {
    const { Op } = require("sequelize");
    const cari = await UserListModel.findAll({
        where:{
            [Op.and]:[
                {
                    nim:req.body.nim,
                }
            ]
        }
    })
 res.status(200).send(cari)

})
  
//Endpoint Method Post / Create data aktif/noaktif
router.post('/aktif',async(req,res)=>{
    const {nim,kegiatan,tanggal} = req.body
    const user_list = await UserListModel.create({
        nim,kegiatan,tanggal,status:'aktif'
    })
    res.status(200).json({
        data:user_list,
        metadata:'Data list aktif berhasil di input'
    })
})
router.post('/noaktif',async(req,res)=>{
    const {nim,kegiatan,tanggal} = req.body
    const user_list = await UserListModel.create({
        nim,kegiatan,tanggal,status:'tidak aktif'
    })
    res.status(200).json({
        data:user_list,
        metadata:'Data list tidak aktif berhasil di input'
    })
})


//Endpoint Method Put / Update Data aktif dan noaktif
router.put('/update/:id', async (req, res) => {
  const { kegiatan, tanggal } = req.body;
  const id = req.params.id;

  try {
    const [updated] = await UserListModel.update(
      { kegiatan, tanggal },
      { where: { id } }
    );

    if (updated) {
      res.status(200).send({ message: 'Task updated successfully' });
    } else {
      res.status(404).send({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).send({ message: 'Error updating task', error });
  }
});

//Endpoint Method Put / Update Data aktif dan noaktif
router.put('/updateStatus/:id', async (req, res) => {
  const { status } = req.body;
  const id = req.params.id;

  try {
    const [updated] = await UserListModel.update(
      { status },
      { where: { id } }
    );

    if (updated) {
      res.status(200).send({ message: 'status updated successfully' });
    } else {
      res.status(404).send({ message: 'Task not found' });
    }
  } catch (error) {
    res.status(500).send({ message: 'Error updating status', error });
  }
});


router.put("/updateTask", async (req, res) => {
    const { nim, kegiatan, tanggal } = req.body;

    try {
      const updatedTask = await UserListModel.update(
        { kegiatan: kegiatan, tanggal: tanggal },
        { where: { nim: nim } }
      );

      if (updatedTask[0] === 0) {
        return res.status(404).json({ message: "Task not found" });
      }

      const list = await UserListModel.findAll({ where: { nim: nim } });

      res.status(200).json({
        data: { updated: updatedTask[0] },
        metadata: "Update endpoint",
        task: list,
      });
    } catch (error) {
      console.error('Error updating task:', error);
      res.status(500).json({ message: "Internal server error" });
    }
});

// router.put('/updateStatus/:id', async (req, res) => {
//   const { id } = req.params;
//   const { status } = req.body;

//   console.log("Received update status request for id:", id);
//   console.log("New status:", status);

//   try {
//     const updated = await UserListModel.update(
//       { status },
//       { where: { id } } // Ensure it checks by id
//     );

//     console.log("Updated:", updated);

//     if (updated[0] === 0) {
//       return res.status(404).json({ error: "User not found" });
//     }

//     res.status(200).json({
//       message: "User status updated successfully",
//       id: id
//     });
//   } catch (error) {
//     console.error('Error updating user status:', error);
//     res.status(500).json({ error: "Internal server error" });
//   }
// });








//Endpoint list user update kembali aktif
router.put('/aktif', async(req, res) => {

    const {nim,kegiatan,tanggal} = req.body
  
    const user_list = await UserListModel.update({
         nim,kegiatan,tanggal,status:'aktif'
    }, 
    { where: { nim : nim }})    
    
    res.status(200).json({
        status : 200,
        data: {updated: user_list[0]},
        metadata: "Data list user berhasil di update"
    })
   
})

router.put('/aktif/:nim', async (req, res) => {
  const nim = req.params.nim;

  try {
    const updated = await UserListModel.update(
      { status: 'aktif' },
      { where: { nim: nim } }
    );

    if (updated[0] === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
      message: "User marked as active",
      nim: nim
    });
  } catch (error) {
    console.error('Error marking user as active:', error);
    res.status(500).json({ error: "Internal server error" });
  }
});


router.put('/noaktif/:nim', async (req, res) => {
  const id = req.params.id;

  try {
    const updated = await UserListModel.update(
      { status: 'tidak aktif' },
      { where: { id: id } }
    );

    if (updated[0] === 0) {
      return res.status(404).json({ error: "User not found" });
    }

    res.status(200).json({
      message: "User marked as inactive",
      id: id
    });
  } catch (error) {
    console.error('Error marking user as inactive:', error);
    res.status(500).json({ error: "Internal server error" });
  }
});



router.delete('/delete/:id', async (req, res) => {
  const { id } = req.params;

  try {
    const list = await UserListModel.destroy({
      where: { id: id }
    });

    if (list) {
      res.status(200).json({
        message: "Data list user berhasil dihapus",
        data: { Deleted: list }
      });
    } else {
      res.status(404).json({
        message: "Data tidak ditemukan"
      });
    }
  } catch (error) {
    console.error('Error deleting todo:', error);
    res.status(500).json({
      error: "Gagal menghapus data user list",
      metadata: error.message
    });
  }
});


module.exports = router