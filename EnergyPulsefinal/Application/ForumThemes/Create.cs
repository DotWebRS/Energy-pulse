using Domain;
using FluentValidation;
using MediatR;
using Persistence;
using System;
using System.Collections.Generic;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.ForumThemes
{
    public class Create
    {
        public class Command : IRequest
        {
            public Guid Id { get; set; }
            public string Title { get; set; }
            public string OwnerName { get; set; }
            public DateTime CreateDate { get; set; }
            public int NumberOfMessages { get; set; }
            public string Category { get; set; }
        }

        public class CommandValidator : AbstractValidator<Command>
        {
            public CommandValidator()
            {
                RuleFor(x => x.Title).NotEmpty();
                RuleFor(x => x.OwnerName).NotEmpty();
                RuleFor(x => x.Category).NotEmpty();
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
                var forumTheme = new ForumTheme
                {
                    Title = request.Title,
                    OwnerName = request.OwnerName,
                    CreateDate = DateTime.Now,
                    NumberOfMessages = 0,
                    Category = request.Category
                };
                _context.ForumThemes.Add(forumTheme);
                var success = await _context.SaveChangesAsync() > 0;
                if (success) return Unit.Value;
                throw new Exception("Problem adding Forum theme");
            }
        }
    }
}
