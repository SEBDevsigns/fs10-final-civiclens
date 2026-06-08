const {
    Issue, Users, CategoryTypes, StatusTypes
} = require("../models");

// CREATE ISSUE
const createIssue = async (req, res) => {
    try {
        // console.log(req.body);

        console.log(`Current Logged-in user id ${req.payload.id}`);

        if (req.body === undefined || req.body === null) {
            console.log('Info sent to createCar() is either undefined or null');
            return false;
        }

        const {
            title,
            description,
            fk_categoryId,
            fk_statusId,
            votes
        } = req.body;

        if (
            !title ||
            !description ||
            !fk_categoryId ||
            !fk_statusId ||
            !votes
        ) {
            throw new Error("Please provide all necessary info")
        }
        let objNewIssue = { ...req.body, 'fk_userId': req.payload.id };

        const newIssue = await Issue.create(objNewIssue);

        console.log(newIssue);

        res.status(201).json({
            message: "Issue created",
            data: newIssue
        })
    } catch (error) {
        res.status(500).json({
            message: `${error}`
        });
    }
};


// GET ALL ISSUES
const getAllIssues = async (req, res) => {
    try {
        const issues = await Issue.findAll({
            include: [
                {
                    model: CategoryTypes,
                    as: "category",
                    attributes: ["id", "c_type"],
                },
                {
                    model: StatusTypes,
                    as: "status",
                    attributes: ["id", "s_type"],
                },
                {
                    model: Users,
                    as: "user",
                    attributes: ["id", "fullName", "email"],
                },
            ],
            order: [["createdAt", "ASC"]],
        });

        res.status(200).json(issues);

    } catch (error) {
        res.status(500).json({
            message: "Failed to Fetch Issue Data!!",
            error: error.message
        });
    }
};


// GET SINGLE ISSUE
const getIssueById = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id);

        const issue = await Issue.findByPk(parseInt(id));

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found",
            });
        }

        res.status(200).json(issue);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};
// GET SINGLE ISSUE
const getIssueByIdLookUps = async (req, res) => {
    try {
        let { id } = req.params;
        id = parseInt(id);
        console.log(id);

        const issue = await Issue.findByPk(id, {
            include: [
                {
                    model: CategoryTypes,
                    as: "category",
                    attributes: ["id", "c_type"],
                },
                {
                    model: StatusTypes,
                    as: "status",
                    attributes: ["id", "s_type"],
                },
                {
                    model: Users,
                    as: "user",
                    attributes: ["id", "fullName", "email"],
                },
            ]
        });

        if (!issue) {
            return res.status(404).json({
                message: "Issue not found",
            });
        }

        res.status(200).json(issue);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

// GET Filter Issue by Query Params - If Given!
const getFilterIssues = async (req, res) => {
    try {
        const { categoryId, status } = req.query;

        const where = {};

        if (categoryId) {
            console.log(categoryId, typeof categoryId);

            const categoryRecord = await CategoryTypes.findOne({
                where: {
                    id: categoryId
                },
            });

            // return res.status(201).json({
            //     message: `Category with id of ${category} was found`,
            //     payload: categoryRecord
            // })

            if (!categoryRecord) {
                return res.status(404).json({
                    message: `Category '${categoryId}' was not found`,
                });
            }

            where.fk_categoryId = categoryRecord.id;
        }

        if (status) {
            const statusRecord = await StatusTypes.findOne({
                where: {
                    id: status,
                },
            });

            if (!statusRecord) {
                return res.status(404).json({
                    message: `Status '${status}' was not found, sorry!`,
                });
            }

            where.fk_statusId = statusRecord.id;
        }


        const issues = await Issue.findAll({
            where,
            include: [
                {
                    model: CategoryTypes,
                    as: "category",
                    attributes: ["id", "c_type"],
                },
                {
                    model: StatusTypes,
                    as: "status",
                    attributes: ["id", "s_type"],
                },

            ]
        });



        return res.status(200).json(issues);

    } catch (error) {
        console.error("Error getting issues:", error);

        return res.status(500).json({
            message: "Server error while getting issues",
            error: error.message,
        });
    }
}
// controllers/issueController.js

const getIssues = async (req, res) => {
    let issuesOut;
    try {
        console.log(req.query);
        const { category, status } = req.query;
        // res.json({
        //     message: 'req.query variables are',
        //     payload: `category = ${category} + status = ${status}`
        // })
        const where = {};
        category ? where.fk_categoryId = category : null;
        status ? where.fk_statusId = status : null;

        // if (category) {

        //     // const categoryRecord = await CategoryTypes.findOne({
        //     //     where: {
        //     //         id: parseInt(category)
        //     //     },
        //     // });

        //     //     if (!categoryRecord) {
        //     //         return res.status(404).json({
        //     //             message: `Category '${category}' was not found`,
        //     //         });
        //     //     }

        //     where.fk_categoryId = category;

        // }

        // if (status) {
        //     //     const statusRecord = await StatusTypes.findOne({
        //     //         where: {
        //     //             id: parseInt(status),
        //     //         },
        //     //     });

        //     //     if (!statusRecord) {
        //     //         return res.status(404).json({
        //     //             message: `Status '${status}' was not found, sorry!`,
        //     //         });
        //     //     }

        //     where.fk_statusId = status;
        // }

        if (where.fk_categoryId || where.fk_statusId) {

            issuesOut = await Issue.findAll({
                where: where,
                include: [
                    {
                        model: CategoryTypes,
                        as: "category",
                        attributes: ["id", "c_type"],
                    },
                    {
                        model: StatusTypes,
                        as: "status",
                        attributes: ["id", "s_type"],
                    },

                ]
            });
            res.status(200).json(issuesOut);
        }

        if (!where.fk_categoryId && !where.fk_statusId) {
            issuesOut = await Issue.findAll({
                include: [
                    {
                        model: CategoryTypes,
                        as: "category",
                        attributes: ["id", "c_type"],
                    },
                    {
                        model: StatusTypes,
                        as: "status",
                        attributes: ["id", "s_type"],
                    },
                    {
                        model: Users,
                        as: "user",
                        attributes: ["id", "fullName", "email"],
                    },
                ],
                order: [["createdAt", "ASC"]],
            });

            res.status(200).json(issuesOut);

        }


    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch issues",
            error: error.message,
        });
    }
};







