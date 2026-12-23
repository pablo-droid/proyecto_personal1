import { validationResult } from 'express-validator';

export const validateInputs = (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        console.log(errors);
        return res.status(400).json({
            ok: false,
            status: 400,
            message: errors.array()[0].msg
        });
    }
    
    next();
};