const {
    CategoryTypes, StatusTypes
} = require("../models");

const getAllCategories = async (req, res) => {
    try {
        const allCategories = await CategoryTypes.findAll();
        res.status(200).json(allCategories);

    } catch (error) {
        res.status(500).json({
            message: `${error}`
        });
    }
};
const getAllStatuses = async (req, res) => {
    try {
        const allStatus = await StatusTypes.findAll();
        res.status(200).json(allStatus);

    } catch (error) {
        res.status(500).json({
            message: `${error}`
        });
    }
};

// getOneCategory, getO

const getCategory = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id);

        const aCategory = await CategoryTypes.findOne({
            where: { id: id }
        });

        if (!aCategory) return res.status(404).json({
            'message': `Category that with an id of ${id} is NOT found!!`
        });

        res.json(aCategory);

    }
    catch (error) {
        res.status(500).json({
            message: `${error}`
        })
    }
}
const getStatus = async (req, res) => {
    try {
        const { id } = req.params;
        console.log(id);

        const aStatus = await StatusTypes.findOne({
            where: { id: id }
        });

        if (!aStatus) return res.status(404).json({
            'message': `Category that with an id of ${id} is NOT found!!`
        });

        res.json(aStatus);

    }
    catch (error) {
        res.status(500).json({
            message: `${error}`
        })
    }
}


module.exports = { getAllCategories, getAllStatuses, getCategory, getStatus };