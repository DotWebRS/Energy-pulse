using Application.Errors;
using MediatR;
using Persistence;
using System;
using System.Collections.Generic;
using System.Net;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.EmployerServices
{
    public class Delete
    {
        public class Command : IRequest
        {
            public Guid Id { get; set; }
            public string UserId { get; set; }

        }

        public class Handler : IRequestHandler<Command>
        {
            private readonly DataContext _context;

            public Handler(DataContext context)
            {
                _context = context;
            }

            public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
            {
                var employerService = await _context.EmployerServices.FindAsync(request.Id);
                if (request.UserId == employerService.AppUserId)
                {

                    if (employerService == null)
                    {
                        throw new RestException(HttpStatusCode.NotFound, new { emploterService = "Not found" });
                    }

                    _context.Remove(employerService);

                    var success = await _context.SaveChangesAsync() > 0;
                    if (success) return Unit.Value;
                    throw new Exception("Problem adding Astrologer");
                }
                throw new RestException(HttpStatusCode.Unauthorized, new { authorization = "Unauthorized to perform delete command" });
            }
        }
    }
}
