export const errorHandler = (err, req, res, next) => {
    console.log(err);
    const status = err.status || 500;
    res.status(status).json({
        ok: false,
        status,
        message: err.message || 'Server error.'
    });
};