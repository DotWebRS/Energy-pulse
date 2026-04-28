using Application.Errors;
using FluentValidation;
using MediatR;
using Persistence;
using System;
using System.Net;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Astrologers
{
    public class Edit
    {
        public class Command : IRequest
        {
            public int Id { get; set; }
            public string Name { get; set; }
            public string Position { get; set; }
            public string ProfileDescription { get; set; }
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
                var astrologer = await _context.Astrologers.FindAsync(request.Id);

                if (astrologer == null)
                {
                    throw new RestException(HttpStatusCode.NotFound, new { astrologer = "Not found" });
                }

                astrologer.Name = request.Name ?? astrologer.Name;
                astrologer.Position = request.Position ?? astrologer.Position;
                astrologer.ProfileDescription = request.ProfileDescription ?? astrologer.ProfileDescription;

                var success = await _context.SaveChangesAsync() > 0;
                if (success) return Unit.Value;
                throw new Exception("Problem adding Astrologer");
            }
        }
    }
}
