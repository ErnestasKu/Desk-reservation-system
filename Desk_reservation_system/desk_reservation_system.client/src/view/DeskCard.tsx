import type Desk from "../model/Desk";
import { MdOutlineDesk } from "react-icons/md";
import { DeskStatus } from "../model/DeskStatus";
import { useState } from "react";
import ROpenDialog from "./RMakeDialog";
import ReservationService from "../services/ReservationService";
import RCancelDialog from "./RCancelDialog";
import UserService from "../services/UserService";

type DeskCardProps = {
  desk: Desk;
  startDate: Date;
  endDate: Date;
  refreshDesks: () => Promise<void>;
}

function GetStatusColor(status: DeskStatus) {
  let color: string = "white";
  switch (status) {
    case DeskStatus.Open:
      color = "green";
      break;
    case DeskStatus.Maintenance:
      color = "yellow";
      break;
    case DeskStatus.Reserved:
      color = "red";
      break;
  }
  return color;
}

function GetHoverText(props: DeskCardProps) {
  let text: string = "";
  switch (props.desk.status) {
    case DeskStatus.Open:
      text = "Open for reservation";
      break;
    case DeskStatus.Maintenance:
      text = "Under maintenance: \n" + props.desk.maintenanceInfo;
      break;
    case DeskStatus.Reserved:
      props.desk.reservations.forEach(res => {
        text += `Reserved by: ${res.name} ${res.surname}\n`;
        text += `From: ${res.startDate} To: ${res.endDate}\n\n`;
      });
      break;
  }
  return text;
}
export default function DeskCard(props: DeskCardProps) {
  const [openRMake, setOpenRM] = useState(false);
  const [openRCancel, setOpenRC] = useState(false);

  const idUser = UserService.getIdUser();
  const res = props.desk.reservations.find(res => res.idUser === idUser);

  return (
    <>
      <div className="bg-neutral-800 shadow-sm rounded-2xl transition-shadow p-4 items-center gap-4 hover:shadow-neutral-200"
        title={GetHoverText(props)}
      >

        <div className="flex items-center">
          <div className="font-bold border-2 p-4 rounded-2xl bg-neutral-900">
            <p>{props.desk.name}</p>
          </div>

          <div className="flex justify-center">
            <MdOutlineDesk size={120} color={GetStatusColor(props.desk.status)} />
          </div>
        </div>

        {/* OPEN */}
        {props.desk.status === DeskStatus.Open && (
          <button className="bg-green-700 rounded p-2 w-full hover:bg-green-900 transition font-bold"
            onClick={() => setOpenRM(true)}
          >
            Open
          </button>
        )}

        {/* MAINTENANCE */}
        {props.desk.status === DeskStatus.Maintenance && (
          <div className="border-2 border-yellow-500 rounded p-2 w-full font-semibold text-yellow-500"
          >
            Under maintenance
          </div>
        )}

        {/* RESERVED by user */}
        {props.desk.status === DeskStatus.Reserved && ReservationService.isUserAmongReservers(props.desk.reservations) && (

          <button className="bg-orange-500 rounded p-2 w-full hover:bg-orange-900 transition font-bold"
            onClick={() => setOpenRC(true)}
          >
            Cancel reservation
          </button>
        )}

        {/* RESERVED by someone else */}
        {props.desk.status === DeskStatus.Reserved && !ReservationService.isUserAmongReservers(props.desk.reservations) && (
          <div className="border-2 border-red-700 rounded p-2 w-full font-semibold text-red-700"
          >
            Reserved
          </div>
        )}


      </div>

      {/* reservation maker */}
      {openRMake && (
        <ROpenDialog
          desk={props.desk}
          startDate={props.startDate}
          endDate={props.endDate}
          onClose={() => setOpenRM(false)}
          refreshDesks={props.refreshDesks}
        />
      )}

      {/* reservation deletion */}
      {openRCancel && (
        <RCancelDialog
          desk={props.desk}
          idReservation={res ? res.idReservation : -1}
          startDate={res ? new Date(res.startDate) : props.startDate}
          endDate={res ? new Date(res.endDate) : props.endDate}
          onClose={() => setOpenRC(false)}
          refreshDesks={props.refreshDesks}
        />
      )}
    </>
  )
}