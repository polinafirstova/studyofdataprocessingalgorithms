import $api from "../http";

export default class UserService {
    static async getAllUsers() {
        return $api.get(`/users`)
    }

    static async getUser(email) {
        return $api.get(`/user`, { email })
    }

    static async getUserByID(userID) {
        return $api.get(`/user/${userID}`)
    }

    static async deleteUser(userID) {
        return $api.delete(`/user/${userID}`)
    }

    static async updateUser(userID, lastname, firstname, patronimyc, email, role) {
        return $api.put(`/user/${userID}`, { lastname, firstname, patronimyc, email, role })
    }

    static async getProgress(userID) {
        return $api.get(`/progress/${userID}`)
    }
}