const jwt = require("jsonwebtoken");

const companyAuthMiddleware = (req, res, next) => {

    const authHeader = req.header("Authorization");

    if (!authHeader) {
        return res.status(401).json({
            message: "Access Denied. No Token Provided"
        });
    }

    const token = authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : authHeader;

    try {

        const verified = jwt.verify(token, process.env.JWT_SECRET);

        req.company = verified;

        next();

    } catch (error) {

        res.status(400).json({
            message: "Invalid Token"
        });

    }

};

module.exports = companyAuthMiddleware;