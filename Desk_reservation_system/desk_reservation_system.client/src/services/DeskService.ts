import type Desk from "../model/Desk";
import { formatDate } from "../utils/DateFormatHelper";

class DeskService {
    static async getDesksRefactored(startDate: Date, endDate: Date): Promise<Desk[]> {
        const start = formatDate(startDate)
        const end = formatDate(endDate)

        const response = await fetch(`/api/desks/refactored?startDate=${start}&endDate=${end}`);

        if (!response.ok) {
            throw new Error(`Failed to retrieve desks: ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    }

    static async getDesk(idDesk: number): Promise<Desk> {
        const response = await fetch(`/api/desks/${idDesk}`, {
            method: "GET",
        });

        if (!response.ok) {
            throw new Error(`Failed to get desk: ${response.statusText}`);
        }

        const data: Desk = await response.json();
        return data;
    }

    static async getDeskList(): Promise<Desk[]> {
        const response = await fetch(`/api/desks`, {
            method: "GET",
        });

        if (!response.ok) {
            throw new Error(`Failed to get desk: ${response.statusText}`);
        }

        const data: Desk[] = await response.json();
        return data;
    }
}

export default DeskService;
