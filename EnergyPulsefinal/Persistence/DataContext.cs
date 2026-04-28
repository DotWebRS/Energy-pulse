using Domain;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using System;
//ef migrations remove
namespace Persistence
{
    public class DataContext: IdentityDbContext<AppUser>
    {
        public DataContext(DbContextOptions options) : base(options){ }

        public DbSet<Astrologer> Astrologers { get; set; }

        public DbSet<TarotReader> TarotReaders { get; set; }

        public DbSet<EmployerService> EmployerServices { get; set; }

        public DbSet<ForumTheme> ForumThemes { get; set; }
        public DbSet<ForumMessage> ForumMessages { get; set; }
        public DbSet<Book> Library { get; set; }
        public DbSet<Promotion> Promotions { get; set; }
        public DbSet<SpecialOfferLC> SpecialOffersLC { get; set; }

        protected override void OnModelCreating(ModelBuilder builder) {
            base.OnModelCreating(builder);

            builder.Entity<EmployerService>()
                .HasOne(u => u.AppUser)
                .WithMany(a => a.EmployerServices)
                .HasForeignKey(u => u.AppUserId);

            builder.Entity<ForumMessage>()
                .HasOne(u => u.ForumTheme)
                .WithMany(a => a.ForumMessages)
                .HasForeignKey(u => u.ForumThemeId);
        }
    }
}
