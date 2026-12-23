using Base;
using Events.Domain.Entities;

namespace Events.Application.Dtos
{
    public class DailyTaskDto : IDto<DailyTask, DailyTaskDto>
    {
        public Guid Id { get; set; }
        public string? UserId { get; set; }
        public string? Title { get; set; }
        public bool Repeat { get; set; }
        public bool Done { get; set; }

        public DailyTask ToEntity()
        => new DailyTask
        {
            Id = Id,
            UserId = UserId ?? string.Empty,
            Task = Title ?? string.Empty,
            Repeat = Repeat,
            Done = Done,
            Date = DateTime.Now.Date
        };

        public static DailyTaskDto ToDto(DailyTask entity)
        => new DailyTaskDto
        {
            Id = entity.Id,
            UserId = entity.UserId,
            Title = entity.Task,
            Repeat = entity.Repeat,
            Done = entity.Done
        };
    }
}
