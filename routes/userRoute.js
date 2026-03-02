const express=require('express');
const { getuserController, updateUserController, updatePasswordController, resetPasswordController  } = require('../controllers/userController');
const authMiddleware = require('../middleware/authMiddleware');

const router=express.Router()

//
router.get('/getUser',authMiddleware,getuserController)
router.put('/updateUser',authMiddleware,updateUserController)
router.post('/updatepassword',authMiddleware,updatePasswordController)
router.post('/resetPassword',authMiddleware,resetPasswordController)

module.exports=router
