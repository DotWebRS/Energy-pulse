using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Domain;
using Persistence;
using MediatR;
using Application.TarotReaders;
using Microsoft.EntityFrameworkCore.Update.Internal;
using Microsoft.AspNetCore.Authorization;

namespace EnergyPulsefinal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class TarotReadersController : ControllerBase
    {
        private readonly IMediator _mediator;

        public TarotReadersController(IMediator mediator)
        {
            _mediator = mediator;
        }

        // GET: api/TarotReaders
        [HttpGet]
        public async Task<ActionResult<List<TarotReader>>> List()
        {
            return await _mediator.Send(new List.Query());
        }

        // GET: api/TarotReaders/5
        [HttpGet("{id}")]
        public async Task<ActionResult<TarotReader>> Details(int id)
        {
            var tarotReader = await _mediator.Send(new Details.Query { Id = id });

            if (tarotReader == null)
            {
                return NotFound();
            }

            return tarotReader;
        }

        // PUT: api/TarotReaders/5
        // To protect from overposting attacks, enable the specific properties you want to bind to, for
        // more details, see https://go.microsoft.com/fwlink/?linkid=2123754.
        [HttpPut("{id}")]
        public async Task<ActionResult<Unit>> Edit(int id, Edit.Command command)
        {
            command.Id = id;
            return await _mediator.Send(command);
        }

        // POST: api/TarotReaders
        // To protect from overposting attacks, enable the specific properties you want to bind to, for
        // more details, see https://go.microsoft.com/fwlink/?linkid=2123754.
        [HttpPost]
        public async Task<ActionResult<Unit>> Create(Create.Command command)
        {
            return await _mediator.Send(command);
        }

        // DELETE: api/TarotReaders/5
        [HttpDelete("{id}")]
        public async Task<ActionResult<Unit>> Delete(int id)
        {
            return await _mediator.Send(new Delete.Command { Id = id });
        }

        /*private bool TarotReaderExists(int id)
        {
            return _context.TarotReaders.Any(e => e.Id == id);
        }*/
    }
}
