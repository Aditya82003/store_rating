import { Request, Response } from "express";
import { prisma } from "../lib/prisma";
import bcrypt from "bcrypt"
import { Prisma, Role } from "../generated/prisma";


export const getDashboardStats = async (req: Request, res: Response): Promise<void> => {
    try {
        const [totalUsers, totalStore, totalRating] = await Promise.all([
            prisma.user.count(),
            prisma.store.count(),
            prisma.rating.count()
        ])
        res.status(200).json({
            success: true,
            message: "Successfully fetched stats",
            data: {
                totalUsers,
                totalStore,
                totalRating
            }
        })

    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        res.status(500).json({
            success: false,
            message: "Server error while fetching stats",
        });
    }
}

export const createUser = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, address, password, role } = req.body
        if (!name || !email || !address || !password) {
            res.status(400).json({
                success: false,
                message: "Please provide all credentials"
            })
            return
        }
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)
        const newUser = await prisma.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                address,
                role,
            }
        })
        if (!newUser) {
            res.status(400).json({
                success: false,
                message: "Unable to create new User"
            })
        }
        res.status(200).json({
            success: true,
            data: {
                id: newUser.id,
                name: newUser.name,
                email: newUser.email,
                address: newUser.address || null,
                role: newUser.role
            }
        })
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        res.status(500).json({
            success: false,
            message: "Server error while creating user",
        });
    }
}

export const createStore = async (req: Request, res: Response): Promise<void> => {
    try {
        const { name, email, address, ownerId } = req.body
        const owner = await prisma.user.findUnique({
            where: {
                id: ownerId
            }
        })
        if (!owner) {
            res.status(400).json({
                success: false,
                message: "Can't find owner"
            })
            return
        }
        if (owner.role !== "owner") {
            res.status(400).json({
                success: false,
                message: "User must have owner role to own a store"
            })
            return
        }
        const store = await prisma.store.create({
            data: {
                email,
                name,
                address,
                ownerId,
            }
        })
        res.status(201).json({
            success: true,
            message: "Store created successfully",
            data: {
                store,
            }
        })
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        res.status(500).json({
            success: false,
            message: "Server error while creating store",
        });
    }

}

export const getAllUsers = async (req: Request, res: Response): Promise<void> => {
    try {
        const { page = "1", limit = "10", name, email, address, role, sortBy = "name", order = "ASC" } = req.query
        const pageNum = parseInt(page as string, 10)
        const pageSize = parseInt(limit as string, 10);
        const skip = (pageNum - 1) * pageSize;

        const filters: Prisma.UserWhereInput = {};
        if (name) filters.name = { contains: name as string, mode: "insensitive" };
        if (email) filters.email = { contains: email as string, mode: "insensitive" };
        if (address) filters.address = { contains: address as string, mode: "insensitive" };
        if (role) filters.role = { equals: role as Role };


        const validSortFields = ["id", "name", "email", "address", "role", "createdAt"];
        const sortField = validSortFields.includes(sortBy as string) ? (sortBy as string) : "name";
        const sortOrder: Prisma.SortOrder = order.toString().toUpperCase() === "DEC" ? "desc" : "asc";

        const [users, totalUsers] = await Promise.all([
            prisma.user.findMany({
                where: filters,
                orderBy: { [sortField]: sortOrder },
                skip,
                take: pageSize,
                select: {
                    id: true,
                    name: true,
                    email: true,
                    address: true,
                    role: true,
                }
            }),
            prisma.user.count()
        ])
        res.status(200).json({
            success: true,
            message: "Users fetched successfully",
            data: {
                users,
                pagination: {
                    totalUsers,
                    currentPage: page,
                    totalPages: Math.ceil(totalUsers / pageSize),
                    pageSize
                }
            }
        });

    } catch (error) {
        console.error("Error fetching users:", error);
        res.status(500).json({
            success: false,
            message: "Server error while fetching users"
        });
    }
}


export const getAllStores = async (req: Request, res: Response): Promise<void> => {
    try {
        const { page = "1", limit = "10", name, email, address, sortBy = "name", order = "ASC" } = req.query

        const pageNum = parseInt(page as string, 10)
        const pageSize = parseInt(limit as string, 10)
        const skip = (pageNum - 1) * pageSize

        const validSortFields = ["id", "name", "email", "address"]
        const sortField = validSortFields.includes(sortBy as string) ? (sortBy as string) : "name"
        const sortOrder: Prisma.SortOrder = order.toString().toUpperCase() === "DESC" ? "desc" : "asc"

        const filters: Prisma.StoreWhereInput = {};
        if (name) filters.name = { contains: name as string, mode: "insensitive" };
        if (email) filters.email = { contains: email as string, mode: "insensitive" };
        if (address) filters.address = { contains: address as string, mode: "insensitive" };

        const stores = await prisma.store.findMany({
            where: filters,
            skip,
            take: pageSize,
            orderBy: { [sortField]: sortOrder },
            include: {
                owner: {
                    select: { id: true, name: true, email: true }
                },
                ratings: {
                    select: { rating: true }
                }
            }
        })

        const enhancedStores = stores.map((store) => {
            const rating = store.ratings.map((r) => r.rating);
            const ratingCount = rating.length;
            const averageRating = ratingCount > 0 ? (rating.reduce((total, r) => total + r, 0)/ratingCount).toFixed(1) : "0.0"

            return {
                ...store,
                ratings: undefined,
                averageRating,
                ratingCount
            }
        })
        const totalStore = await prisma.store.count({ where: filters })

        res.status(200).json({
            success: true,
            message: "Successfully fetched stores",
            data: {
                stores: enhancedStores,
                pagination: {
                    total: totalStore,
                    page: pageNum,
                    pageSize,
                    totalPages: Math.ceil(totalStore / pageSize)
                }
            }
        })
    } catch (error) {
        console.error("Error fetching stores:", error);
        res.status(500).json({
            success: false,
            message: "Failed to fetch stores",
        });
    }
}

export const getUserDetails = async (req: Request, res: Response): Promise<void> => {
    try {
        const { id } = req.params

        const user = await prisma.user.findUnique({
            where: { id },
            select: {
                id: true,
                name: true,
                email: true,
                address: true,
                role: true
            }
        })
        let response :any= { user }
        if (user?.role === "owner") {
            const stores = await prisma.store.findMany({
                where: { ownerId: id },
                include: {
                    ratings: {
                        select: { rating: true }
                    }
                }
            })

            const allRating = stores.flatMap((store) =>
                store.ratings.map((r) => r.rating)
            )

            response.stores = stores.map((store) => ({
                ...store,
                ratings: undefined,
                averageRating: calculateAverage(store.ratings.map((r) => r.rating)),
                ratingsCount: store.ratings.length
            }))

            response.store_count = stores.length
            response.averageRating = calculateAverage(allRating)
            response.totalRating = allRating.length
        }

        res.status(200).json({
            success: true,
            message: "Successfully fetched user details",
            data: response
        })
    } catch (error) {
        console.error("Error fetching user details:", error);
        res.status(500).json({
            success: false,
            message: "Server error while fetching user details",
        });
    }
}

function calculateAverage(ratings: number[]): string | number {
    if (!ratings || ratings.length === 0) return "N/A"
    const sum = ratings.reduce((total, rating) => total + rating, 0)
    return (sum / ratings.length).toFixed(2)

}