import jwt from "jsonwebtoken"
export const requireSignIn = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) {
            res.status(501).json({
                message: "Invalid user's token"
            })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET)
        req.user = decoded
        next();
    } catch (error) {
        res.status(501).json({
            message: "Error while authenticating user",
            error
        })
    }

}