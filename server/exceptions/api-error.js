class ApiError extends Error {
    constructor(status, message, errors = []) {
        super(message);
        this.status = status;
        this.errors = errors;

        this.name = this.constructor.name;

        Error.captureStackTrace(this, this.constructor);
    }

    static UnauthorizedError() {
        return new ApiError(401, 'Пользователь не авторизован');
    }

    static BadRequest(message, errors = []) {
        return new ApiError(400, message, errors);
    }

    static NotFound() {
        return new ApiError(404, 'Запрашиваемый ресурс не найден');
    }

    static InternalServerError(message, errors = []) {
        return new ApiError(500, message, errors);
    }
}

module.exports = ApiError;
