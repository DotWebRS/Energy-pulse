using FluentValidation;
using MailKit.Net.Smtp;
using MediatR;
using MimeKit;
using Org.BouncyCastle.Ocsp;
using System;
using System.Collections.Generic;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.Mail
{
    public class Send
    {
        public class Command : IRequest
        {
            public string Name { get; set; }
            public string Subject { get; set; }
            public string SenderMail { get; set; }
            public string Question { get; set; }
        }

        public class CommandValidator : AbstractValidator<Command>
        {
            public CommandValidator()
            {
                RuleFor(x => x.Name).NotEmpty();
                RuleFor(x => x.Subject).NotEmpty();
                RuleFor(x => x.Question).NotEmpty();
                RuleFor(x => x.SenderMail).NotEmpty();
            }
        }

        public class Handler : RequestHandler<Command>
        {

            public Handler()
            {
                
            }

            protected override void Handle(Command request)
            {
                var message = new MimeMessage();
                message.From.Add(new MailboxAddress(request.Name, request.SenderMail));
                message.To.Add(new MailboxAddress("Support", "info@energy-pulse.net"));
                message.Subject = request.Subject;
                message.Body = new TextPart("plain")
                {
                    Text = request.Question
                };
                using (var client = new SmtpClient())
                {
                    client.Connect("smtp.gmail.com", 587, false);
                    client.Send(message);
                    client.Disconnect(true);
                }
            }
        }
    }
}
