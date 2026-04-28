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
    public class Edit
    {
        public class Command : IRequest
        {
            public Guid Id { get; set; }
            public string UserId { get; set; }
            public string Title { get; set; }
            public string Description { get; set; }
            public string ShortDescription { get; set; }
            public string SubType { get; set; }
            public string Price { get; set; }
        }

        /*public class CommandValidator : AbstractValidator<Command>
        {
            public CommandValidator()
            {
                RuleFor(x => x.Name).NotEmpty();
                RuleFor(x => x.Position).NotEmpty();
            }
        }*/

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
                        throw new RestException(HttpStatusCode.NotFound, new { employerService = "Not found" });
                    }

                    employerService.Title = request.Title ?? employerService.Title;
                    employerService.Description = request.Title ?? employerService.Title;
                    employerService.ShortDescription = request.ShortDescription ?? employerService.ShortDescription;
                    employerService.SubType = request.SubType ?? employerService.SubType;
                    employerService.Price = request.Price ?? employerService.Price;

                    var success = await _context.SaveChangesAsync() > 0;
                    if (success) return Unit.Value;
                    throw new Exception("Problem adding Astrologer");
                }
                throw new RestException(HttpStatusCode.NotFound, new { authorized = "Only service owner can make this changes" });
            }
        }
    }
}
