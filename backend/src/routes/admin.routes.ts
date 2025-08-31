import express from 'express'
import { createStore, createUser, getAllStores, getAllUsers, getDashboardStats, getUserDetails } from '../controllers/admin.controller';
import { protectedRoutes } from '../middleware/auth.middleware';
import { isAdmin } from '../middleware/admin.middleware';

const router = express.Router()

router.get('/dashboard',protectedRoutes,isAdmin, getDashboardStats)
router.post("/users",protectedRoutes,isAdmin, createUser);
router.post("/stores",protectedRoutes,createStore);

router.get("/users",protectedRoutes,isAdmin, getAllUsers);
router.get("/stores",protectedRoutes,isAdmin, getAllStores);
router.get("/users/:id",protectedRoutes,isAdmin, getUserDetails);

export default router