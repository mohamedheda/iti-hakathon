using System.ComponentModel.DataAnnotations;

namespace InventoryApi.Models
{
    public class AuditLog
    {
        [Key]
        public int Id { get; set; }

        [MaxLength(100)]
        public string? EntityName { get; set; }

        public int? EntityId { get; set; }

        [MaxLength(50)]
        public string Action { get; set; }

        public int? PerformedBy { get; set; }

        public DateTime PerformedAt { get; set; } = DateTime.UtcNow;

        [MaxLength(2000)]
        public string? Details { get; set; }
    }
}
