function generateRandomUser(prefix = 'hast99_usr') {
    const randomNum = Math.floor(Math.random() * 100000);
    return `${prefix}_${randomNum}`;
}

module.exports = {
    generateRandomUser
};