import ApiError from '../utils/ApiError.js';
import errorHandler from './errorHandler.js';

const checkRole = (...allowedRoles) => {
    return (req, res, next) => {
        const userRole = req.user?.role; 

        if (!userRole) {
            throw new ApiError(401, "No user role found!", "NO_USER_ROLE");
        }

        if (!allowedRoles.includes(userRole)) {
            throw new ApiError(403, "You are not authorised!", "UNAUTHORIZED_ROLE");
        }

        next();
    };
};

export default checkRole;