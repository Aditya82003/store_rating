import express from 'express'
import { getAllStoresWithRatings, submitRating, updatePassword, updateRating } from '../controllers/user.controller';
import { protectedRoutes } from '../middleware/auth.middleware';

const router = express.Router()

router.put("/update-password", protectedRoutes, updatePassword);
router.get("/stores", protectedRoutes, getAllStoresWithRatings);
router.post("/ratings", protectedRoutes, submitRating);
router.put("/ratings/:id", protectedRoutes, updateRating);


export default router