using Desk_reservation_system.Server.Models;

namespace Desk_reservation_system.Server
{
    public class DeskRefactored
    {
        public int IdDesk { get; set; }
        public string Name { get; set; }
        public Status Status { get; set; }
        public string? MaintenanceInfo { get; set; }
        public List<ReservationInfo> Reservations { get; set; } = [];
    }
}
