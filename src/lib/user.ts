import { prisma } from "./db";
import { currentUser } from "@clerk/nextjs/server";

export async function getOrCreateUser() {
    const user = await currentUser();

    if (!user) return null;

    const email = user.emailAddresses[0]?.emailAddress;
    if (!email) return null;

    // Try to find the user
    let dbUser = await prisma.user.findUnique({
        where: { email }
    });

    // If not found, create them to link Clerk with our DB
    if (!dbUser) {
        dbUser = await prisma.user.create({
            data: {
                id: user.id,
                email: email,
                plan: "FREE"
            }
        });
    }

    return dbUser;
}
