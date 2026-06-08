// const express = require('express').Router();
const router = require('express').Router();

const {
    getAllCategories, getAllStatuses, getCategory, getStatus
} = require("../controllers/lookUpControllers");


router.get('/test', (req, res) => {
    console.log('/ Route is hit!!');
    res.json({
        'status': 'ok',
        'message': 'u hit the /test route of Issue API of CivicLens project'
    })
});


router.get("/category", getAllCategories);
router.get("/category/:id", getCategory);

router.get("/status", getAllStatuses);
router.get("/status/:id", getStatus);




module.exports = router;