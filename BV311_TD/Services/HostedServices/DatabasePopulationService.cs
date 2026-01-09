using BV311_TD.Database;
using BV311_TD.Database.Tables;
using BV311_TD.Services.Interfaces;

namespace BV311_TD.Services.HostedServices;

public class DatabasePopulationService(
    IDatabaseService databaseService, IPasswordProviderService passwordProviderService) : IHostedService
{
    public async Task StartAsync(CancellationToken cancellationToken)
    {
        databaseService.Users.Add(new User 
            { Login = "", Name = "Guest", Email = "Unknown" });
        databaseService.Users.Add(new User 
            { 
                Login = "root", 
                Name = "Admin", 
                Email = "root@admin.ru", 
                Password = passwordProviderService.GetDbPasswordData("root")
            });
        databaseService.Users.Add(new User { 
            Login = "admin", 
            Name = "Admin", 
            Email = "admin@admin.ru", 
            Password = passwordProviderService.GetDbPasswordData("admin") 
        });
        databaseService.Users.Add(new User { 
            Login = "user", 
            Name = "User", 
            Email = "user@user.ru",
            Password = passwordProviderService.GetDbPasswordData("user") 
        });
        
        /*{"root", UserData.Create("Admin", "root")},
        {"admin", UserData.Create("Admin", "admin")},
        {"user", UserData.Create("User", "user")},*/
        
        await Task.CompletedTask;
    }

    public async Task StopAsync(CancellationToken cancellationToken)
    {
        await Task.CompletedTask;
    }
}