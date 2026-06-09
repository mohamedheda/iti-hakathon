using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InventoryApi.Data;
using InventoryApi.Models;
using System.Security.Cryptography;
using System.Text;

namespace InventoryApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        private readonly AppDbContext _db;

        public UsersController(AppDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var users = await _db.Users.Include(u => u.Role).ToListAsync();
            return Ok(users.Select(u => new { u.Id, u.Username, u.FullName, Role = u.Role?.Name, u.IsActive, u.CreatedAt }));
        }

        [HttpPost]
        public async Task<IActionResult> Create(CreateUserRequest req)
        {
            if (await _db.Users.AnyAsync(u => u.Username == req.Username))
                return BadRequest("Username already exists");

            var user = new User
            {
                Username = req.Username,
                PasswordHash = ComputeHash(req.Password),
                FullName = req.FullName,
                Email = req.Email,
                RoleId = req.RoleId
            };

            _db.Users.Add(user);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(GetAll), new { id = user.Id }, new { user.Id });
        }

        private static string ComputeHash(string input)
        {
            using var sha = SHA256.Create();
            var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(input));
            return Convert.ToHexString(bytes);
        }
    }

    public record CreateUserRequest(string Username, string Password, string? FullName, string? Email, int RoleId);
}
