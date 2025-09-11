const User = require("../model/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const handleLogin = async (req, res) => {
    const {  password, email } = req.body;
    console.log(req.body);
    if ( !password || !email) return res.status(400).json({ "message": 'Username ,password and email are required.' });
    const foundUser = await User.findOne({  email: email }).exec();
    // const foundUser = usersDB.users.find(person => person.username === user);
    if (!foundUser) return res.sendStatus(401); //Unauthorized

    //evaluate password
    const match = await bcrypt.compare(password, foundUser.password);
    if (match) {
        const roles = Object.values(foundUser.roles);
        //Create JWTs

        const accessToken = jwt.sign(
            {
                "userInfo": {
                    "username": foundUser.username,
                    "email": foundUser.email,
                    "roles": roles
                }
            },
            process.env.ACCESS_TOKEN_SECRET,
            { expiresIn: '24h' }
        );
        const refreshToken = jwt.sign(
            { "username": foundUser.username },
            process.env.REFRESH_TOKEN_SECRET,
            { expiresIn: '1d' }
        );


        // // res.json({"success": `User ${user} is logged in!`});
        foundUser.refreshToken = refreshToken;
        const result = await foundUser.save();
        console.log(result);

        res.cookie("jwt", refreshToken, { httpOnly: true, sameSite: 'None', maxAge: 24 * 60 * 60 * 1000 });// in production => secure : 'true'

        res.json({ accessToken });
    } else {
        res.sendStatus(401);
    }
}
module.exports = { handleLogin };