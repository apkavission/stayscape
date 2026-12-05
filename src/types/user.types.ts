
export type UserRole = "customer" | "admin" | "super_admin";

export interface User {
    id: string;
    name: string;
    email: string;
    phone?: string;
    role: UserRole;
    avatar?: string;
    createdAt: string;
}

export interface UserSession {
    userId: string;
    role: UserRole;
    expiresAt: string;
}
