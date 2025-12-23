using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Desk_reservation_system.Server;
using Desk_reservation_system.Server.Models;

namespace Desk_reservation_system.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class DesksController : ControllerBase
    {
        private readonly AppDbContext _context;

        public DesksController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Desks
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Desk>>> GetDesks()
        {
            return await _context.Desks.ToListAsync();
        }

        [HttpGet("refactored")]
        public async Task<ActionResult<IEnumerable<DeskRefactored>>> GetDesksRefactored(DateOnly startDate, DateOnly endDate)
        {
            if (endDate <= startDate)
                return BadRequest("Reservation must be at least 1 day");

            var desks = await _context.Desks.ToListAsync();
            var reservations = await _context.Reservations.ToListAsync();
            var users = await _context.Users.ToListAsync();

            var deskRefactoredList = desks.Select(desk =>
            {
                // reservation info get
                var deskReservations = reservations
                    .Where(r => r.IdDesk == desk.IdDesk &&
                                r.StartDate < endDate &&
                                r.EndDate > startDate)
                    .Select(r =>
                    {
                        var user = users.FirstOrDefault(u => u.IdUser == r.IdUser);
                        return new ReservationInfo
                        {
                            IdReservation = r.IdReservation,
                            IdUser = user?.IdUser ?? 0,
                            Name = user?.Name ?? "",
                            Surname = user?.Surname ?? "",
                            StartDate = r.StartDate,
                            EndDate = r.EndDate
                        };
                    })
                    .ToList();

                // status get
                Status status = desk.UnderMaintenance ? Status.Maintenance : Status.Open;
                if (deskReservations.Any() && status == Status.Open)
                    status = Status.Reserved;

                // final refactored desk info object
                return new DeskRefactored
                {
                    IdDesk = desk.IdDesk,
                    Name = desk.Name,
                    Status = status,
                    MaintenanceInfo = desk.MaintenanceInfo,
                    Reservations = deskReservations
                };
            }).ToList();

            return Ok(deskRefactoredList);
        }

        // GET: api/Desks/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Desk>> GetDesk(int id)
        {
            var desk = await _context.Desks.FindAsync(id);

            if (desk == null)
            {
                return NotFound();
            }

            return desk;
        }

        // PUT: api/Desks/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutDesk(int id, Desk desk)
        {
            if (id != desk.IdDesk)
            {
                return BadRequest();
            }

            _context.Entry(desk).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!DeskExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Desks
        [HttpPost]
        public async Task<ActionResult<Desk>> PostDesk(Desk desk)
        {
            _context.Desks.Add(desk);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetDesk", new { id = desk.IdDesk }, desk);
        }

        // DELETE: api/Desks/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteDesk(int id)
        {
            var desk = await _context.Desks.FindAsync(id);
            if (desk == null)
            {
                return NotFound();
            }

            _context.Desks.Remove(desk);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool DeskExists(int id)
        {
            return _context.Desks.Any(e => e.IdDesk == id);
        }
    }
}
