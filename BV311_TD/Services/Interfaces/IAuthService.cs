namespace BV311_TD.Services.Interfaces;

public interface IAuthService
{
    void Login(string login, string password);
    void Logout();
}