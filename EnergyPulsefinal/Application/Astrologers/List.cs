using MediatR;
using System.Collections.Generic;
using System.Threading;
using System.Threading.Tasks;
using Domain;
using Persistence;
using Microsoft.EntityFrameworkCore;

namespace Application.Astrologers
{
    public class List
    { 
        public class Query : IRequest<List<Astrologer>> { }


        public class Handler : IRequestHandler<Query, List<Astrologer>>
        {
            private readonly DataContext _context;

            public Handler(DataContext context)
            {
                _context = context;
            }

            public async Task<List<Astrologer>> Handle(Query request, CancellationToken cancellationToken)
            {
                return await _context.Astrologers.ToListAsync();
            }
        }
    }
}
