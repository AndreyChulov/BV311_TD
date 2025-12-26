using BV311_TD.Database;
using BV311_TD.Database.Tables;

namespace BV311_TD.Services.HostedServices;

public class DatabasePopulationService(
    IDatabase database, IPasswordProviderService passwordProviderService) : IHostedService
{
    public async Task StartAsync(CancellationToken cancellationToken)
    {
        database.Users.Add(new User 
            { Login = "", Name = "Guest", Email = "Unknown" });
        database.Users.Add(new User 
            { 
                Login = "root", 
                Name = "Admin", 
                Email = "root@admin.ru", 
                Password = passwordProviderService.GetDbPasswordData("root")
            });
        database.Users.Add(new User { 
            Login = "admin", 
            Name = "Admin", 
            Email = "admin@admin.ru", 
            Password = passwordProviderService.GetDbPasswordData("admin") 
        });
        database.Users.Add(new User { 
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