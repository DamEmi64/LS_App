using Base.Helpers;
using Events.Application.Dtos;
using Events.Domain.Entities;

namespace Events.Application.Filters
{
    public class DailyFilter : IEntityFilter<DailyTask, DailyTaskDto>
    {
        public int Page { get; set; }
        public int PageSize { get; set; } = 10;
        public string? Title { get; set; }
  
        public IEnumerable<DailyTaskDto> Filter(IEnumerable<DailyTask> data, out int? count)
        {
            if (!string.IsNullOrEmpty(Title))
            {
                data = data.Where(x => x.Task.Contains(Title));
            }

            count = data.Count();

            return data.Skip(Page * PageSize).Take(PageSize).Select(DailyTaskDto.ToDto);
        }
    }
}
