using Base;

namespace Events.Domain.Entities
{
    public class DailyTask: Entity
    {
        public required string UserId { get; set; }
        public required string Task { get; set; }
        public bool Repeat { get; set; } = false;
        public bool Done { get; set; } = false;

        public DateTime Date { get; set; }
    }
}
