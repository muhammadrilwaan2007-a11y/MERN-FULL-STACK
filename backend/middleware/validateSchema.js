const validateSchema = (req, res, next) => {
    const { title, url, category } = req.body;

    if (!title || !url || !category) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    next();
};

export default validateSchema;