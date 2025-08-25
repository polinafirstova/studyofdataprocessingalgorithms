import { makeAutoObservable } from 'mobx';
import AuthService from "../services/auth-service";
import UserService from "../services/user-service";

export default class UserStore {
    user = {};
    users = [];
    isAuth = false;
    isStudent = false;
    isTeacher = false;
    isAdmin = false;
    isLoading = false

    constructor() {
        makeAutoObservable(this);
        this.loadUserRoleFromLocalStorage()
        this.loadUserFromLocalStorage()
    }

    setAuth(bool) {
        this.isAuth = bool;
        console.log('setAuth:', bool);
        if (!bool) {
            localStorage.removeItem('userRole')
        }
    }

    setStudent(bool) {
        this.isStudent = bool;
        if (bool) {
            this.setAuth(true)
            localStorage.setItem('userRole', 'student');
        }
    }

    setTeacher(bool) {
        this.isTeacher = bool;
        if (bool) {
            this.setAuth(true)
            localStorage.setItem('userRole', 'teacher');
        }
    }

    setAdmin(bool) {
        this.isAdmin = bool;
        if (bool) {
            this.setAuth(true)
            localStorage.setItem('userRole', 'admin');
        }
    }

    setUser(user) {
        this.user = user
        switch (user.role) {
            case 'student':
                this.setStudent(true)
                this.setAuth(true)
                break;
            case 'teacher':
                this.setTeacher(true)
                this.setAuth(true)
                break;
            case 'admin':
                this.setAdmin(true)
                this.setAuth(true)
                break;
            default:
                this.setAuth(false)
                this.setStudent(false)
                this.setTeacher(false)
                this.setAdmin(false)
        }
    }

    setLoading(bool) {
        this.isLoading = bool
    }

    loadUserRoleFromLocalStorage() {
        const storedRole = localStorage.getItem('userRole');
        if (storedRole) {
            if (storedRole === 'student') {
                this.setStudent(true);
            } else if (storedRole === 'teacher') {
                this.setTeacher(true);
            } else if (storedRole === 'admin') {
                this.setAdmin(true);
            }
        }
    }

    async loadUserFromLocalStorage() {
        const storedUser = localStorage.getItem('userID');
        console.log(storedUser)
        if (storedUser) {
            const user = await this.getUserByID(storedUser)
            if (user) {
                console.log(user)
                this.setUser(user)
            }
        }
    }

    async login(email, password) {
        // this.setLoading(true)
        try {
            const response = await AuthService.login(email, password);
            localStorage.setItem('accessToken', response.data.accessToken);
            localStorage.setItem('userID', response.data.user.id);
            console.log(response.data.user)
            this.setUser(response.data.user)
            return (response.data.user)
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    async registration(firstname, lastname, patronimyc, email, password) {
        // this.setLoading(true)
        try {
            const response = await AuthService.registration(firstname, lastname, patronimyc, email, password);
            localStorage.setItem('accessToken', response.data.accessToken);
            localStorage.setItem('userID', response.data.user.id);
            this.setUser(response.data.user)
            return (response.data.user)
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    async logout() {
        // this.setLoading(true)
        try {
            await AuthService.logout();
            localStorage.removeItem('accessToken');
            localStorage.removeItem('userID');
            this.setUser({});
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    // async checkAuth() {
    //     this.setLoading(true);
    //     try {
    //         const response = await axios.get(`${API_URL}/refresh`, { withCredentials: true });
    //         localStorage.setItem('accessToken', response.data.accessToken);
    //         this.setAuth(true);
    //         this.setUser(response.data.user);
    //     } catch (e) {
    //         console.error(e);
    //     } finally {
    //         this.setLoading(false);
    //     }
    // }

    async getUserByID(userID) {
        // this.setLoading(true)
        try {
            const response = await UserService.getUserByID(userID);
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    async getAllUsers() {
        // this.setLoading(true)
        try {
            const response = await UserService.getAllUsers();
            this.users = response.data;
            return response.data;
        } catch (e) {
            console.error(e);
        } finally {
            this.setLoading(false)
        }
    }

    async updateUser(userID, lastname, firstname, patronimyc, email, role) {
        // this.setLoading(true)
        try {
            console.log(userID, lastname, firstname, patronimyc, email, role)
            const response = await UserService.updateUser(userID, lastname, firstname, patronimyc, email, role);
            console.log(response)
            if (response.status === 200) {
                return true
            } else {
                return false
            }
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }

    async deleteUser(userID) {
        // this.setLoading(true)
        try {
            const response = await UserService.deleteUser(userID);
            return response.status === 200;
        } catch (e) {
            console.error(e);
            return false;
        } finally {
            this.setLoading(false)
        }
    }
}