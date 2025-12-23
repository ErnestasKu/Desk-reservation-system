using Desk_reservation_system.Server.Models;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Hosting;

namespace Desk_reservation_system.Server
{
    public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
    {
        public DbSet<Desk> Desks { get; set; }
        public DbSet<User> Users { get; set; }
        public DbSet<Reservation> Reservations { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Reservation>()
                .HasOne(r => r.User)
                .WithMany()
                .HasForeignKey(r => r.IdUser);

            modelBuilder.Entity<Reservation>()
                .HasOne(r => r.Desk)
                .WithMany()
                .HasForeignKey(r => r.IdDesk);
        }
    }
}
