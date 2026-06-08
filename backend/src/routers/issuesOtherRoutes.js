const express = require("express");

const router = express.Router();

const {
    createIssue,
    updateIssue,
    deleteIssue,
} = require("../controllers/issueControllers");

const { validateTokeNId, validateToken } = require("../middleware/validate");

router.get('/testprotected', (req, res) => {
    console.log('/testprotected Route is hit!!');
    res.json({
        'status': 'ok',
        'message': 'u hit the /test route of Issue API of CivicLens project'
    })
});

router.post("/issues", validateToken, createIssue);

router.put("/issues/:id", validateTokeNId, updateIssue);

router.delete("/issues/:id", validateTokeNId, deleteIssue);

module.exports = router;