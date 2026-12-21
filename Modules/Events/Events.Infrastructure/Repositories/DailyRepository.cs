using Base;
using Events.Domain.Entities;
using Events.Domain.Repositories;
using Events.Infrastructure.Db;
using System;
using System.Collections.Generic;
using System.Text;

namespace Events.Infrastructure.Repositories
{
    public class DailyRepository : EntityRepository<EventContext, DailyTask>, IDailyRepository
    {
        public DailyRepository(EventContext dbContext) : base(dbContext)
        {
        }

        public IEnumerable<DailyTask> GetToRepeat() => DbContext.Set<DailyTask>().Where(x => x.Repeat).ToList();
    }
}
