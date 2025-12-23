import { useEffect, useState } from "react";
import type User from "../model/User";
import UserService from "../services/UserService";
import type Reservation from "../model/Reservation";
import ReservationService from "../services/ReservationService";
import type Desk from "../model/Desk";
import DeskService from "../services/DeskService";

type UserProfileProps = {
    idUser: number;
};

function UserProfile({ idUser }: UserProfileProps) {
    const [user, setUser] = useState<User>();
    const [reservations, setReservations] = useState<Reservation[]>([]);
    const [desks, setDesks] = useState<Desk[]>([]);

    const fetchUserData = async () => {
        setUser(await UserService.GetUser(idUser));
        setReservations(await ReservationService.GetUserReservations(idUser));
        setDesks(await DeskService.getDeskList());
    };

    useEffect(() => {
        fetchUserData();
    }, [idUser]);

    return (<div className="mt-4 text-lg">
        <div className="font-semibold bg-black rounded-2xl p-2 border">
            {user?.name} {user?.surname}
        </div>

        <div className="mt-4">
            <h3 className="font-semibold mb-2">All reservations:</h3>
            {reservations.length === 0 ? (
                <p className="text-gray-400">No reservations</p>
            ) : (
                <ul className="list-none p-0 space-y-2">
                    {reservations.map((res) => {
                        const desk = desks.find(d => d.idDesk === res.idDesk);
                        return (
                            <li key={res.idReservation} className="flex  gap-2 bg-red-950 rounded px-4 py-2 border">
                                <span> Desk: </span> {desk?.name}
                                <span> from: </span> {new Date(res.startDate).toLocaleDateString()}
                                <span> to: </span> {new Date(res.endDate).toLocaleDateString()}
                            </li>
                        );
                    })}
                </ul>
            )}
        </div>
    </div>

    )

}
export default UserProfile