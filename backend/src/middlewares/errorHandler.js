export const errorHandler = (err, req, res, next) => {
    console.log(err);
    res.status(err.status || 500).json({
        ok: false,
        msg: err.message || 'Server error.'
    });
};