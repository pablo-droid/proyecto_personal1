import { verifyJWT } from "../helpers/tokens.js";

export const validateJWT = (req, res, next) => {
    try {
        const token = req.cookies.token;
        if (!token) {
            const err = new Error("No token provided.");
            err.status = 401;
            return next(err);
        }

        req.user = verifyJWT(token);
    } catch (error) {
        const err = new Error("Invalid token.");
        err.status = 401;
        return next(err);
    }

    next();
};