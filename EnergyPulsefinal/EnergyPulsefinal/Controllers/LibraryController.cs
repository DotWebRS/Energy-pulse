using Application.Library;
using Domain;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace EnergyPulsefinal.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LibraryController : ControllerBase
    {
        private readonly IMediator _mediator;

        public LibraryController(IMediator mediator)
        {
            _mediator = mediator;
        }

        // GET: api/Library
        [HttpGet]
        public async Task<ActionResult<List<Book>>> List()
        {
            return await _mediator.Send(new List.Query());
        }

        // GET: api/Library/5
        [HttpGet("{id}")]

        public async Task<ActionResult<Book>> Details(Guid id)
        {
            var book = await _mediator.Send(new Details.Query { Id = id });

            if (book == null)
            {
                return NotFound();
            }

            return book; 
        }
    }
}
