const { CustomAPIError } = require('../errors/custom-error.js');
const { normalizeError } = require('../errors/error-mapper.js');

const errorHandler = (err, req, res, next) => {
    const normalizedError = normalizeError(err);

    if (normalizedError instanceof CustomAPIError) {
        return res.status(normalizedError.statusCode).json({ msg: normalizedError.message });
    }

    console.error(normalizedError.stack);
    return res.status(500).json({ msg: 'Something went wrong, please try again later.' });
};

module.exports = errorHandler;