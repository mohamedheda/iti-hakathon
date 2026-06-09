using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using InventoryApi.Data;
using InventoryApi.Models;

namespace InventoryApi.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class ProductsController : ControllerBase
    {
        private readonly AppDbContext _db;

        public ProductsController(AppDbContext db)
        {
            _db = db;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var products = await _db.Products.Include(p => p.Supplier).ToListAsync();
            return Ok(products);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var product = await _db.Products.Include(p => p.Supplier).FirstOrDefaultAsync(p => p.Id == id);
            if (product == null) return NotFound();
            return Ok(product);
        }

        [HttpPost]
        public async Task<IActionResult> Create(Product req)
        {
            _db.Products.Add(req);
            await _db.SaveChangesAsync();
            return CreatedAtAction(nameof(Get), new { id = req.Id }, req);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, Product req)
        {
            var product = await _db.Products.FindAsync(id);
            if (product == null) return NotFound();

            product.Name = req.Name;
            product.Description = req.Description;
            product.Category = req.Category;
            product.UnitPrice = req.UnitPrice;
            product.SupplierId = req.SupplierId;
            product.LowStockThreshold = req.LowStockThreshold;

            await _db.SaveChangesAsync();
            return NoContent();
        }
    }
}
