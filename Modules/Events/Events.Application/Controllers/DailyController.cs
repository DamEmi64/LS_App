using Base;
using Events.Application.Dtos;
using Events.Application.Filters;
using Events.Domain.Dictionaries;
using Events.Domain.Repositories;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Events.Application.Controllers
{
    [AuthPermission("events")]
    public class DailyController : BaseController
    {
        private IDailyRepository _dailyRepository;

        public DailyController(IControllerService controllerService, IDailyRepository dailyRepository) : base(controllerService)
        {
            _dailyRepository = dailyRepository;
        }

        [HttpGet("{id}")]
        [ProducesResponseType(typeof(DailyTaskDto), StatusCodes.Status200OK)]
        public async Task<IActionResult> Details(Guid id)
        {
            var result = await _dailyRepository.Get(id);

            if (result is null)
            {
                return NotFound();
            }

            var dto = DailyTaskDto.ToDto(result);
            return Json(dto);
        }

        [HttpGet("")]
        [ProducesResponseType(typeof(ResponseList<DailyTaskDto>), StatusCodes.Status200OK)]
        public async Task<IActionResult> ListData([FromQuery] DailyFilter filter)
        {
            var currentUserId = CurrentUser?.UserId;
            var events = _dailyRepository.GetAll().Where(x=>x.Date == DateTime.Now.Date && x.UserId == currentUserId);
            return Json(filter.Filter(events, out var count), count);
        }

        [HttpPost("")]
        public async Task<IActionResult> Create([FromBody] DailyTaskDto dto)
        {
            var daily = dto.ToEntity();

            await _dailyRepository.Add(daily);

            return Ok();
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Edit(Guid id, [FromBody] DailyTaskDto dto)
        {

            var entity = await _dailyRepository.Get(id);
            ArgumentNullException.ThrowIfNull(entity);

            entity.Task = dto.Title;
            entity.Repeat = dto.Repeat;
            entity.Done = dto.Done;

            await _dailyRepository.Update(entity);
            await Notifier.Success(EventLogs.EventUpdated, dto.Title);

            return Ok();
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(Guid id)
        {
            await _dailyRepository.Remove(id);
            await Notifier.Success(EventLogs.EventDeleted, id);

            return Ok();
        }

        [HttpPut("{id}/Repeat/TurnOff")]
        public async Task<IActionResult> TurnOffRepeat(Guid id)
        {
            var entity = await _dailyRepository.Get(id);
            ArgumentNullException.ThrowIfNull(entity);

            entity.Repeat = false;
            await _dailyRepository.Update(entity);

            return Ok();
        }

        [HttpPut("{id}/Repeat/TurnOn")]
        public async Task<IActionResult> TurnOnRepeat(Guid id)
        {
            var entity = await _dailyRepository.Get(id);
            ArgumentNullException.ThrowIfNull(entity);

            entity.Repeat = true;
            await _dailyRepository.Update(entity);

            return Ok();
        }

        [HttpPut("{id}/Repeat/TurnOff")]
        public async Task<IActionResult> TurnOffRepeat(Guid id)
        {
            var entity = await _dailyRepository.Get(id);
            ArgumentNullException.ThrowIfNull(entity);

            entity.Repeat = false;
            await _dailyRepository.Update(entity);

            return Ok();
        }

        [HttpPut("{id}/MarkAsDone")]
        public async Task<IActionResult> MarkAsDone(Guid id)
        {
            var entity = await _dailyRepository.Get(id);
            ArgumentNullException.ThrowIfNull(entity);

            entity.Done = true;
            await _dailyRepository.Update(entity);

            return Ok();
        }
    }
}
