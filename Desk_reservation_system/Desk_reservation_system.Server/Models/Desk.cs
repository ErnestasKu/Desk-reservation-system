using System.ComponentModel.DataAnnotations;

namespace Desk_reservation_system.Server.Models
{
    public class Desk
    {
        [Key]
        public int IdDesk { get; set; }

        [Required]
        public string Name { get; set; } = "";

        [Required]
        public bool UnderMaintenance { get; set; }

        public string? MaintenanceInfo { get; set; }
    }
}
