const router = require('express').Router();
const User = require('../../models/userModel');

const { signToken} = require('../../utils/auth');

router.post('/register', async (req, res) => {
    try {
        const { username, email, password} = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(400).json({
                message: 'User already exists'
            })
        }

        const user = await User.create({
            username,
            email,
            password
        });

        const token = signToken(user);

        res.status(201).json({ token, user });
    } catch (err) {
        console.log(err)
        res.status(400).json(err)
    }
})

module.exports = router;
