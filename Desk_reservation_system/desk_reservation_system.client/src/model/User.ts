export default class User {
    readonly idUser: number;
    readonly name: string;
    readonly surname: string;

    constructor(idUser: number, name: string, surname: string) {
        this.idUser = idUser
        this.name = name
        this.surname = surname
    }
}