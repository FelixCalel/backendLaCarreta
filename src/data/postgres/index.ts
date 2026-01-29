import { PrismaClient } from "@prisma/client";

const url = process.env.POSTGRES_URL;

export const prisma = new PrismaClient(url ? {
    datasources: {
        db: {
            url: url.includes('?')
                ? `${url}&connection_limit=20`
                : `${url}?connection_limit=20`
        },
    },
} : undefined);