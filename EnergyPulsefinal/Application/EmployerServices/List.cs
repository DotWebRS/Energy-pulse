using AutoMapper;
using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.EmployerServices
{
    public class List
    {
        public class Query : IRequest<List<EmployerServiceDto>> { 
            public string UserId { get; set; }
        }


        public class Handler : IRequestHandler<Query, List<EmployerServiceDto>>
        {
            private readonly DataContext _context;
            private readonly IMapper _mapper;

            public Handler(DataContext context, IMapper mapper)
            {
                _context = context;
                _mapper = mapper;
            }

            public async Task<List<EmployerServiceDto>> Handle(Query request, CancellationToken cancellationToken)
            {
                var employerServices = await _context.EmployerServices.Where(x => x.AppUserId == request.UserId).ToListAsync();
                return _mapper.Map<List<EmployerService>, List<EmployerServiceDto>>(employerServices);
            }
        }
    }
}
