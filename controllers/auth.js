const {response} = require('express');
const bcrypt = require('bcryptjs');
const Usuario = require('../models/user');
const buildJWT = require('../helpers/jwt');


const createUser =  async (req, res = respone) => { 

    const {email, password} = req.body;
    try {
//buscar similitudes
        const existEmail = await Usuario.findOne({email});
        if(existEmail) {
            return res.status(400).json({
                ok: false,
                msg: 'correo registrado'
            })
        }

    const user = new Usuario(req.body);
//encriptar contraseña
    const salt = bcrypt.genSaltSync();
    user.password = bcrypt.hashSync(password, salt);
//grabar en db
    await user.save();
//generar JWT
const token = await buildJWT(user.id);


    res.json({
        ok: true,
        user,
        token
    });
        
    } catch (error) {
        console.log(error);
        res.status(500).json({
            ok: false,
            msg: 'fallo de verificacion email en la base'
        })
    }
}

const loginUser = async (req, res = response) => {
    const {email, password} = req.body;
    try {
        //buscar similitudes
        const userDB = await Usuario.findOne({email});
        if (!userDB) {
            return res.status(404).json({
            ok: true,
            msg: 'error en login'
            });
        }
        //comprobar contraseña
        const validPassword = bcrypt.compareSync(password, userDB.password);
        if(!validPassword) {
            res.status(500).json({
                ok: true,
                msg: 'error en contraseña'
            });
        }
        const token = await buildJWT(userDB.id);
        res.json({
            ok: true,
            userDB,
            token
        });
    } catch (error) {
        
        res.status(500).json({
            ok: true,
            msg: 'error en loginUser'
        });
    }
}

const editJWT = async (req, res = response) => {
    const uid = req.uid;
    const token = await buildJWT(uid);
    const user = await Usuario.findById(uid);
    res.json({
        ok: true,
        user,
        token
    });
}



module.exports = {
    createUser,
    loginUser,
    editJWT
}