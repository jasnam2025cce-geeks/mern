export const rolebase = (...roles) => {
    return (req, res, next) => {
        let role = req.user.role;
        if (roles.includes(role)) {
            return next();
        }
        return res.status(403).json({
            message: 'Access denied'
        });
    };
};