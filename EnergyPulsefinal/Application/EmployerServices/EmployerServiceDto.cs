using Application.User;
using Domain;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.EmployerServices
{
    public class EmployerServiceDto
    {
        public Guid Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string ShortDescription { get; set; }
        public string SubType { get; set; }
        public string Price { get; set; }
        public string AppUserId { get; set; }
        public UserDto UserDto { get; set; }
        public DateTime CreatedTime { get; set; }
    }
}
