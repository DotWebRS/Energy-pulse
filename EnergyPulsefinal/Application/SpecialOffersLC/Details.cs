using Application.Errors;
using Domain;
using MediatR;
using Persistence;
using System;
using System.Collections.Generic;
using System.Net;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.SpecialOffersLC
{
    public class Details
    {
        public class Query : IRequest<SpecialOfferLC>
        {
            public Guid Id { get; set; }
        }

        public class Handler : IRequestHandler<Query, SpecialOfferLC>
        {
            private readonly DataContext _context;

            public Handler(DataContext context)
            {
                _context = context;
            }

            public async Task<SpecialOfferLC> Handle(Query request, CancellationToken cancellationToken)
            {
                var specialOfferLC = await _context.SpecialOffersLC.FindAsync(request.Id);

                if (specialOfferLC == null)
                {
                    throw new RestException(HttpStatusCode.NotFound, new { specialOfferLC = "Not found" });
                }

                return specialOfferLC;
            }
        }
    }
}
