module.exports = class UserDto {
    firstname;
    lastname;
    patronymic;
    email;
    id;
    password;
    role;
    activationLink;
    isActivated;

    constructor(model) {
        this.firstname = model.firstname
        this.lastname = model.lastname
        this.patronymic = model.patronymic
        this.email = model.email
        this.password = model.password
        this.role = model.role
        this.activationLink = model.activationLink
        this.isActivated = model.isActivated
        this.id = model._id
    }
}
