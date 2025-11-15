
const jwt = require('jsonwebtoken');


const buildJWT = (uid) => {
    return new Promise((revolve, reject) => {
        const payload = {uid};
    jwt.sign(payload, process.env.JWT_KEY, {
        expiresIn: '24h'
    }, (err, token) => {
        if(err) {
            reject('no-jwt')
        } else {
            revolve(token);
        }
    });
    });
}

module.exports = buildJWT;