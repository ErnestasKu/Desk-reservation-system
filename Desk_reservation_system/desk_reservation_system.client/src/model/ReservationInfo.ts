export default class ReservationInfo {
    readonly idReservation: number;
    readonly idUser: number;
    readonly name: string;
    readonly surname: string;
    readonly startDate: Date;
    readonly endDate: Date;

    constructor(
        idReservation: number,
        idUser: number,
        name: string,
        surname: string,
        startDate: Date,
        endDate: Date
    ) {
        this.idReservation = idReservation;
        this.idUser = idUser;
        this.name = name;
        this.surname = surname;
        this.startDate = startDate;
        this.endDate = endDate;
    }
}