// GET Filter Issue by Query Params - If Given!
const getFiltersOrAllIssues = async (req, res) => {
    try {
        const { categoryId, statusId } = req.query;

        const where = {};
        if (categoryId || statusId) {
            if (categoryId) {
                console.log(categoryId, typeof categoryId);

                const categoryRecord = await CategoryTypes.findOne({
                    where: {
                        id: parseInt(categoryId)
                    },
                });

                // return res.status(201).json({
                //     message: `Category with id of ${category} was found`,
                //     payload: categoryRecord
                // })

                if (!categoryRecord) {
                    return res.status(404).json({
                        message: `Category '${categoryId}' was not found`,
                    });
                }

                where.fk_categoryId = categoryRecord.id;
            }

            if (statusId) {
                const statusRecord = await StatusTypes.findOne({
                    where: {
                        id: statusId,
                    },
                });

                if (!statusRecord) {
                    return res.status(404).json({
                        message: `Status '${statusId}' was not found, sorry!`,
                    });
                }

                where.fk_statusId = statusRecord.id;
            }

            const issues = await Issue.findAll({
                where,
                include: [
                    {
                        model: CategoryTypes,
                        as: "category",
                        attributes: ["id", "c_type"],
                    },
                    {
                        model: StatusTypes,
                        as: "status",
                        attributes: ["id", "s_type"],
                    },

                ]
            });

            return res.status(200).json(issues);
        }
        else {
            let allIssueNoFilter = await getAllIssues();
            console.log('getAllIssues function called...')
            console.log(allIssueNoFilter);

            // return res.status(200).json(allIssueNoFilter);
        }

    } catch (error) {
        console.error("Error getting issues:", error);

        return res.status(500).json({
            message: "Server error while getting issues",
            error: error.message,
        });
    }
}


// UPDATE ISSUE
const updateIssue = async (req, res) => {

    try {

        const { id: id2Update } = req.params;
        const vals2Update = req.body;

        const issue2Update = await Issue.findByPk(parseInt(id2Update));


        // console.log(attributes);

        if (!issue2Update) {
            return res.status(404).json({
                message: "Issue not found",
            });
        }

        const { dataValues: objOrgIssue } = issue2Update;

        const allowedKeys = Object.keys(objOrgIssue).filter(
            (key) => key !== 'id' && key !== 'fk_userId' && key !== 'createdAt' && key !== 'updatedAt'
        );

        console.log(allowedKeys);

        let upDataGivenVals = {};

        allowedKeys.forEach((key) => {
            // console.log(upDateItem[key] = updateDataItems[key] ?? foundItem[key]);
            upDataGivenVals[key] = vals2Update[key] ?? issue2Update[key];
        });

        let newDataAll = { ...upDataGivenVals, 'fk_userId': req.payload.id };

        console.log(newDataAll);


        await Issue.update(newDataAll, {
            where: { id: id2Update }
        });

        res.status(200).json(newDataAll);
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};


// DELETE ISSUE
const deleteIssue = async (req, res) => {
    try {
        let { id: id2Del } = req.params;
        id2Del = parseInt(id2Del);

        console.log('deleteIssue logic...');
        console.log(`req.params is ${id2Del}`);

        const deleted = await Issue.destroy({ where: { id: id2Del } });

        if (!deleted) return res.status(404).json({ error: 'Issue not found' });
        res.status(204).json({
            'message': `Issue w/ id of ${id2Del} deleted`,
            "data": deleted
        });
    } catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
};

module.exports = { createIssue, updateIssue, deleteIssue, getIssues, getAllIssues, getFiltersOrAllIssues, getIssueByIdLookUps };