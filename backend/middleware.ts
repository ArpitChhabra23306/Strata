import type { NextFunction, Request, Response } from "express";
import { createSupabaseClient } from "./client";


const client = createSupabaseClient();

export async function middleware(req: Request, res: Response, next: NextFunction) {
	try {
		const authHeader = req.headers.authorization || req.headers.Authorization;
		if (!authHeader) {
			return res.status(401).json({ message: "Missing Authorization header" });
		}

		const token = String(authHeader).replace(/^Bearer\s+/i, "");
		const { data, error } = await client.auth.getUser(token as string);
		if (error) {
			return res.status(401).json({ message: "Invalid token", error: error.message });
		}

		const userId = (data as any)?.user?.id;
		if (!userId) {
			return res.status(401).json({ message: "Unauthenticated" });
		}

		// attach userId to request for downstream handlers
		(req as any).userId = userId;
		return next();
	} catch (err: any) {
		return res.status(500).json({ message: "Auth error", error: String(err) });
	}
}