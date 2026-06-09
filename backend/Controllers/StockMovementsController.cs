using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InventoryApi.Data;
using InventoryApi.Models;

namespace InventoryApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class StockMovementsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public StockMovementsController(AppDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public async Task<IActionResult> GetRecent()
        {
            var list = await _db.StockMovements.Include(s => s.Product).Include(s => s.User)
                .OrderByDescending(s => s.TransactionDate).Take(50).ToListAsync();
            return Ok(list);
        }

        [HttpPost]
        public async Task<IActionResult> Create(StockMovement req)
        {
            using var tx = await _db.Database.BeginTransactionAsync();
            try
            {
                var product = await _db.Products.FindAsync(req.ProductId);
                if (product == null) return BadRequest("Product not found");

                // Update stock
                if (req.MovementType == "IN") product.CurrentStock += req.Quantity;
                else if (req.MovementType == "OUT") product.CurrentStock -= req.Quantity;
                else return BadRequest("Invalid movement type");

                _db.StockMovements.Add(req);
                await _db.SaveChangesAsync();

                // Create audit log
                var audit = new AuditLog
                {
                    EntityName = "Product",
                    EntityId = product.Id,
                    Action = req.MovementType == "IN" ? "StockIn" : "StockOut",
                    PerformedBy = req.UserId,
                    Details = $"Quantity: {req.Quantity}; Reference: {req.Reference}"
                };
                _db.AuditLogs.Add(audit);
                await _db.SaveChangesAsync();

                await tx.CommitAsync();
                return CreatedAtAction(nameof(GetRecent), new { id = req.Id }, req);
            }
            catch
            {
                await tx.RollbackAsync();
                throw;
            }
        }
    }
}
