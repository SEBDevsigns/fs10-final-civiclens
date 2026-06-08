const jwt = require("jsonwebtoken");
const path = require('path');
const Issues = require("../models/Issue");

require('dotenv').config({ path: path.join(__dirname, '../config/.env') });

const JWT_KEY = process.env.JWT_KEY;

const validateToken = async (req, res, next) => {

    try {

        const strBearer = "Bearer";
        const token = req.headers.authorization;

        let trimToken;

        console.log(`JWT Token \n ${token}`);



        if (req.method === 'OPTIONS') {
            // a preflight request method to check for what's allowed
            next();
        }

        if (!token) {
            throw new Error("There is NO token saved!");

        }

        trimToken = token.includes(strBearer) ? token.split(" ")[1] : token;

        const payload = jwt.verify(trimToken, JWT_KEY);

        console.log(`Payload that is inside JWT`);
        console.log(payload);

        req.payload = payload;

        next();
    }
    catch (err) {
        console.error(err);
        res.status(500).json({
            message: `${err.message}`
        })

    }

};

const validateTokeNId = async (req, res, next) => {

    try {
        // 1. Extract the token from the Authorization header
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'No token provided' });
        }
        const token = authHeader.split(' ')[1];

        // // 2. Verify the token (Decodes the user information)
        const decodedToken = jwt.verify(token, JWT_KEY);

        console.log(decodedToken);
        console.log(authHeader);
        console.log(token);

        // 3. Find the Issue in your database
        const issueFound = await Issues.findOne(
            { where: { id: parseInt(req.params.id) } }
        );

        if (!issueFound) {
            return res.status(404).json({ error: `Issue for given id of ${req.params.id} not found` });
        }
        let { dataValues: issueVals } = issueFound;

        console.log(issueVals.fk_userId);

        // 4. Verify that the user ID from the token matches the issue creator (User)
        // (Convert both to strings just in case one is an ObjectId)

        if (issueVals.fk_userId.toString() !== decodedToken.id.toString()) {
            return res.status(403).json({ error: 'Unauthorized: You do not own this post' });
        }
        else {
            console.log(`Saved in Token User Id of ${decodedToken.id.toString()} === ${issueVals.fk_userId.toString()}`);
        }

        req.payload = decodedToken;
        // Pass the req object to the controller functionality to CRUD the Issue (this case Delete)!!

        // // 5. Proceed with the CRUD operation (e.g., delete the post)
        // await post.deleteOne();
        // res.status(200).json({ message: 'Post deleted successfully' });
        next();
    } catch (error) {
        res.status(401).json({ error: 'Invalid or expired token' });
    }


}



module.exports = { validateTokeNId, validateToken };