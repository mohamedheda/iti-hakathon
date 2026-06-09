using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace InventoryApi.Models
{
    public class Product
    {
        [Key]
        public int Id { get; set; }

        [MaxLength(64)]
        public string? Sku { get; set; }

        [Required]
        [MaxLength(200)]
        public string Name { get; set; }

        public string? Description { get; set; }

        [MaxLength(100)]
        public string? Category { get; set; }

        [Column(TypeName = "decimal(18,2)")]
        public decimal? UnitPrice { get; set; }

        public int CurrentStock { get; set; } = 0;

        [ForeignKey("Supplier")]
        public int? SupplierId { get; set; }
        public Supplier? Supplier { get; set; }

        public int? LowStockThreshold { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    }
}
