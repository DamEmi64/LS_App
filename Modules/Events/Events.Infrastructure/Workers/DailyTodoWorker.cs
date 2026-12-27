using Base;
using Events.Domain.Repositories;
using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Text;

namespace Events.Infrastructure.Workers
{
    public class DailyTodoWorker : IWorker
    {
        private readonly IDailyRepository _dailyRepository;

        public DailyTodoWorker(IDailyRepository dailyRepository)
        {
            _dailyRepository = dailyRepository;
        }

        public string Cron => "0 0 * * *";

        [DisplayName("[WORKER] Daily todo setter")]
        public void Execute()
        {
            var dailyTasks = _dailyRepository.GetToRepeat();

            foreach (var task in dailyTasks)
            {
                task.Date = DateTime.Today;
                task.Done = false;
                _dailyRepository.Update(task).Wait();
            }
        }
    }
}
