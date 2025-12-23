import DatePicker from "react-datepicker";
import type Desk from "../model/Desk";
import { useState } from "react";
import ReservationService from "../services/ReservationService";
import UserService from "../services/UserService";
import { formatDate } from "../utils/DateFormatHelper";

type Props = {
  desk: Desk;
  idReservation: number;
  startDate: Date;
  endDate: Date;
  onClose: () => void;
  refreshDesks: () => Promise<void>;
};

export default function RCancelDialog({ desk, idReservation, startDate, endDate, onClose, refreshDesks }: Props) {
  const [cancelMode, setCancelMode] = useState<"single" | "range">("single");
  const [selectedDay, setSelectedDay] = useState<Date>(startDate);

  async function handleConfirm() {
    const idUser = UserService.getIdUser();

    if (!idUser) throw new Error("User not logged in?");
    try {
      if (cancelMode === "range")
        await ReservationService.deleteReservation(idReservation);

      if (cancelMode === "single")
        await ReservationService.deleteReservationPartial(idReservation, selectedDay);

    } catch (error) {
      console.error("Reservation failed:", error);
      alert("Reservation failed");
    }

    refreshDesks();
    onClose();
  }

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-neutral-900 rounded-2xl p-6 flex flex-col gap-4">

        <h2 className="text-xl text-white border-red-700 font-bold border-2 rounded-2xl p-2 bg-black">
          Cancel reservation for {desk.name}
        </h2>

        <div className="flex flex-col gap-4">

          <div className="flex flex-col items-center gap-4">
            <select
              className="border rounded p-2 bg-neutral-800 text-center"
              value={cancelMode}
              onChange={(e) => setCancelMode(e.target.value as "single" | "range")}
            >
              <option value="single">Specific day</option>
              <option value="range">Entire range</option>
            </select>
          </div>

          {cancelMode === "single" && (
            <div className="flex items-center gap-2">
              <label className="font-semibold w-24 text-right">Selected day:</label>
              <DatePicker
                className="border rounded p-3 w-40 focus:outline-none focus:ring-2 focus:ring-red-700 focus:border-red-700 transition"
                selected={selectedDay}
                onChange={(date: Date | null) => date && setSelectedDay(date)}
                minDate={startDate}
                maxDate={new Date(new Date(endDate).getTime() - 24 * 60 * 60 * 1000)}
              />
            </div>
          )}

          {cancelMode === "range" && (
            <div>
              Cancel entire reservation: <br />
              From: {formatDate(startDate)} <br />
              To: {formatDate(endDate)}
            </div>
          )}
        </div>

        {/* BUTTONS */}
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
