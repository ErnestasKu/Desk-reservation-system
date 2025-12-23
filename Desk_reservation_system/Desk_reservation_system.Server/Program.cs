using Desk_reservation_system.Server;
using Desk_reservation_system.Server.Models;
using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.

builder.Services.AddControllers();
// Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddDbContext<AppDbContext>(options =>
options.UseInMemoryDatabase(builder.Configuration.GetConnectionString("DeskReservationDb"))
);

var app = builder.Build();

// seed db entries
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();

    db.Desks.AddRange(
            new Desk { IdDesk = 1, Name = "A1", UnderMaintenance = false },
            new Desk { IdDesk = 2, Name = "A2", UnderMaintenance = false },
            new Desk { IdDesk = 3, Name = "A3", UnderMaintenance = true, MaintenanceInfo = "It's broken" },
            new Desk { IdDesk = 4, Name = "B1", UnderMaintenance = false },
            new Desk { IdDesk = 5, Name = "B2", UnderMaintenance = true, MaintenanceInfo = "It's really broken" },
            new Desk { IdDesk = 6, Name = "B3", UnderMaintenance = false },
            new Desk { IdDesk = 7, Name = "C1", UnderMaintenance = false },
            new Desk { IdDesk = 8, Name = "C2", UnderMaintenance = false },
            new Desk { IdDesk = 9, Name = "C3", UnderMaintenance = true, MaintenanceInfo = "Someone stole it" },
            new Desk { IdDesk = 10, Name = "D1", UnderMaintenance = false },
            new Desk { IdDesk = 11, Name = "D2", UnderMaintenance = false },
            new Desk { IdDesk = 12, Name = "D3", UnderMaintenance = false }
    );
    db.Users.AddRange(
        new User { IdUser = 1, Name = "John", Surname = "Johnson" },
        new User { IdUser = 2, Name = "Alex", Surname = "Alexon" },
        new User { IdUser = 3, Name = "Some", Surname = "Guy" }
        );
    db.Reservations.AddRange(
        new Reservation { IdReservation = 1, IdUser = 1, IdDesk = 1, StartDate = new DateOnly(2025, 12, 13), EndDate = new DateOnly(2025, 12, 26) },
        new Reservation { IdReservation = 2, IdUser = 2, IdDesk = 1, StartDate = new DateOnly(2025, 12, 27), EndDate = new DateOnly(2025, 12, 29) },
        new Reservation { IdReservation = 3, IdUser = 3, IdDesk = 7, StartDate = new DateOnly(2025, 12, 13), EndDate = new DateOnly(2025, 12, 29) }
        );

    db.SaveChanges();

}

app.UseDefaultFiles();
app.UseStaticFiles();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();
