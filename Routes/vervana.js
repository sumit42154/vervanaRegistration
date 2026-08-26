import express from "express";
import {registerUser} from '../Controller/vervana.js'

const router = express.Router();

router.post('/register',registerUser);

export default router;