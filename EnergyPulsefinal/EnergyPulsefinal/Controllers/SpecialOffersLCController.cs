using Application.SpecialOffersLC;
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
    public class SpecialOffersLCController : ControllerBase
    {
        private readonly IMediator _mediator;

        public SpecialOffersLCController(IMediator mediator)
        {
            _mediator = mediator;
        }

        // GET: api/Library
        [HttpGet]
        public async Task<ActionResult<List<SpecialOfferLC>>> List()
        {
            return await _mediator.Send(new List.Query());
        }

        // GET: api/Library/5
        [HttpGet("{id}")]

        public async Task<ActionResult<SpecialOfferLC>> Details(Guid id)
        {
            var specialOfferLC= await _mediator.Send(new Details.Query { Id = id });

            if (specialOfferLC == null)
            {
                return NotFound();
            }

            return specialOfferLC;
        }
    }
}
