import express from 'express';
import { addUser, deleteUser, getUser, getUsers, updateUser, signUp, login } from '../controllers/user.controller';
import {auth, admin} from './../middleware/auth.middleware'

const router = express.Router();
router.post("/add-user",auth, admin, addUser);
router.get("/get-users",auth, getUsers);
router.get("/get-user/:user_id",getUser);
router.put("/update-user/:user_id",auth, admin, updateUser);
router.delete("/delete-user/:user_id",auth, admin, deleteUser);


// Auth router  

router.post("/sign-up",signUp)
router.post("/login",login)


export default router





