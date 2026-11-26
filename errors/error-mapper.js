const { NotFoundError, BadRequestError } = require('./custom-error.js');

const errorMapper = {
    CastError: (err) => new NotFoundError(`No item found with id: ${err.value}`),
    ValidationError: (err) =>
        new BadRequestError(
            Object.values(err.errors)
                .map((item) => item.message)
                .join(', ')
        ),
};

const normalizeError = (err) => {
    if (Object.hasOwn(errorMapper, err.name)) {
        return errorMapper[err.name](err);
    }
    return err;
};

module.exports = { normalizeError };