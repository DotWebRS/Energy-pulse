using Microsoft.AspNetCore.Identity;
using System;
using System.Collections.Generic;
using System.Text;

namespace Domain
{
    public class AppUser : IdentityUser
    {
        public string Name { get; set; }
        public string Position { get; set; }
        public string ProfileDescription { get; set; }
        public string Type { get; set; }
        public string Image { get; set; }
        public ICollection<EmployerService> EmployerServices { get; set; }
    }
}
