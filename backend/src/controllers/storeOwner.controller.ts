import { Request, Response } from "express";
import { prisma } from "../lib/prisma";

export const getDashboard = async (req: Request, res: Response): Promise<void> => {
    try {
        const ownerId = req.user?.id

        if (!ownerId) {
            res.status(400).json({
                success: false,
                message: "User not authneticated"
            })
            return
        }
        const store = await prisma.store.findMany({
            where: { ownerId },
            include: {
                ratings: {
                    include: {
                        user: {
                            select: {
                                id: true,
                                name: true,
                                email: true,
                                address: true
                            }
                        }
                    }
                }
            }
        })
        const dashboard = store.map((store) => {
            const averageRating = store.ratings.length ? (
                store.ratings.reduce((sum, r) => sum + r.rating, 0) / store.ratings.length
            ).toFixed(2)
                : "N/A"

            const ratedByUsers = store.ratings.map((r) => ({
                id: r.user.id,
                name: r.user.name,
                email: r.user.email,
                address: r.user.address,
                rating: r.rating,
            }));

            return {
                storeId: store.id,
                storeName: store.name,
                averageRating,
                ratedByUsers,
            };
        })

        res.status(200).json({
            success:true,
            dashboard
        })
    } catch (error) {
        res.status(500).json({
            success:false,
            message:"Server error"
        })
        return
    }
}