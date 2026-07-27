const jwt = require("jsonwebtoken");

const authMiddleware = async (req, res, next) => {

    try {

        // Get token from request header
        const authHeader = req.header("Authorization");

if (!authHeader) {
    return res.status(401).json({
        message: "Access Denied. No Token Provided"
    });
}

// Remove "Bearer " from the token
const token = authHeader.startsWith("Bearer ")
    ? authHeader.split(" ")[1]
    : authHeader;


        console.log("Received Token:", token);

        // Check if token exists
        if (!token) {
            return res.status(401).json({
                message: "Access Denied. No Token Provided"
            });
        }

        // Verify token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
          console.log("Decoded Token:", decoded);

        // Save logged-in student's id
        req.student = decoded;

        // Continue to next function
        next();

    } catch (error) {

        res.status(401).json({
            message: "Invalid Token"
        });

    }

};

module.exports = authMiddleware;