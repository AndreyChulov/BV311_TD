namespace BV311_TD.Services.Interfaces;

public interface ICurrentUserService
{
    bool IsLoggedIn { get; }
    string Login { get; }
    
    void SetLoggedInUserLogin(string login);
    void LogOutUser();
}