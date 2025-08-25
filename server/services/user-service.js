const UserModel = require('../models/user-model')
const ProgressCourseModel = require('../models/progress-course-model')
const ProgressTopicModel = require('../models/progress-topic-model')
const TestResultModel = require('../models/test-result-model')
const bcrypt = require('bcrypt')
const mailService = require('./mail-service')
const tokenService = require('./token-service')
const UserDto = require('../dtos/user-dto')
const ApiError = require('../exceptions/api-error')

class UserService {
    async registration(firstname, lastname, patronymic, email, password) {
        let candidate = await UserModel.findOne({ email })
        if (candidate) {
            throw ApiError.BadRequest(`Пользователь с электронной почтой ${email} уже существует`)
        }
        const hashPassword = await bcrypt.hash(password, 3)

        const activationLink = tokenService.generateActivationLink();

        const user = await UserModel.create({ firstname, lastname, patronymic, email, password: hashPassword, activationLink });

        // await mailService.sendActivationMail(email, activationLink);

        const userDto = new UserDto(user)
        const tokens = tokenService.generateTokens({ ...userDto })
        await tokenService.saveToken(userDto.id, tokens.refreshToken)

        return {
            ...tokens,
            user: userDto
        }
    }

    async login(email, password) {
        const user = await UserModel.findOne({ email })
        if (!user) {
            throw ApiError.BadRequest(`Пользователь с такой электронной пчтой не найден`)
        }
        const isPassEquals = await bcrypt.compare(password, user.password)
        if (!isPassEquals) {
            throw ApiError.BadRequest(`Неверный пароль ${email, password}`)
        }
        const userDto = new UserDto(user)
        const tokens = tokenService.generateTokens({ ...userDto })
        await tokenService.saveToken(userDto.id, tokens.refreshToken)
        return {
            ...tokens,
            user: userDto
        }
    }

    async logout(refreshToken) {
        const token = await tokenService.removeToken(refreshToken)
        return token
    }

    async refresh(refreshToken) {
        if (!refreshToken) {
            throw ApiError.UnauthorizedError()
        }
        const userData = tokenService.validateRefreshToken(refreshToken)
        const tokenFromDb = await tokenService.findToken(refreshToken)
        if (!userData || !tokenFromDb) {
            throw ApiError.UnauthorizedError()
        }
        const user = await UserModel.findById(userData.id)
        const userDto = new UserDto(user)
        const tokens = tokenService.generateTokens({ ...userDto })
        await tokenService.saveToken(userDto.id, tokens.refreshToken)
        return {
            ...tokens,
            user: userDto
        }
    }

    async activate(activationLink) {
        const user = await UserModel.findOne({ activationLink });
        if (!user) {
            throw ApiError.BadRequest('Некорректная ссылка активации');
        }

        user.isActivated = true;
        user.activationLink = undefined;
        await user.save();

        return user;
    }

    async getUser(email) {
        const user = await UserModel.findOne({ email });
        return user;
    }

    async getUserById(userID) {
        const user = await UserModel.findById(userID);
        return user;
    }

    async getAllUsers() {
        const users = await UserModel.find();
        return users;
    }

    async updateUser(userID, lastname, firstname, patronimyc, email, role) {
        const user = await UserModel.findByIdAndUpdate(userID, { lastname, firstname, patronimyc, email, role }, { new: true });
        if (!user) {
            throw ApiError.NotFound(`Пользователь с ID ${userID} не найден`)
        }
        return user
    }

    async deleteUser(userID) {
        await ProgressCourseModel.deleteMany({ userID });
        await ProgressTopicModel.deleteMany({ userID });
        await TestResultModel.deleteMany({ userID });
        const user = await UserModel.findByIdAndDelete(userID);
        return user
    }
}

module.exports = new UserService()