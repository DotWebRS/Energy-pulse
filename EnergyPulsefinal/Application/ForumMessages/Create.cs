using Domain;
using FluentValidation;
using MediatR;
using Persistence;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.ForumMessages
{
    public class Create
    {
        public class Command : IRequest
        {
            public string Text { get; set; }
            public string AuthorName { get; set; }
            public DateTime CreateDate { get; set; }
            public Guid ForumThemeId { get; set; }
        }

        public class CommandValidator : AbstractValidator<Command>
        {
            public CommandValidator()
            {
                RuleFor(x => x.Text).NotEmpty();
                RuleFor(x => x.AuthorName).NotEmpty();
                RuleFor(x => x.ForumThemeId).NotEmpty();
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
                var forumMessage = new ForumMessage
                {
                    Text = request.Text,
                    AuthorName = request.AuthorName,
                    CreateDate = DateTime.Now,
                    ForumThemeId = request.ForumThemeId
                };
                var forumTheme = _context.ForumThemes.FirstOrDefault( x => x.Id == request.ForumThemeId);
                forumTheme.NumberOfMessages++;
                forumMessage.ForumTheme = forumTheme;
                _context.ForumMessages.Add(forumMessage);
                var success = await _context.SaveChangesAsync() > 0;
                if (success) return Unit.Value;
                throw new Exception("Problem adding Forum message");
            }
        }
    }
}
