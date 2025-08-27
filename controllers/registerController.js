const userData = require('../models/users');
const bcrypt = require('bcrypt');


const register = async(req, res) => {
    const {fullName, role, age, email, password, username} = req.body;
    if(!fullName || !role || !age || !email || !password || !username) {
        return res.render('register', { error: 'All fields are required' });
    }

    const checkUser = await userData.findOne({ username: username });
    if (checkUser) {
        return res.render('register', { error: 'User already exists' });
    }
    const checkEmail = await userData.findOne({ email: email });
    if (checkEmail) {
        return res.render('register', { error: 'Email already exists' });
}
    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new userData({fullName, role, username, age, email, password: hashedPassword});
    await newUser.save();
    return res.render('login');
};

module.exports = register;