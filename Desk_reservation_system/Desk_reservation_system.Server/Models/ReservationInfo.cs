namespace Desk_reservation_system.Server
{
    // class for reservation hover info
    public class ReservationInfo
    {
        public int IdReservation { get; set; }
        public int IdUser { get; set; }
        public string Name { get; set; } = "";
        public string Surname { get; set; } = "";
        public DateOnly StartDate { get; set; }
        public DateOnly EndDate { get; set; }
    }
}
