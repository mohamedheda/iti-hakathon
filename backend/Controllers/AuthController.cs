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
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;

        public AuthController(AppDbContext db)
        {
            _db = db;
        }

        [HttpPost("login")]
        public async Task<IActionResult> Login([FromBody] LoginRequest req)
        {
            var user = await _db.Users.Include(u => u.Role)
                .FirstOrDefaultAsync(u => u.Username == req.Username);

            if (user == null) return Unauthorized("Invalid credentials");

            var hash = ComputeHash(req.Password);
            if (hash != user.PasswordHash) return Unauthorized("Invalid credentials");

            // NOTE: return a simple placeholder token (replace with JWT in production)
            var token = Convert.ToBase64String(Encoding.UTF8.GetBytes($"{user.Username}:{user.Role?.Name}"));

            return Ok(new { token, user = new { user.Id, user.Username, user.FullName, Role = user.Role?.Name } });
        }

        private static string ComputeHash(string input)
        {
            using var sha = SHA256.Create();
            var bytes = sha.ComputeHash(Encoding.UTF8.GetBytes(input));
            return Convert.ToHexString(bytes);
        }
    }

    public record LoginRequest(string Username, string Password);
}
