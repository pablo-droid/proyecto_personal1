const allowedOrigins = (process.env.CORS_ORIGINS ?? '')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

export const corsOptions = {
    origin: allowedOrigins,
    credentials: true,
};