import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { PrismaClient } from "./prisma/generated";

const prisma = new PrismaClient();

export const auth = betterAuth({
	database: prismaAdapter(prisma, {
		provider: "postgresql",
	}),
	emailAndPassword: {
		enabled: true,
	},
	socialProviders: {
		google: {
			clientId: process.env["GOOGLE_CLIENT_ID"] || "placeholder-client-id",
			clientSecret:
				process.env["GOOGLE_CLIENT_SECRET"] || "placeholder-client-secret",
		},
	},
});
