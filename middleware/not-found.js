const { NotFoundError } = require('../errors/custom-error.js');

const notFound = (req, res, next) => {
    next(new NotFoundError(`Route ${req.originalUrl} does not exist`));
};

module.exports = notFound;