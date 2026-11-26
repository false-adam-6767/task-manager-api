class CustomAPIError extends Error {
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
    }
}

class NotFoundError extends CustomAPIError {
    constructor(message = 'Not Found') {
        super(message, 404);
    }
}

class BadRequestError extends CustomAPIError {
    constructor(message = 'Bad Request') {
        super(message, 400);
    }
}

module.exports = { CustomAPIError, NotFoundError, BadRequestError };