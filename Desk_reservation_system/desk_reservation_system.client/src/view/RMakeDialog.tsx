import DatePicker from "react-datepicker";
import type Desk from "../model/Desk";
import { useState } from "react";
import ReservationService from "../services/ReservationService";
import UserService from "../services/UserService";

type Props = {
  desk: Desk;
  startDate: Date;
  endDate: Date;
  onClose: () => void;
  refreshDesks: () => Promise<void>;
};

export default function ROpenDialog({ desk, startDate, endDate, onClose, refreshDesks }: Props) {
  const [newStartDate, setNewStartDate] = useState<Date>(startDate);
  const [newEndDate, setNewEndDate] = useState<Date>(endDate);

  async function handleConfirm() {
    const idUser = UserService.getIdUser();

    if (!idUser) throw new Error("User not logged in?");
    try {
      await ReservationService.makeReservation(idUser, desk.idDesk, newStartDate, newEndDate);
    } catch (error) {
      console.error("Reservation failed:", error);
      alert("Reservation failed");
    }

    refreshDesks();
    onClose();
  }

  const datePickerClass =
    "border rounded p-3 w-48 focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-red-700 transition";

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">

      <div className="bg-neutral-900 rounded-2xl p-6 flex flex-col gap-4">

        <h2 className="text-xl text-white border-red-700 font-bold border-2 rounded-2xl p-2 bg-black">
          Reserve desk {desk.name}
        </h2>

        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <label className="font-semibold w-24 text-right">Start Date:</label>
            <DatePicker
              className={datePickerClass}
              selected={newStartDate}
              onChange={(date: Date | null) => date && setNewStartDate(date)}
            />
          </div>

          <div className="flex items-center gap-2">
            <label className="font-semibold w-24 text-right">End Date:</label>
            <DatePicker
              className={datePickerClass}
              selected={newEndDate}
              onChange={(date: Date | null) => date && setNewEndDate(date)}
            />
          </div>
        </div>


        <div className="flex justify-center gap-2">
          <button className="px-4 py-2 rounded font-bold bg-neutral-700 hover:bg-neutral-800" onClick={onClose}>
            Cancel
          </button>
          <button className="px-4 py-2 rounded font-bold bg-red-700 hover:bg-red-950" onClick={handleConfirm}>
            Confirm
          </button>
        </div>

      </div>
    </div>
  );
}
