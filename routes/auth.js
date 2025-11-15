const {Router} = require('express');
const { createUser, loginUser, editJWT } = require('../controllers/auth');
const { check } = require('express-validator');
const { validatorBody } = require('../middlewares/validator-body');
const { validatorJWT } = require('../middlewares/validator-jwt');

const router = Router();

router.post('/new', [
    check('name', 'No-name').not().isEmpty(),
    check('email', 'No-email').isEmail(),
    check('password', 'No-password').not().isEmpty(),
    validatorBody
], createUser);

router.post('/', [
    check('email', 'No-email').isEmail(),
    check('password', 'No-password').not().isEmpty(),
    validatorBody
], loginUser);

router.get('/edit-jwt', validatorJWT, editJWT);

module.exports = router;