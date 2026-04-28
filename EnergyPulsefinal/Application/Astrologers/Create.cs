using Domain;
using FluentValidation;
using MediatR;
using Persistence;
using System;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Astrologers
{
    public class Create
    {
        public class Command : IRequest {
            public int Id { get; set; }
            public string Name { get; set; }
            public string Position { get; set; }
            public string ProfileDescription { get; set; }
        }

        public class CommandValidator : AbstractValidator<Command>
        {
            public CommandValidator()
            {
                RuleFor(x => x.Name).NotEmpty();
                RuleFor(x => x.Position).NotEmpty();
            }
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
                var astrologer = new Astrologer
                {
                    Id = request.Id,
                    Name = request.Name,
                    Position = request.Position,
                    ProfileDescription = request.ProfileDescription ?? "No profile description to show"
                };
                _context.Astrologers.Add(astrologer);
                var success = await _context.SaveChangesAsync() > 0;
                if (success) return Unit.Value;
                throw new Exception("Problem adding Astrologer");
            }
        }
    }
}
