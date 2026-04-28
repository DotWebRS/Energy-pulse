using Application.Errors;
using Domain;
using MediatR;
using Persistence;
using System.Net;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Astrologers
{
    public class Details
    {
        public class Query : IRequest<Astrologer> { 
            public int Id { get; set; }
        }

        public class Handler : IRequestHandler<Query, Astrologer>
        {
            private readonly DataContext _context;

            public Handler(DataContext context)
            {
                _context = context;
            }

            public async Task<Astrologer> Handle(Query request, CancellationToken cancellationToken)
            {
                var astrologer =  await _context.Astrologers.FindAsync(request.Id);

                if (astrologer == null)
                {
                    throw new RestException(HttpStatusCode.NotFound, new { astrologer = "Not found" });
                }

                return astrologer;
            }
        }
    }
}
