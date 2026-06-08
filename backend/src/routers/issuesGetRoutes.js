const express = require("express");

const router = express.Router();

const {
    getAllIssues, getIssues, getIssueByIdLookUps
} = require("../controllers/issueControllers");
const { getIssue } = require("../../../frontend/src/services/api");


router.get('/test', (req, res) => {
    console.log('/ Route is hit!!');
    res.json({
        'status': 'ok',
        'message': 'u hit the /test route of Issue API of CivicLens project'
    })
});

router.get('/issues/filter', getIssues);

// router.get('/issues/filter', (req, res) => {
//     res.status(200).json({
//         message: 'U hit the /issues/filter end point, BO!!',
//         status: 200
//     })
// });

router.get("/issues", getAllIssues);

// router.get("/issues", getIssues);

router.get("/issues/:id", getIssueByIdLookUps);


module.exports = router;