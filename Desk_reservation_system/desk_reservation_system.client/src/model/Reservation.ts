export default class Reservation {
    readonly idReservation: number;
    readonly idUser: number;
    readonly idDesk: number;
    readonly startDate: Date;
    readonly endDate: Date;

    constructor(
        idReservation: number,
        idUser: number,
        idDesk: number,
        startDate: Date,
        endDate: Date
    ) {
        this.idReservation = idReservation;
        this.idUser = idUser;
        this.idDesk = idDesk;
        this.startDate = startDate;
        this.endDate = endDate;
    }
}