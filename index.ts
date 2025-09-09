import { betterAuth } from "better-auth";
import { magicLink } from "better-auth/plugins";
import { Pool } from "pg";
import { PostgresJSDialect } from "kysely-postgres-js";
import postgres from "postgres";

const env = {
	DATABASE_URL: process.env.DATABASE_URL!,
	BETTER_AUTH_SECRET: process.env.BETTER_AUTH,
	SERVER_URL: process.env.SERVER_URL || "http://localhost:3000",
	NODE_ENV: process.env.NODE_ENV || "development",
	SESSION_EXPIRES_IN: parseInt(process.env.SESSION_EXPIRES_IN || "604800"), // 7 days
	SESSION_UPDATE_AGE: parseInt(process.env.SESSION_UPDATE_AGE || "86400"), // 1 day
	TRUSTED_ORIGINS: (
		process.env.TRUSTED_ORIGINS || "http://localhost:3000"
	).split(","),
};


const pool = new Pool({
	connectionString: env.DATABASE_URL,
});

const dialect = new PostgresJSDialect({
	postgres: postgres(env.DATABASE_URL),
});

const auth = betterAuth({
	// database: pool,
	database: dialect,
	secret: env.BETTER_AUTH_SECRET,
	baseURL: env.SERVER_URL,
	basePath: "/auth",

	// Cookie configuration for cross-origin auth
	cookie: {
		secure: env.NODE_ENV === "production", // false for local development with HTTP
		httpOnly: true,
		sameSite: "lax", // lax is the best we can do for local development
		maxAge: 60 * 60 * 24 * 7, // 7 days
		// Omit domain to let the browser handle it automatically
	},

	// Email authentication configuration
	emailAndPassword: {
		enabled: true,
		requireEmailVerification: true,
	},
	// Plugins
	plugins: [
		// Magic link plugin for OTP/email sign-in
		magicLink({
			sendMagicLink: async ({ email, url, token }) => {
				console.log("Magic link URL:", url);
			},
		}),
	],

	// Session configuration
	session: {
		expiresIn: env.SESSION_EXPIRES_IN,
		updateAge: env.SESSION_UPDATE_AGE,
	},

	// Security configuration
	trustedOrigins: env.TRUSTED_ORIGINS,
});

export default {
	async fetch(request: Request): Promise<Response> {
		return auth.handler(request);
	},
};
