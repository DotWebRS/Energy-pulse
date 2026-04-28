using Microsoft.EntityFrameworkCore.Internal;
using System.Linq;
using System.Collections.Generic;
using Domain;
using Microsoft.AspNetCore.Identity;
using System.Threading.Tasks;
using System.Diagnostics.Contracts;
using System;

namespace Persistence
{
    public class Seed
    {
        public static async Task SeedData(DataContext context, UserManager<AppUser> userManager) {
            if (!userManager.Users.Any()) {
                var users = new List<AppUser> {
                    new AppUser{
                        UserName = "DjolePetrole",
                        Name = "Đorđe Petrović",
                        Position = "Astrologer Expert",
                        Type = "Astrologer",
                        Email = "Djole5@test.com",
                        ProfileDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a gravida dolor, quis commodo ante. Nunc blandit ligula eget arcu maximus scelerisque. Cras cursus dolor nec consectetur luctus. Sed mattis luctus lectus, a pharetra erat commodo sed. Proin id vestibulum eros. Aliquam sodales odio et augue sollicitudin euismod. Nunc iaculis, urna sed suscipit ornare, augue dui suscipit purus, vitae mollis neque ante non lorem. Morbi quis fringilla massa. Integer posuere pellentesque lacus, sed posuere nulla fringilla non. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse ullamcorper, massa sed bibendum ornare, lectus libero maximus felis, vel consequat mauris tortor quis nisi. Ut tincidunt mauris non nisl imperdiet imperdiet. Donec rutrum, ante at tempus vulputate, ante sapien facilisis nisl, eu hendrerit elit dolor eu lacus. Fusce vel porta massa. Sed malesuada nisl dui, non cursus libero sagittis a. Phasellus nec tortor a ex dictum faucibus."
                    },
                    new AppUser {
                        UserName = "Nidza",
                        Name = "Nikola Jovanović",
                        Position = "Astrologer Expert",
                        Type = "Astrologer",
                        Email = "nikola.jovanovic@test.com",
                        ProfileDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a gravida dolor, quis commodo ante. Nunc blandit ligula eget arcu maximus scelerisque. Cras cursus dolor nec consectetur luctus. Sed mattis luctus lectus, a pharetra erat commodo sed. Proin id vestibulum eros. Aliquam sodales odio et augue sollicitudin euismod. Nunc iaculis, urna sed suscipit ornare, augue dui suscipit purus, vitae mollis neque ante non lorem. Morbi quis fringilla massa. Integer posuere pellentesque lacus, sed posuere nulla fringilla non. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse ullamcorper, massa sed bibendum ornare, lectus libero maximus felis, vel consequat mauris tortor quis nisi. Ut tincidunt mauris non nisl imperdiet imperdiet. Donec rutrum, ante at tempus vulputate, ante sapien facilisis nisl, eu hendrerit elit dolor eu lacus. Fusce vel porta massa. Sed malesuada nisl dui, non cursus libero sagittis a. Phasellus nec tortor a ex dictum faucibus."
                    },
                    new AppUser {
                        UserName = "GRossi",
                        Name = "Giuzeppe Rossi",
                        Position = "Tarot Reader",
                        Type = "Tarot Reader",
                        Email = "GiRossi@test.com",
                        ProfileDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a gravida dolor, quis commodo ante. Nunc blandit ligula eget arcu maximus scelerisque. Cras cursus dolor nec consectetur luctus. Sed mattis luctus lectus, a pharetra erat commodo sed. Proin id vestibulum eros. Aliquam sodales odio et augue sollicitudin euismod. Nunc iaculis, urna sed suscipit ornare, augue dui suscipit purus, vitae mollis neque ante non lorem. Morbi quis fringilla massa. Integer posuere pellentesque lacus, sed posuere nulla fringilla non. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse ullamcorper, massa sed bibendum ornare, lectus libero maximus felis, vel consequat mauris tortor quis nisi. Ut tincidunt mauris non nisl imperdiet imperdiet. Donec rutrum, ante at tempus vulputate, ante sapien facilisis nisl, eu hendrerit elit dolor eu lacus. Fusce vel porta massa. Sed malesuada nisl dui, non cursus libero sagittis a. Phasellus nec tortor a ex dictum faucibus."
                    },
                    /*new AppUser {
                        UserName = "Johny",
                        Name = "John Woodstock",
                        Position = "Astrologer Expert",
                        Type = "Astrologer",
                        Email = "john.woodstock@test.com",
                        ProfileDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a gravida dolor, quis commodo ante. Nunc blandit ligula eget arcu maximus scelerisque. Cras cursus dolor nec consectetur luctus. Sed mattis luctus lectus, a pharetra erat commodo sed. Proin id vestibulum eros. Aliquam sodales odio et augue sollicitudin euismod. Nunc iaculis, urna sed suscipit ornare, augue dui suscipit purus, vitae mollis neque ante non lorem. Morbi quis fringilla massa. Integer posuere pellentesque lacus, sed posuere nulla fringilla non. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse ullamcorper, massa sed bibendum ornare, lectus libero maximus felis, vel consequat mauris tortor quis nisi. Ut tincidunt mauris non nisl imperdiet imperdiet. Donec rutrum, ante at tempus vulputate, ante sapien facilisis nisl, eu hendrerit elit dolor eu lacus. Fusce vel porta massa. Sed malesuada nisl dui, non cursus libero sagittis a. Phasellus nec tortor a ex dictum faucibus."
                    },
                    new AppUser {
                        UserName = "Bogo",
                        Name = "Bogdan Goran",
                        Position = "Tarot Reader",
                        Type = "Tarot Reader",
                        Email = "bogo@test.com",
                        ProfileDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a gravida dolor, quis commodo ante. Nunc blandit ligula eget arcu maximus scelerisque. Cras cursus dolor nec consectetur luctus. Sed mattis luctus lectus, a pharetra erat commodo sed. Proin id vestibulum eros. Aliquam sodales odio et augue sollicitudin euismod. Nunc iaculis, urna sed suscipit ornare, augue dui suscipit purus, vitae mollis neque ante non lorem. Morbi quis fringilla massa. Integer posuere pellentesque lacus, sed posuere nulla fringilla non. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse ullamcorper, massa sed bibendum ornare, lectus libero maximus felis, vel consequat mauris tortor quis nisi. Ut tincidunt mauris non nisl imperdiet imperdiet. Donec rutrum, ante at tempus vulputate, ante sapien facilisis nisl, eu hendrerit elit dolor eu lacus. Fusce vel porta massa. Sed malesuada nisl dui, non cursus libero sagittis a. Phasellus nec tortor a ex dictum faucibus."
                    }*/
                };
                foreach (var user in users) {
                    await userManager.CreateAsync(user, "Pa$$w0rd");
                }
            }
            if (!context.Library.Any()) {
                var books = new List<Book> {
                    new Book {
                        Title = "Reiki Get Started",
                        Author = "Nicolas Flamel",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\knjiga.png",
                        Description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis. Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "99.99",
                        Category = "Reiki",
                        UploadDate = DateTime.Now
                    },
                    new Book
                    {
                        Title = "Reiki Advanced Training",
                        Author = "Nicolas Flamel",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\knjiga.png",
                        Description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis. Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "99.99",
                        Category = "Reiki",
                        UploadDate = DateTime.Now
                    },
                    new Book
                    {
                        Title = "Star guide",
                        Author = "Ricky Rubbio",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\knjiga.png",
                        Description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis. Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "49.99",
                        Category = "Astrology",
                        UploadDate = DateTime.Now
                    },
                    new Book
                    {
                        Title = "Per aspera ad astra",
                        Author = "Ricky Rubbio",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\knjiga.png",
                        Description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis. Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "89.99",
                        Category = "Astrology",
                        UploadDate = DateTime.Now
                    },
                    new Book
                    {
                        Title = "NLP Beginer Hacks",
                        Author = "Richard Barthon",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\knjiga.png",
                        Description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis. Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "69.99",
                        Category = "LifeCouch",
                        UploadDate = DateTime.Now
                    },
                    new Book
                    {
                        Title = "Advanced Life Hacks",
                        Author = "Richard Barthon",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\knjiga.png",
                        Description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis. Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "129.99",
                        Category = "LifeCouch",
                        UploadDate = DateTime.Now
                    },
                    new Book
                    {
                        Title = "Tarot reading basics",
                        Author = "John Johnas",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\knjiga.png",
                        Description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis. Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "69.99",
                        Category = "Tarot",
                        UploadDate = DateTime.Now
                    },
                    new Book
                    {
                        Title = "Tea leafs destiny",
                        Author = "John Johnas",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\knjiga.png",
                        Description = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis. Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "129.99",
                        Category = "Tarot",
                        UploadDate = DateTime.Now
                    }
                };
                context.AddRange(books);
            }
            if (!context.Promotions.Any()) {
                var promotions = new List<Promotion> {
                    new Promotion{
                        Title = "2+1 Cristal",
                        ShortDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis.",
                        Description = "Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "49.99",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\sat.png"
                    },
                    new Promotion{
                        Title = "2 NLP Interview trainings",
                        ShortDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis.",
                        Description = "Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "39.99",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\sat.png"
                    },
                    new Promotion{
                        Title = "2 Books",
                        ShortDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis.",
                        Description = "Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "69.99",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\sat.png"
                    },
                };
                context.Promotions.AddRange(promotions);
                context.SaveChanges();
            }
            if (!context.SpecialOffersLC.Any())
            {
                var specialOffer = new List<SpecialOfferLC> {
                    new SpecialOfferLC{
                        Title = "2+1 Gratis LC advice",
                        ShortDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis.",
                        Description = "Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "49.99",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\sat.png"
                    },
                    new SpecialOfferLC{
                        Title = "2 NLP Interview trainings",
                        ShortDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis.",
                        Description = "Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "39.99",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\sat.png"
                    },
                    new SpecialOfferLC{
                        Title = "2 Books",
                        ShortDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur aliquet convallis mollis. Nullam condimentum vulputate diam. Aenean porttitor vel tellus sed lobortis.",
                        Description = "Curabitur consectetur velit eget porta cursus. Nunc congue sodales massa vitae fringilla. Phasellus id nibh id neque gravida rutrum. Vivamus id sem cursus, finibus arcu vehicula, ultrices lacus. Sed euismod sodales felis, quis molestie lectus auctor ac. Quisque egestas, sapien ullamcorper hendrerit blandit, nunc tellus iaculis nisi, id tempor enim risus ac massa. Duis placerat metus sed purus finibus, id mollis mi imperdiet. Phasellus feugiat nisi nec accumsan viverra",
                        Price = "69.99",
                        Image = "E:\\Udruzenje\\Projekti\\energypulsefinal\\EnergyPulsefinal\\EnergyPulsefinal\\ClientApp\\public\\img\\sat.png"
                    },
                };
                context.SpecialOffersLC.AddRange(specialOffer);
                context.SaveChanges();
            }
            if (!context.Astrologers.Any()) {
                var astrologers = new List<Astrologer> {
                    new Astrologer {
                        Name = "Đorđe Petrović",
                        Position = "Astrologer Export",
                        ProfileDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a gravida dolor, quis commodo ante. Nunc blandit ligula eget arcu maximus scelerisque. Cras cursus dolor nec consectetur luctus. Sed mattis luctus lectus, a pharetra erat commodo sed. Proin id vestibulum eros. Aliquam sodales odio et augue sollicitudin euismod. Nunc iaculis, urna sed suscipit ornare, augue dui suscipit purus, vitae mollis neque ante non lorem. Morbi quis fringilla massa. Integer posuere pellentesque lacus, sed posuere nulla fringilla non. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse ullamcorper, massa sed bibendum ornare, lectus libero maximus felis, vel consequat mauris tortor quis nisi. Ut tincidunt mauris non nisl imperdiet imperdiet. Donec rutrum, ante at tempus vulputate, ante sapien facilisis nisl, eu hendrerit elit dolor eu lacus. Fusce vel porta massa. Sed malesuada nisl dui, non cursus libero sagittis a. Phasellus nec tortor a ex dictum faucibus."
                    },
                    new Astrologer {
                        Name = "Nikola Jovanović",
                        Position = "Astrologer Export",
                        ProfileDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a gravida dolor, quis commodo ante. Nunc blandit ligula eget arcu maximus scelerisque. Cras cursus dolor nec consectetur luctus. Sed mattis luctus lectus, a pharetra erat commodo sed. Proin id vestibulum eros. Aliquam sodales odio et augue sollicitudin euismod. Nunc iaculis, urna sed suscipit ornare, augue dui suscipit purus, vitae mollis neque ante non lorem. Morbi quis fringilla massa. Integer posuere pellentesque lacus, sed posuere nulla fringilla non. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse ullamcorper, massa sed bibendum ornare, lectus libero maximus felis, vel consequat mauris tortor quis nisi. Ut tincidunt mauris non nisl imperdiet imperdiet. Donec rutrum, ante at tempus vulputate, ante sapien facilisis nisl, eu hendrerit elit dolor eu lacus. Fusce vel porta massa. Sed malesuada nisl dui, non cursus libero sagittis a. Phasellus nec tortor a ex dictum faucibus."
                    },
                    new Astrologer {
                        Name = "Giuzeppe Rossi",
                        Position = "Astrologer Export",
                        ProfileDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a gravida dolor, quis commodo ante. Nunc blandit ligula eget arcu maximus scelerisque. Cras cursus dolor nec consectetur luctus. Sed mattis luctus lectus, a pharetra erat commodo sed. Proin id vestibulum eros. Aliquam sodales odio et augue sollicitudin euismod. Nunc iaculis, urna sed suscipit ornare, augue dui suscipit purus, vitae mollis neque ante non lorem. Morbi quis fringilla massa. Integer posuere pellentesque lacus, sed posuere nulla fringilla non. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse ullamcorper, massa sed bibendum ornare, lectus libero maximus felis, vel consequat mauris tortor quis nisi. Ut tincidunt mauris non nisl imperdiet imperdiet. Donec rutrum, ante at tempus vulputate, ante sapien facilisis nisl, eu hendrerit elit dolor eu lacus. Fusce vel porta massa. Sed malesuada nisl dui, non cursus libero sagittis a. Phasellus nec tortor a ex dictum faucibus."
                    },
                    new Astrologer {
                        Name = "John Woodstock",
                        Position = "Astrologer Export",
                        ProfileDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a gravida dolor, quis commodo ante. Nunc blandit ligula eget arcu maximus scelerisque. Cras cursus dolor nec consectetur luctus. Sed mattis luctus lectus, a pharetra erat commodo sed. Proin id vestibulum eros. Aliquam sodales odio et augue sollicitudin euismod. Nunc iaculis, urna sed suscipit ornare, augue dui suscipit purus, vitae mollis neque ante non lorem. Morbi quis fringilla massa. Integer posuere pellentesque lacus, sed posuere nulla fringilla non. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse ullamcorper, massa sed bibendum ornare, lectus libero maximus felis, vel consequat mauris tortor quis nisi. Ut tincidunt mauris non nisl imperdiet imperdiet. Donec rutrum, ante at tempus vulputate, ante sapien facilisis nisl, eu hendrerit elit dolor eu lacus. Fusce vel porta massa. Sed malesuada nisl dui, non cursus libero sagittis a. Phasellus nec tortor a ex dictum faucibus."
                    },
                    new Astrologer {
                        Name = "Bogdan Goran",
                        Position = "Astrologer Export",
                        ProfileDescription = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Morbi a gravida dolor, quis commodo ante. Nunc blandit ligula eget arcu maximus scelerisque. Cras cursus dolor nec consectetur luctus. Sed mattis luctus lectus, a pharetra erat commodo sed. Proin id vestibulum eros. Aliquam sodales odio et augue sollicitudin euismod. Nunc iaculis, urna sed suscipit ornare, augue dui suscipit purus, vitae mollis neque ante non lorem. Morbi quis fringilla massa. Integer posuere pellentesque lacus, sed posuere nulla fringilla non. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere cubilia curae; Suspendisse ullamcorper, massa sed bibendum ornare, lectus libero maximus felis, vel consequat mauris tortor quis nisi. Ut tincidunt mauris non nisl imperdiet imperdiet. Donec rutrum, ante at tempus vulputate, ante sapien facilisis nisl, eu hendrerit elit dolor eu lacus. Fusce vel porta massa. Sed malesuada nisl dui, non cursus libero sagittis a. Phasellus nec tortor a ex dictum faucibus."
                    }
                };
                context.Astrologers.AddRange(astrologers);
                context.SaveChanges();

            }
        }
    }
}
