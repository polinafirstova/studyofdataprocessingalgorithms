class User {
    constructor(firstname, lastname, patronimyc, email, id) {
        this.firstname = firstname
        this.lastname = lastname
        this.patronimyc = patronimyc
        this.email = email
        this.id = id
        this.role = model.role
        this.activationLink = model.activationLink
        this.isActivated = model.isActivated
    }
}

module.exports = User