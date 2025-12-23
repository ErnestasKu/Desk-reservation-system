import { DeskStatus } from "./DeskStatus";
import ReservationInfo from "./ReservationInfo";

export default class Desk {
    readonly idDesk: number;
    readonly name: string;
    readonly status: DeskStatus;
    readonly maintenanceInfo: string;
    readonly reservations: ReservationInfo[];

    constructor(
        idDesk: number,
        name: string,
        status: DeskStatus,
        maintenanceInfo: string,
        reservations: ReservationInfo[]
    ) {
        this.idDesk = idDesk;
        this.name = name;
        this.status = status;
        this.maintenanceInfo = maintenanceInfo;
        this.reservations = reservations;
    }
}