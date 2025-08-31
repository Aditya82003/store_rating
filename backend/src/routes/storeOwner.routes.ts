import express from 'express'
import { getDashboard } from '../controllers/storeOwner.controller'
import { protectedRoutes } from '../middleware/auth.middleware'

const router = express.Router()

router.get('/dashboard',protectedRoutes,getDashboard)

export default router