import type Reservation from "../model/Reservation";
import type ReservationInfo from "../model/ReservationInfo";
import { formatDate } from "../utils/DateFormatHelper";
import UserService from "./UserService";

class ReservationService {
    static async makeReservation(idUser: number, idDesk: number, startDate: Date, endDate: Date): Promise<Reservation> {
        const start = formatDate(startDate)
        const end = formatDate(endDate)

        const response = await fetch("/api/reservations", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                IdUser: idUser,
                IdDesk: idDesk,
                StartDate: start,
                EndDate: end
            })
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(errorText || "Reservation failed");
        }

        const data = await response.json();
        return data;
    }

    static async deleteReservation(idRes: number): Promise<void> {
        const response = await fetch(`/api/reservations/${idRes}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to delete reservation: ${response.status} ${errorText}`);
        }
    }

    static async deleteReservationPartial(idRes: number, selectedDate: Date): Promise<void> {
        const date = formatDate(selectedDate);
        const response = await fetch(`/api/reservations/deletePartial?idReservation=${idRes}&date=${date}`, {
            method: "DELETE",
        });

        if (!response.ok) {
            const errorText = await response.text();
            throw new Error(`Failed to delete reservation day: ${response.status} ${errorText}`);
        }
    }

    static async GetUserReservations(idUser: number): Promise<Reservation[]> {
        const response = await fetch(`/api/reservations/userReservations?idUser=${idUser}`, {
            method: "GET",
        });

        if (!response.ok) {
            throw new Error(`Failed to get user reservations: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    }

    static isUserAmongReservers(reservations: ReservationInfo[]): boolean {
        const idUser = UserService.getIdUser();
        return reservations.some(res => res.idUser === idUser);
    }
}
export default ReservationService;
