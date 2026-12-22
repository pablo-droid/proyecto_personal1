import "dotenv/config";
import jwt from "jsonwebtoken";

export const verifyJWT = (token) => {
    return jwt.verify(token, process.env.JWT_KEY);
}

export const makeJWT = (payload, expiresInMs) => {
    return new Promise((resolve, reject) => {
        jwt.sign(
            payload,
            process.env.JWT_KEY,
            {algorithm: "HS256", expiresIn: Math.floor(expiresInMs / 1000)},
            (error, token) => {
                if (error) {
                    console.log(error);
                    reject(`Could not generate token: ${error}`);
                } else {
                    resolve(token);
                }
            }
        );
    });
};

export const sendTokenCookie = (res, token, maxAge) => {
    const isProduction = process.env.NODE_ENV === "production";
    res.cookie("token", token, {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
        maxAge
    });
};

export const clearTokenCookie = (res) => {
    const isProduction = process.env.NODE_ENV === "production";
    res.clearCookie("token", {
        httpOnly: true,
        secure: isProduction,
        sameSite: isProduction ? "none" : "lax",
    });
};