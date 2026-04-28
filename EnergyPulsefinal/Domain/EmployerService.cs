using System;
using System.Collections.Generic;
using System.Text;

namespace Domain
{
    public class EmployerService
    {
        public Guid Id { get; set; }
        public string Title { get; set; }
        public string Description { get; set; }
        public string ShortDescription { get; set; }
        public string SubType { get; set; }
        public string Price { get; set; }
        public string AppUserId { get; set; }
        public AppUser AppUser { get; set; }
        public DateTime CreatedTime { get; set; }
    }
}
