
"use client";

const USERS_KEY = "hospitality_demo_users";
const SESSION_KEY = "hospitality_demo_session";

export type DemoRole = "customer" | "admin";

export interface DemoUser {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: DemoRole;
    passwordHash: string;
    createdAt: string;
}

export interface DemoSession {
    userId: string;
    role: DemoRole;
    loggedInAt: string;
}

export interface PublicUser {
    id: string;
    name: string;
    email: string;
    phone: string;
    role: DemoRole;
}

const isBrowser = () => typeof window !== "undefined";

const readUsers = (): DemoUser[] => {
    if (!isBrowser()) return [];

    try {
        const stored = localStorage.getItem(USERS_KEY);
        return stored ? (JSON.parse(stored) as DemoUser[]) : [];
    } catch {
        return [];
    }
};

const saveUsers = (users: DemoUser[]) => {
    if (!isBrowser()) return;
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
};

const readSession = (): DemoSession | null => {
    if (!isBrowser()) return null;

    try {
        const stored = localStorage.getItem(SESSION_KEY);
        return stored ? (JSON.parse(stored) as DemoSession) : null;
    } catch {
        return null;
    }
};

const saveSession = (session: DemoSession) => {
    if (!isBrowser()) return;
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
};

const hashPassword = async (password: string): Promise<string> => {
    if (!isBrowser() || !window.crypto?.subtle) {
        throw new Error("Secure browser crypto is not available.");
    }

    const encoded = new TextEncoder().encode(password);
    const hashBuffer = await window.crypto.subtle.digest("SHA-256", encoded);

    return Array.from(new Uint8Array(hashBuffer))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
};

const toPublicUser = (user: DemoUser): PublicUser => ({
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role,
});

const createId = () =>
    `user-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

export const authService = {
    async signup(input: {
        name: string;
        email: string;
        phone: string;
        password: string;
    }): Promise<PublicUser> {
        if (!isBrowser()) {
            throw new Error("Signup is available in the browser only.");
        }

        const users = readUsers();
        const email = input.email.trim().toLowerCase();

        if (users.some((user) => user.email === email)) {
            throw new Error("An account with this email already exists.");
        }

        const passwordHash = await hashPassword(input.password);

        const newUser: DemoUser = {
            id: createId(),
            name: input.name.trim(),
            email,
            phone: input.phone.trim(),
            role: "customer",
            passwordHash,
            createdAt: new Date().toISOString(),
        };

        saveUsers([...users, newUser]);

        saveSession({
            userId: newUser.id,
            role: newUser.role,
            loggedInAt: new Date().toISOString(),
        });

        return toPublicUser(newUser);
    },

    async login(email: string, password: string): Promise<PublicUser> {
        if (!isBrowser()) {
            throw new Error("Login is available in the browser only.");
        }

        const normalizedEmail = email.trim().toLowerCase();
        const users = readUsers();
        const user = users.find(
            (item) => item.email === normalizedEmail
        );

        if (!user) {
            throw new Error("Invalid email or password.");
        }

        const passwordHash = await hashPassword(password);

        if (passwordHash !== user.passwordHash) {
            throw new Error("Invalid email or password.");
        }

        saveSession({
            userId: user.id,
            role: user.role,
            loggedInAt: new Date().toISOString(),
        });

        return toPublicUser(user);
    },

    async loginAdmin(email: string, password: string): Promise<PublicUser> {
        if (!isBrowser()) {
            throw new Error("Admin login is available in the browser only.");
        }

        const normalizedEmail = email.trim().toLowerCase();

        if (
            normalizedEmail !== "admin@staydemo.com" ||
            password !== "DemoAdmin@123"
        ) {
            throw new Error("Invalid admin credentials.");
        }

        const users = readUsers();
        let admin = users.find(
            (user) => user.email === normalizedEmail && user.role === "admin"
        );

        if (!admin) {
            admin = {
                id: "demo-admin",
                name: "Demo Administrator",
                email: normalizedEmail,
                phone: "",
                role: "admin",
                passwordHash: await hashPassword(password),
                createdAt: new Date().toISOString(),
            };

            saveUsers([...users, admin]);
        }

        saveSession({
            userId: admin.id,
            role: "admin",
            loggedInAt: new Date().toISOString(),
        });

        return toPublicUser(admin);
    },

    getSession(): DemoSession | null {
        return readSession();
    },

    getCurrentUser(): PublicUser | null {
        const session = readSession();
        if (!session) return null;

        const user = readUsers().find(
            (item) => item.id === session.userId
        );

        return user ? toPublicUser(user) : null;
    },

    isAuthenticated(): boolean {
        return Boolean(this.getCurrentUser());
    },

    hasRole(role: DemoRole): boolean {
        const user = this.getCurrentUser();
        return user?.role === role;
    },

    logout(): void {
        if (!isBrowser()) return;
        localStorage.removeItem(SESSION_KEY);
    },

    updateProfile(input: {
        name: string;
        phone: string;
    }): PublicUser {
        const currentUser = this.getCurrentUser();

        if (!currentUser) {
            throw new Error("Please login to update your profile.");
        }

        const users = readUsers();

        const updatedUsers = users.map((user) =>
            user.id === currentUser.id
                ? {
                    ...user,
                    name: input.name.trim(),
                    phone: input.phone.trim(),
                }
                : user
        );

        saveUsers(updatedUsers);

        const updatedUser = updatedUsers.find(
            (user) => user.id === currentUser.id
        );

        if (!updatedUser) {
            throw new Error("Unable to update profile.");
        }

        return toPublicUser(updatedUser);
    },

    async changePassword(
        currentPassword: string,
        newPassword: string
    ): Promise<void> {
        const currentUser = this.getCurrentUser();

        if (!currentUser) {
            throw new Error("Please login first.");
        }

        const users = readUsers();
        const user = users.find((item) => item.id === currentUser.id);

        if (!user) {
            throw new Error("User account was not found.");
        }

        const currentHash = await hashPassword(currentPassword);

        if (currentHash !== user.passwordHash) {
            throw new Error("Your current password is incorrect.");
        }

        const newHash = await hashPassword(newPassword);

        saveUsers(
            users.map((item) =>
                item.id === user.id
                    ? { ...item, passwordHash: newHash }
                    : item
            )
        );
    },


    async resetPassword(email: string, newPassword: string): Promise<void> {
        if (!isBrowser()) {
            throw new Error("Password reset is available in the browser only.");
        }

        const normalizedEmail = email.trim().toLowerCase();
        const users = readUsers();
        const user = users.find((item) => item.email === normalizedEmail);

        if (!user) {
            throw new Error("No account was found with this email address.");
        }

        const passwordHash = await hashPassword(newPassword);

        saveUsers(
            users.map((item) =>
                item.id === user.id
                    ? { ...item, passwordHash }
                    : item
            )
        );
    },


    getAllCustomers(): PublicUser[] {
        return readUsers()
            .filter((user) => user.role === "customer")
            .map(toPublicUser);
    },
};
