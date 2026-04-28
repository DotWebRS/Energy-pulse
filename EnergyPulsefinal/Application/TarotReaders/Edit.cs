using Application.Errors;
using MediatR;
using Persistence;
using System;
using System.Collections.Generic;
using System.Net;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.TarotReaders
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

        public class Handler : IRequestHandler<Command>
        {
            private readonly DataContext _context;

            public Handler(DataContext context)
            {
                _context = context;
            }

            public async Task<Unit> Handle(Command request, CancellationToken cancellationToken)
            {
                var tarotReader = await _context.TarotReaders.FindAsync(request.Id);

                if (tarotReader == null)
                {
                    throw new RestException(HttpStatusCode.NotFound, new { astrologer = "Not found" });
                }

                tarotReader.Name = request.Name ?? tarotReader.Name;
                tarotReader.Position = request.Position ?? tarotReader.Position;
                tarotReader.ProfileDescription = request.ProfileDescription ?? tarotReader.ProfileDescription;

                var success = await _context.SaveChangesAsync() > 0;
                if (success) return Unit.Value;
                throw new Exception("Problem adding Tarot reader");
            }
        }
    }
}
