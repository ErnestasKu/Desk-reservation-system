import DatePicker from "react-datepicker";
import Desk from "../model/Desk"
import DeskCard from "./DeskCard"
import { useEffect, useState } from "react";
import "react-datepicker/dist/react-datepicker.css";
import DeskService from "../services/DeskService";

function SharedDesks() {
    // today
    const [startDate, setStartDate] = useState<Date>(new Date())
    // tomorrow
    const [endDate, setEndDate] = useState<Date>(() => {
        const date = new Date();
        date.setDate(date.getDate() + 1);
        return date;
    });

    const [desks, setDesks] = useState<Desk[]>([]);

    const fetchDesks = async () => {
        setDesks(await DeskService.getDesksRefactored(startDate, endDate));
    };

    useEffect(() => {
        fetchDesks();
    }, []);

    const datePickerClass =
        "border rounded p-3 w-48 focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-red-700 transition";

    return (
        <div>
            <div className="text-left text-2xl my-4 flex items-center">

                <div className="text-left text-2xl my-4 flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                    <label className="p-3">
                        Desks from:
                    </label>
                    <DatePicker
                        className={datePickerClass}
                        selected={startDate}
                        minDate={new Date()}
                        onChange={(date: Date | null) => {
                            if (date) {
                                setStartDate(date);
                                DeskService.getDesksRefactored(date, endDate).then(setDesks);
                            }
                        }}
                    />
                    <label className="p-3">
                        to:
                    </label>
                    <DatePicker
                        className={datePickerClass}
                        selected={endDate}
                        minDate={new Date(startDate.getTime() + 24 * 60 * 60 * 1000)}
                        onChange={(date: Date | null) => {
                            if (date) {
                                setEndDate(date);
                                DeskService.getDesksRefactored(startDate, date).then(setDesks);
                            }
                        }}
                    />
                </div>
            </div>
            <div className="grid grid-cols-4 gap-4">
                {desks.map(desk =>
                    < DeskCard
                        key={desk.idDesk}
                        desk={desk}
                        startDate={startDate}
                        endDate={endDate}
                        refreshDesks={fetchDesks} />
                )}
            </div>
        </div>
    )
}

export default SharedDesks