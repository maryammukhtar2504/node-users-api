const express = require("express");
const router = express.Router();
const uuid = require("uuid");
const User = require('../../models/Users');
let users = require('../../Users');

// // get all users
// router.get("/", (req, res) => {
//     res.json(users);
// });

// get all users from db
router.get("/", async (req, res) => {
    const users = await User.findAll()
    res.json(users);
});

// //get users by id
// router.get('/:id', (req, res) => {
//     const found = users.some(user => user.id === parseInt(req.params.id))

//     if(found){
//         res.json(users.filter(user => user.id === parseInt(req.params.id) ))
//     } else {
//         res.sendStatus(400)
//     }
// })

//get users by id from db
router.get('/:id', async (req, res) => {
    const id = req.params.id
    const user = await User.findByPk(id)
    if(!user){
        res.sendStatus(400).json({ msg: "User not found" })
    } else {
        res.json(user)
    }
})

// //find user by email
// router.get('/email/:email', (req, res) => {
//     const email = req.params.email
//     const user = users.find(user => user.email === email)
//     if (user){
//         res.json({
//             msg: 'User Found',
//             user,
//         })
//     } else {
//         res.json({msg: 'User not found'})
//     }
// })

// find user by email from db
router.get('/email/:email', async (req, res) => {
    const email = req.params.email
    const user = await User.findOne({ where: { email }})
    if(!user){
        res.sendStatus(400).json({ msg: "User not found" })
    } else {
        res.json(user)
    }
})

// create a new user
// router.post('/', (req, res) => {
//     const newUser = {
//         id: uuid.v4(),
//         name: req.body.name,
//         email: req.body.email
//     }

//     if (!newUser.name || !newUser.email) {
//         return res.sendStatus(400)
//     }

//     users.push(newUser)
//     res.json(users)
// })

// create a new user in db
router.post('/', async (req, res) => {
    const newUser = {
        name: req.body.name,
        email: req.body.email
    }

    if (!newUser.name || !newUser.email) {
        return res.sendStatus(400)
    }

    try {
        const user = await User.create(newUser);
        res.status(201).json(user);
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: error.message });
    }
})

// update user
router.put('/:id', (req, res) => {
    const found = users.some(user => user.id === parseInt(req.params.id))
    if(found) {
        const updateUser = req.body
        users.forEach( user => {
            if(user.id === parseInt(req.params.id)){
                user.name = updateUser.name ? updateUser.name : user.name
                user.email = updateUser.email ? updateUser.email : user.email
                res.json({msg: 'User Updated', user})
            }
        })
    } else {
        res.sendStatus(400)
    }
})

//delete user
router.delete('/:id', (req, res) => {
    const found = users.some(user => user.id === parseInt(req.params.id))

    if (found) {
        users = users.filter(user => user.id !== parseInt(req.params.id))
        res.json({
            msg: 'User deleted',
            users,
        })
    } else {
        res.sendStatus(400)
    }
})

module.exports = router