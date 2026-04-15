// Global error handling middleware
exports.errorMiddleware = (err, req, res, next) => {

    err.message = err.message || 'Internal Server Error';
    err.status = err.status || 500;

    // Mongoose duplicate key error
    if (err.code === 11000) {
        const error = Object.keys(err.keyPattern).join(",");
        err.message = `Duplicate field - ${error}`;
        err.status = 400;
    }

    // Mongoose CastError (invalid ObjectId)
    if (err.name === "CastError") {
        const errorpath = err.path;
        err.message = `Invalid Format of ${errorpath}`;
        err.status = 400;
    }

    // Mongoose validation error
    if (err.name === "ValidationError") {
        const messages = Object.values(err.errors).map(val => val.message);
        err.message = messages.join(', ');
        err.status = 400;
    }

    // JWT expired error
    if (err.name === "TokenExpiredError") {
        err.message = "Token has expired, please login again";
        err.status = 401;
    }

    // JWT malformed error
    if (err.name === "JsonWebTokenError") {
        err.message = "Invalid token, please login again";
        err.status = 401;
    }

    return res.status(err.status).json({
        success: false,
        message: err.message,
    });
};
