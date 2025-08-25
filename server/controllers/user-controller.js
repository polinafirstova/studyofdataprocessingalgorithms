const userService = require('../services/user-service');
const ApiError = require('../exceptions/api-error');

class UserController {
    async registration(req, res, next) {
        try {
            const { firstname, lastname, patronymic, email, password } = req.body;
            const userData = await userService.registration(firstname, lastname, patronymic, email, password);
            res.cookie('refreshToken', userData.refreshToken, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
            return res.json(userData);
        } catch (e) {
            next(e);
        }
    }

    async login(req, res, next) {
        try {
            const { email, password } = req.body;
            const userData = await userService.login(email, password);
            res.cookie('refreshToken', userData.refreshToken, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
            return res.json(userData);
        } catch (e) {
            next(e);
        }
    }

    async logout(req, res, next) {
        try {
            const { refreshToken } = req.cookies;
            const token = await userService.logout(refreshToken);
            res.clearCookie('refreshToken');
            return res.json(token);
        } catch (e) {
            next(e);
        }
    }

    async refresh(req, res, next) {
        try {
            const { refreshToken } = req.cookies;
            const userData = await userService.refresh(refreshToken);
            res.cookie('refreshToken', userData.refreshToken, { maxAge: 30 * 24 * 60 * 60 * 1000, httpOnly: true });
            return res.json(userData);
        } catch (e) {
            next(e);
        }
    }

    async getUser(req, res, next) {
        try {
            const { email } = req.body;
            const user = await userService.getUser(email);
            if (!user) {
                return next(ApiError.NotFound('Пользователь не найден'));
            }
            return res.json(user);
        } catch (e) {
            next(e);
        }
    }

    async getUserByID(req, res, next) {
        try {
            const { userID } = req.params;
            const user = await userService.getUserById(userID);
            if (!user) {
                return next(ApiError.NotFound('Пользователь не найден'));
            }
            return res.json(user);
        } catch (e) {
            next(e);
        }
    }

    async getAllUsers(req, res, next) {
        try {
            const users = await userService.getAllUsers();
            return res.json(users);
        } catch (e) {
            next(e);
        }
    }

    async updateUser(req, res, next) {
        try {
            const { userID } = req.params;
            const { lastname, firstname, patronymic, email, role } = req.body;

            const user = await userService.updateUser(userID, lastname, firstname, patronymic, email, role);
            if (!user) {
                return next(ApiError.NotFound('Пользователь не найден'));
            }
            return res.json(user);
        } catch (e) {
            next(e);
        }
    }

    async deleteUser(req, res, next) {
        try {
            const { userID } = req.params;
            await userService.deleteUser(userID);
            return res.json({ message: 'Пользователь успешно удален' });
        } catch (e) {
            next(e);
        }
    }
}

module.exports = new UserController();