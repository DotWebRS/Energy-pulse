using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using MediatR;
using Application.EmployerServices;
using Microsoft.AspNetCore.Authorization;
using Domain;

namespace EnergyPulsefinal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class EmployerServicesController : ControllerBase
    {
        private readonly IMediator _mediator;

        public EmployerServicesController(IMediator mediator)
        {
            _mediator = mediator;
        }
        [HttpPost]
        [Authorize]
        public async Task<ActionResult<Unit>> Create(Create.Command command)
        {
            return await _mediator.Send(command);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<EmployerServiceDto>> Details(Guid id) {
            return await _mediator.Send(new Details.Query { Id = id });
        }

        [HttpGet("list/{id}")]
        public async Task<ActionResult<List<EmployerServiceDto>>> List(string id) {
            return await _mediator.Send(new List.Query { UserId = id });
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult<Unit>> Delete(Guid id) {
            return await _mediator.Send(new Delete.Command { Id = id });
        }

        [HttpPut("{id}")]
        [Authorize]
        public async Task<ActionResult<Unit>> Edit(Guid id, Edit.Command command)
        {
            command.Id = id;
            return await _mediator.Send(command);
        }
    }
}
