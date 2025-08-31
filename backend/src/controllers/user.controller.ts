import { Request, Response } from "express"
import { prisma } from "../lib/prisma"
import bcrypt from 'bcrypt'
import { Prisma } from "../generated/prisma"

export const updatePassword = async (req: Request, res: Response): Promise<void> => {
    try {
        const { oldPassword, newPassword } = req.body
        const userId = req.user?.id

        const user = await prisma.user.findUnique({
            where: { id: userId }
        })

        if (!user) {
            res.status(401).json({
                success: false,
                message: "User not authenticate"
            })
            return
        }

        const matched = await bcrypt.compare(oldPassword, user.password)

        if (!matched) {
            res.status(400).json({
                success: false,
                message: "Old password is incorrect"
            })
            return
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10)

        await prisma.user.update({
            where: { id: userId },
            data: { password: hashedPassword }
        })

        res.status(200).json({
            success: true,
            message: "Password Updated"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "server error"
        })

    }
}

export const getAllStoresWithRatings = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, address } = req.query
        const userId = req.user?.id

        if (!userId) {
            res.status(401).json({
                success: false,
                message: "User not authenticate"
            })
            return
        }
        const filter: Prisma.StoreWhereInput = {}
        if (name) filter.name = { contains: name as string, mode: "insensitive" };
        if (address) filter.address = { contains: address as string, mode: "insensitive" }

        const store = await prisma.store.findMany({
            where: filter,
            include: {
                ratings: true
            }
        })

        const userRatings = await prisma.rating.findMany({
            where: { userId }
        })

        const storeList = store.map((store) => {
            const avgRating = store.ratings.length
                ? Number(
                    (
                        store.ratings.reduce((sum, r) => sum + r.rating, 0) /
                        store.ratings.length
                    ).toFixed(2)
                )
                : 0;
            const userRatingEntry = userRatings.find((r) => r.storeId === store.id);

            return {
                id: store.id,
                name: store.name,
                address: store.address,
                email: store.email,
                averageRating: avgRating,
                userRating: userRatingEntry?.rating || null,
                ratingId: userRatingEntry?.id || null,
            }
        })
        res.status(200).json({
            success: true,
            storeList
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error"
        })
        return
    }

}

export const submitRating = async (req: Request, res: Response): Promise<void> => {
    try {
        const userId = req.user?.id
        const { storeId, rating } = req.body

        if (!userId) {
            res.status(400).json({
                success: false,
                message: "user not authenticated"
            })
            return
        }
        if (!storeId) {
            res.status(400).json({
                success: false,
                message: "StoreId is required",
            });
            return;
        }
        if (rating < 1 || rating > 5) {
            res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5",
            });
            return;
        }

        const exist = await prisma.rating.findFirst({
            where: { userId, storeId }
        })
        if (exist) {
            res.status(400).json({
                success: false,
                message: "Rating already exist"
            })
            return
        }
        const newRating = await prisma.rating.create({
            data: {
                userId,
                storeId,
                rating,
            },
        });
        const avgResult = await prisma.rating.aggregate({
            where: { storeId },
            _avg: { rating: true },
        });

        const newAverageRating = avgResult._avg.rating || 0;

        res.status(201).json({
            success: true,
            message: "Rating submitted successfully",
            data: {
                rating: newRating,
                newAverageRating,
            },
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error"
        })
        return
    }
}

export const updateRating = async (req: Request, res: Response): Promise<void> => {
    try {
        const ratingId = req.params.id
        const { rating } = req.body
        const userId = req.user?.id

        if (!userId) {
            res.status(400).json({
                success: false,
                message: "user not authenticated"
            })
            return
        }
        if (rating < 1 || rating > 5) {
            res.status(400).json({
                success: false,
                message: "Rating must be between 1 and 5",
            });
            return;
        }
        const userrating = await prisma.rating.findUnique({where:{id:ratingId}})
        if(!userrating){
            res.status(400).json({
                success:false,
                message:"Rating not found"
            })
            return
        }
        if(userrating.userId != userId){
            res.status(400).json({
                success:false,
                message:"You are not authorized to update this rating"
            })
            return
        }
        const newUserRating=await prisma.rating.update({
            where:{id:ratingId},
            data:{rating}
        })
        res.status(200).json({
            success:true,
            message:"Rating updated successfully",
            newUserRating
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Server Error"
        })
        return
    }

}

