const jwt = require('jsonwebtoken');

const SECRET_KEY = "my_secret_key_123"; // move to env in real projects

const generateToken = (user) => {
    return jwt.sign(
        { userId: user.userId, userName: user.userName },
        SECRET_KEY,
        { expiresIn: "1h" }
    );
};

const verifyToken = (req, res, next) => {
    const token = req.headers["authorization"];

    if (!token) {
        return res.status(401).json({ error: "No token provided" });
    }

    try {
        const decoded = jwt.verify(token.split(" ")[1], SECRET_KEY);
        req.user = decoded;
        next();
    } catch (err) {
        return res.status(403).json({ error: "Invalid token" });
    }
};

module.exports = { generateToken, verifyToken };