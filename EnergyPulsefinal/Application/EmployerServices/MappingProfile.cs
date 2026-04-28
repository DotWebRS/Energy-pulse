using Application.User;
using AutoMapper;
using Domain;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.EmployerServices
{
    public class MappingProfile : Profile
    {
        public MappingProfile()
        {
            CreateMap<EmployerService, EmployerServiceDto>()
                .ForMember(d => d.Title, o => o.MapFrom(s => s.Title))
                .ForMember(d => d.UserDto, o => o.MapFrom(s => s.AppUser));

            CreateMap<AppUser, UserDto>()
                .ForMember(d => d.UserName, o => o.MapFrom(s => s.UserName))
                .ForMember(d => d.EmployerServices, o => o.MapFrom(s => s.EmployerServices));
        }
    }
}
