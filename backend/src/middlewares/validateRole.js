export const validateRole = (...args) => {
    return (req, res, next) => {
        if (!req.user) {
            const error = new Error("User info missing.");
            return next(error);
        }

        if (!args.includes(req.user.role)) {
            const error = new Error("You don't have authority.");
            error.status = 403;
            return next(error);
        }

        next();
    };
};