using System.ComponentModel.DataAnnotations;

namespace Desk_reservation_system.Server.Models
{
    public class User
    {
        [Key]
        public int IdUser { get; set; }

        [Required]
        public string Name { get; set; } = "";

        [Required]
        public string Surname { get; set; } = "";
    }
}
