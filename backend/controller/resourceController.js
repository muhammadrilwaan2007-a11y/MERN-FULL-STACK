import Resource from "../model/resourceModel.js";

// CREATE
export const addResource = async (req, res, next) => {
    try {
        const { title, url, category } = req.body;

        const resource = await Resource.create({
            title,
            url,
            category,
            user: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Resource added successfully",
            data: resource
        });

    } catch (error) {
        next(error);
    }
};


// READ ALL USER RESOURCES
export const getResources = async (req, res, next) => {
    try {
        const resources = await Resource.find({
            user: req.user.id
        });

        res.status(200).json({
            success: true,
            count: resources.length,
            data: resources
        });

    } catch (error) {
        next(error);
    }
};


// READ ONE
export const getResourceById = async (req, res, next) => {
    try {
        const resource = await Resource.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        res.status(200).json({
            success: true,
            data: resource
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE
export const updateResource = async (req, res, next) => {
    try {
        const { title, url, category } = req.body;

        const resource = await Resource.findOneAndUpdate(
            {
                _id: req.params.id,
                user: req.user.id
            },
            {
                title,
                url,
                category
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Resource updated successfully",
            data: resource
        });

    } catch (error) {
        next(error);
    }
};


// DELETE
export const deleteResource = async (req, res, next) => {
    try {
        const resource = await Resource.findOneAndDelete({
            _id: req.params.id,
            user: req.user.id
        });

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Resource deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};