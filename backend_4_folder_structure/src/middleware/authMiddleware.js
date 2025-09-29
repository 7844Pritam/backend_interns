

const authMiddleware = (req,res,next) =>{
    // res.json({ message: "Hello, I am from auth middleware" });

    console.log("auth checked no issue")
    next();
}

export default authMiddleware;



// import jwt from "jsonwebtoken";

// const authMiddleware = (req, res, next) => {
//   const token = req.headers["authorization"]; // client sends token in header

//   if (!token) {
//     return res.status(401).json({ error: "No token provided" });
//   }

//   try {
//     // Verify token and decode user data
//     const decoded = jwt.verify(token, "mySecretKey");

//     // ✅ PASS DATA to controller (different ways possible)
//     req.user = decoded;         // way 1: attach to request object
//     res.locals.user = decoded;  // way 2: attach to response locals (only current req)
    
//     next();
//   } catch (err) {
//     return res.status(401).json({ error: "Invalid token" });
//   }
// };

// export default authMiddleware;



// Example controller that grabs data from middleware
// const userProfile = (req, res) => {
//   // Different ways to access middleware data:
//   const userFromReq = req.user;          // way 1
//   const userFromLocals = res.locals.user; // way 2

//   res.json({
//     message: "User profile fetched",
//     userReq: userFromReq,
//     userLocals: userFromLocals,
//   });
// };

// export default userProfile;
