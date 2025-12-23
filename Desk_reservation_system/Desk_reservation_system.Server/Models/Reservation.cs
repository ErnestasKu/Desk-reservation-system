using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Desk_reservation_system.Server.Models
{
    public class Reservation
    {
        [Key]
        public int IdReservation { get; set; }

        [Required]
        public int IdUser { get; set; }

        [ForeignKey(nameof(IdUser))]
        public User? User { get; set; }

        [Required]
        public int IdDesk { get; set; }

        [ForeignKey(nameof(IdDesk))]
        public Desk? Desk { get; set; }

        [Required]
        public DateOnly StartDate { get; set; }

        [Required]
        public DateOnly EndDate { get; set; }
    }
}
