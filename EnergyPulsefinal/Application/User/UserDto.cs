using Application.EmployerServices;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Text;

namespace Application.User
{
    public class UserDto
    {
        public string Id { get; set; }
        public string Name { get; set; }
        public string UserName { get; set; }
        public string Position { get; set; }
        public string ProfileDescription { get; set; }
        public string Type { get; set; }
        public string Token { get; set; }
        public string Image { get; set; }

        [JsonProperty("EmployerServices")]
        public ICollection<EmployerServiceDto> EmployerServices { get; set; }
    }
}
