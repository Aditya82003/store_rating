import express from 'express'
import { handleCheckAuth, handleLogin, handleLogOut, handleRegister } from '../controllers/auth.controller'
import { protectedRoutes } from '../middleware/auth.middleware'

const router = express.Router()

router.post('/login', handleLogin)
router.post('/register', handleRegister)
router.post('/logout', handleLogOut)


router.get('/check', protectedRoutes, handleCheckAuth)


export default router