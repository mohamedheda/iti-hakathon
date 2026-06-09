using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InventoryApi.Data;
using InventoryApi.Models;

namespace InventoryApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class SuppliersController : ControllerBase
    {
        private readonly AppDbContext _db;

        public SuppliersController(AppDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var list = await _db.Suppliers.ToListAsync();
            return Ok(list);
        }

        [HttpPost]
        public async Task<IActionResult> Create(Supplier req)
        {
            _db.Suppliers.Add(req);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(GetAll), new { id = req.Id }, req);
        }
    }
}
