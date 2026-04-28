using Application.Errors;
using AutoMapper;
using Domain;
using MediatR;
using Microsoft.EntityFrameworkCore;
using Persistence;
using System;
using System.Collections.Generic;
using System.Net;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.EmployerServices
{
    public class Details
    {
        public class Query : IRequest<EmployerServiceDto>
        {
            public Guid Id { get; set; }
        }

        public class Handler : IRequestHandler<Query, EmployerServiceDto>
        {
            private readonly DataContext _context;
            private readonly IMapper _mapper;

            public Handler(DataContext context, IMapper mapper)
            {
                _context = context;
                _mapper = mapper;
            }

            public async Task<EmployerServiceDto> Handle(Query request, CancellationToken cancellationToken)
            {
                var employerService = await _context.EmployerServices.Include(x => x.AppUser).SingleOrDefaultAsync(x => x.Id == request.Id);

                if (employerService == null)
                {
                    throw new RestException(HttpStatusCode.NotFound, new { employerService = "Not found" });
                }
                var empoyerServiceDto = _mapper.Map<EmployerService, EmployerServiceDto>(employerService);
                return empoyerServiceDto;
            }
        }
    }
}
