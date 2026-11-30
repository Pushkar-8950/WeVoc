const normalizeOrigin = (value) => {
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:"
            ? url.origin
            : null;
    } catch {
        return null;
    }
};

const configuredOrigins = (process.env.CORS_ORIGIN || "")
    .split(",")
    .map((origin) => normalizeOrigin(origin.trim()))
    .filter(Boolean);

const allowedOrigins = new Set([
    ...configuredOrigins,
    "https://we-nmcq2ly5p-tyuio.vercel.app",
    "https://we-voc.vercel.app",
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    "http://localhost:3000",
]);

export const corsOptions = {
    origin: (origin, callback) => {
        if (!origin || allowedOrigins.has(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Not allowed by CORS"));
    },
    credentials: true,
};
