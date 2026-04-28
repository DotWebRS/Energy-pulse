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

namespace Application.TarotReaders
{
    public class Details
    {
        public class Query : IRequest<TarotReader>
        {
            public int Id { get; set; }
        }

        public class Handler : IRequestHandler<Query, TarotReader>
        {
            private readonly DataContext _context;

            public Handler(DataContext context)
            {
                _context = context;
            }

            public async Task<TarotReader> Handle(Query request, CancellationToken cancellationToken)
            {
                var tarotReader = await _context.TarotReaders.FindAsync(request.Id);

                if (tarotReader == null)
                {
                    throw new RestException(HttpStatusCode.NotFound, new { astrologer = "Not found" });
                }

                return tarotReader;
            }
        }
    }
}
