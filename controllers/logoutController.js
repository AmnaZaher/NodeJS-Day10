const users = require('../data/users.json');
const fs = require('fs');

const logout = (req, res) => {
    const { username } = req.params;

    if (!username) {
        return res.status(400).send("The username is required");
    }

    const user = users.find(u => u.username === username);
    if (!user) {
        return res.status(404).send("User not found!");
    }

    user.loggedIn = false;

    fs.writeFileSync('./data/users.json', JSON.stringify(users, null, 2));
    res.send(`${username} has been logged out successfully!`);
};

module.exports = logout;
