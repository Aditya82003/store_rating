export type TokenPayload = {
    id: string
}

export type IUser = {
    id: string,
    name: string,
    email: string,
    address: string | null
    role: "admin" | "owner" | "user";
}