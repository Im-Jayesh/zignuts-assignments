const db = require('../models');
const bycript = require('bcryptjs');
const jwt = require('jsonwebtoken');

const signup = async (req, res) => {
    try {
        const user = await db.User.findOne({where: {email: req.body.email}});

        if ( user !== null ) {
            return res.status(409).json({
                message: "SignUp failed" 
            });
        }

        bycript.hash(req.body.password, 10, async (error, hash) => {
            if (error) {
                return res.status(500).json({
                    message: error
                })
            }
            await db.User.create({
                email: req.body.email,
                password: hash
            })

            return res.status(200).json({
                message: "User Created"
            })
        })
        

    } catch (error) {
        console.log("Error occured while registering/signing-in the user! ", error);
    }
}

const signin = async (req, res) => {
    try {
        const user = await db.User.findOne({where: {email: req.body.email}});
        // console.log("User: ", user);
        if (user) {
            bycript.compare( req.body.password, user.password, (error, result) => {
                if (error) {
                    return res.status(500).json({
                        message: error
                    })
                }

                if(result) {

                    const token = jwt.sign({
                        email : user.email,
                        userId: user.id
                    },
                    process.env.JWT_KEY,
                    {
                        expiresIn: "1h"
                    }
                );

                    return res.status(200).json({
                        message: "User authenticated",
                        token: token
                    })
                }else {
                    return res.status(401).json({
                        message: "Auth Failed"
                    })
                }

            });
            
        } else {
            return res.status(404).json({
                message: "Auth Failed"
            })
        }
        
    } catch (error) {
        console.log("Error occured while registering/signing-in the user! ", error)
    }
}
module.exports = {signup, signin};