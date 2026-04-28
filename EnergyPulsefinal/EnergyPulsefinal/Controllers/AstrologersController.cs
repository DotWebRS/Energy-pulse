using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Domain;
using MediatR;
using Application.Astrologers;
using Microsoft.AspNetCore.Authorization;

namespace EnergyPulsefinal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AstrologersController : ControllerBase
    {
        private readonly IMediator _mediator;

        public AstrologersController(IMediator mediator)
        {
            _mediator = mediator;
        }

        // GET: api/Astrologers
        [HttpGet]
        public async Task<ActionResult<List<Astrologer>>> List()
        {
            return await _mediator.Send(new List.Query());
        }

        // GET: api/Astrologers/5
        [HttpGet("{id}")]
        
        public async Task<ActionResult<Astrologer>> Details(int id)
        {
            var astrologer = await _mediator.Send(new Details.Query { Id = id });

            if (astrologer == null)
            {
                return NotFound();
            }

            return astrologer;
        }

        // PUT: api/Astrologers/5
        // To protect from overposting attacks, enable the specific properties you want to bind to, for
        // more details, see https://go.microsoft.com/fwlink/?linkid=2123754.
        [HttpPut("{id}")]
        public async Task<ActionResult<Unit>> Edit(int id, Edit.Command command)
        {
            command.Id = id;
            return await _mediator.Send(command);
        }

        // POST: api/Astrologers
        // To protect from overposting attacks, enable the specific properties you want to bind to, for
        // more details, see https://go.microsoft.com/fwlink/?linkid=2123754.
        [HttpPost]
        public async Task<ActionResult<Unit>> Create(Create.Command command)
        {
            return await _mediator.Send(command);
        }

        // DELETE: api/Astrologers/5
        [HttpDelete("{id}")]
        public async Task<ActionResult<Unit>> Delete(int id)
        {
            return await _mediator.Send(new Delete.Command { Id = id });
        }

        /*private bool AstrologerExists(int id)
        {
            return _context.Astrologers.Any(e => e.Id == id);
        }*/
    }
}
