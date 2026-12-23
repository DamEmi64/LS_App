using Base;
using Events.Domain.Entities;
using System;
using System.Collections.Generic;
using System.Text;

namespace Events.Domain.Repositories
{
    public interface IDailyRepository : IEntityRepository<DailyTask>
    {
        IEnumerable<DailyTask> GetToRepeat();
    }
}
