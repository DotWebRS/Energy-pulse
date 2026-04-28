using Application.User;
using Domain;
using MediatR;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace EnergyPulsefinal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class UserController : ControllerBase{

        private readonly IMediator _mediator;

        public UserController(IMediator mediator)
        {
            _mediator = mediator;
        }

        // GET: api/Astrologers
        [HttpGet("current")]
        [Authorize]
        public async Task<ActionResult<User>> CurrentUser()
        {
            return await _mediator.Send(new CurrentUser.Query());
        }

        [HttpGet("list/{tos}")]
        public async Task<ActionResult<List<UserDto>>> List(String tos) {
            return await _mediator.Send(new List.Query { type = tos });
        }

        // POST: api/Astrologers
        // To protect from overposting attacks, enable the specific properties you want to bind to, for
        // more details, see https://go.microsoft.com/fwlink/?linkid=2123754.
        [HttpPost("login")]
        public async Task<ActionResult<User>> Login(Login.Query query)
        {
            return await _mediator.Send(query);
        }

        [HttpPost("register")]
        public async Task<ActionResult<User>> Register([FromForm]Register.Command command) 
        {
                return await _mediator.Send(command);
        }

        [HttpPut]
        [Authorize]
        public async Task<ActionResult<Unit>> Edit(Edit.Command command) {
            return await _mediator.Send(command);
        }

        [HttpPut("photo")]
        [Authorize]
        public async Task<ActionResult<Unit>> EditPhoto([FromForm]Application.ProfilePhoto.Edit.Command command)
        {
            return await _mediator.Send(command);
        }
    }
}
