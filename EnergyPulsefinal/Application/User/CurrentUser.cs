using Application.EmployerServices;
using Application.Interfaces;
using AutoMapper;
using Domain;
using MediatR;
using Microsoft.AspNetCore.Identity;
using Persistence;
using System;
using System.Collections.Generic;
using System.Text;
using System.Threading;
using System.Threading.Tasks;

namespace Application.User
{
    public class CurrentUser
    {
        public class Query : IRequest<User> { }


        public class Handler : IRequestHandler<Query, User>
        {
            private readonly UserManager<AppUser> _userManager;
            private readonly IUserAccessor _userAccessor;
            private readonly IMapper _mapper;
            private readonly IJwtGenerator _jwtGenerator;

            public Handler(UserManager<AppUser> userManager, IJwtGenerator jwtGenerator, IUserAccessor userAccessor, IMapper mapper)
            {
                _userManager = userManager;
                _jwtGenerator = jwtGenerator;
                _userAccessor = userAccessor;
                _mapper = mapper;
            }


            public async Task<User> Handle(Query request, CancellationToken cancellationToken)
            {
                var user = await _userManager.FindByNameAsync(_userAccessor.GetCurrenUsername());
                return new User
                {
                    Id = user.Id,
                    Name = user.Name,
                    UserName = user.UserName,
                    Position = user.Position,
                    ProfileDescription = user.ProfileDescription,
                    Type = user.Type,
                    Image = user.Image,
                    Token = _jwtGenerator.CreateToken(user),
                    EmployerServices = user.EmployerServices 
                };
            }
        }
    }
}
