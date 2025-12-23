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
    public class ReservationsController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ReservationsController(AppDbContext context)
        {
            _context = context;
        }

        // GET: api/Reservations
        [HttpGet]
        public async Task<ActionResult<IEnumerable<Reservation>>> GetReservations()
        {
            return await _context.Reservations.ToListAsync();
        }

        // GET: api/Reservations/5
        [HttpGet("{id}")]
        public async Task<ActionResult<Reservation>> GetReservation(int id)
        {
            var reservation = await _context.Reservations.FindAsync(id);

            if (reservation == null)
            {
                return NotFound();
            }

            return reservation;
        }

        [HttpGet("userReservations")]
        public async Task<ActionResult<Reservation[]>> GetUserReservations(int idUser)
        {
            var reservations = await _context.Reservations.Where(r => r.IdUser == idUser).ToListAsync();

            if (reservations == null)
            {
                return NotFound();
            }

            return Ok(reservations);
        }

        // PUT: api/Reservations/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutReservation(int id, Reservation reservation)
        {
            if (id != reservation.IdReservation)
            {
                return BadRequest();
            }

            _context.Entry(reservation).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ReservationExists(id))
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

        // POST: api/Reservations
        [HttpPost]
        public async Task<ActionResult<Reservation>> PostReservation(Reservation reservation)
        {
            var userExists = await _context.Users.AnyAsync(u => u.IdUser == reservation.IdUser);
            var deskExists = await _context.Desks.AnyAsync(d => d.IdDesk == reservation.IdDesk);

            if (!userExists || !deskExists)
                return BadRequest("Foreign key check failed");

            if (reservation.EndDate < reservation.StartDate)
                return BadRequest("End date cannot be earlier than start date");

            if (reservation.StartDate < DateOnly.FromDateTime(DateTime.Today) ||
                reservation.EndDate < DateOnly.FromDateTime(DateTime.Today))
                return BadRequest("Reservation date cannot be earlier than today");

            _context.Reservations.Add(reservation);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetReservation", new { id = reservation.IdReservation }, reservation);
        }

        // DELETE: api/Reservations/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteReservation(int id)
        {
            var reservation = await _context.Reservations.FindAsync(id);
            if (reservation == null)
            {
                return NotFound();
            }

            _context.Reservations.Remove(reservation);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        [HttpDelete("deletePartial")]
        public async Task<IActionResult> DeleteReservationPartial(int idReservation, DateOnly date)
        {
            var res = await _context.Reservations.FirstOrDefaultAsync(r => r.IdReservation == idReservation);

            if (res == null)
                return BadRequest("No such reservation found");

            if (date < res.StartDate || date > res.EndDate)
                return BadRequest("Selected day not in reservation");

            // reservation is 1 day long
            if (res.StartDate == date && res.EndDate == date.AddDays(1))
            {
                await DeleteReservation(idReservation);
            }
            // shorten from start
            else if (res.StartDate == date)
            {
                res.StartDate = res.StartDate.AddDays(1);
                await PutReservation(idReservation, res);
            }
            // shorten from end
            else if (res.EndDate == date)
            {
                res.EndDate = res.EndDate.AddDays(-1);
                await PutReservation(idReservation, res);
            }
            // split
            else
            {
                DateOnly halfStart1 = res.StartDate;
                DateOnly halfEnd1 = date.AddDays(-1);

                DateOnly halfStart2 = date.AddDays(1);
                DateOnly halfEnd2 = res.EndDate;

                await DeleteReservation(idReservation);

                // add if length is at least 1 full day
                if (halfStart1 < halfEnd1)
                {
                    Reservation half1 = new Reservation()
                    {
                        IdUser = res.IdUser,
                        IdDesk = res.IdDesk,
                        StartDate = halfStart1,
                        EndDate = halfEnd1,
                    };
                    _context.Reservations.Add(half1);
                }

                // add if length is at least 1 full day
                if (halfStart2 < halfEnd2)
                {
                    Reservation half2 = new Reservation()
                    {
                        IdUser = res.IdUser,
                        IdDesk = res.IdDesk,
                        StartDate = halfStart2,
                        EndDate = halfEnd2,
                    };
                    _context.Reservations.Add(half2);
                }
            }
            await _context.SaveChangesAsync();
            return Ok();
        }

        private bool ReservationExists(int id)
        {
            return _context.Reservations.Any(e => e.IdReservation == id);
        }
    }
}
