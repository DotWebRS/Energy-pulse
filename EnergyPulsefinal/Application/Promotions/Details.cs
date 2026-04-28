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

namespace Application.Promotions
{
    public class Details
    {
        public class Query : IRequest<Promotion>
        {
            public Guid Id { get; set; }
        }

        public class Handler : IRequestHandler<Query, Promotion>
        {
            private readonly DataContext _context;

            public Handler(DataContext context)
            {
                _context = context;
            }

            public async Task<Promotion> Handle(Query request, CancellationToken cancellationToken)
            {
                var promotion = await _context.Promotions.FindAsync(request.Id);

                if (promotion == null)
                {
                    throw new RestException(HttpStatusCode.NotFound, new { promotion = "Not found" });
                }

                return promotion;
            }
        }
    }
}
