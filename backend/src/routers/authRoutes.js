const router = require('express').Router();

const { createUser, loginUser } = require("../controllers/authControllers");

router.get('/test', (req, res) => {
    console.log('/ Route is hit!!');
    res.json({
        'status': 'ok',
        'message': 'u hit the /test sub-route of /auth'
    })
});


router.post('/register', createUser);
router.post('/login', loginUser);


module.exports = router;