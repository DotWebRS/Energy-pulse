using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;
using System;
using System.Collections.Generic;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.SpecialOffersLC
{
    public class List
    {
        public class Query : IRequest<List<SpecialOfferLC>> { }


        public class Handler : IRequestHandler<Query, List<SpecialOfferLC>>
        {
            private readonly DataContext _context;

            public Handler(DataContext context)
            {
                _context = context;
            }

            public async Task<List<SpecialOfferLC>> Handle(Query request, CancellationToken cancellationToken)
            {
                return await _context.SpecialOffersLC.ToListAsync();
            }
        }
    }
}
