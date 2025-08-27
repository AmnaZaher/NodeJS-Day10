const userData = require('../models/users');
const bcrypt = require('bcrypt');
const tokenData = require('../models/tokens');
const { render } = require('..');

const login = async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) {
        return res.status(400).json({ message: 'All fields are required' });
    }

    const user = await userData.findOne({ username: username });
    if (!user) {
        return res.render('login', { error: 'Invalid username or password' });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
        return res.render('login', { error: 'Invalid password' });
    }

    const addToken = new tokenData({ username: username });
    await addToken.save();

    return render('index', { name: username });
};

module.exports = login;