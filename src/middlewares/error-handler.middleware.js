import { ApiResponse } from "../utils/ApiResponse.js";

export function errorHandler (err, req, res, next) {
    let statusCode = err.statusCode || 500;
    let message = err.message || 'something went wrong';
    return res.status(statusCode).json(new ApiResponse(statusCode, message))
}