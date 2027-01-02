// Validate required fields in a request body
export const validateRequiredFields = (fields) => {
    return (req, res, next) => {
        const missingFields = [];

        for (const field of fields) {
            if (
                req.body[field] === undefined ||
                req.body[field] === null ||
                req.body[field] === ""
            ) {
                missingFields.push(field);
            }
        }

        if (missingFields.length > 0) {
            return res.status(400).json({
                message: "Missing required fields",
                fields: missingFields
            });
        }

        next();
    };
};