using BV311_TD.Database.Enums;
using BV311_TD.Exceptions;
using BV311_TD.Services.Interfaces;

namespace BV311_TD.Services.ScopedServices;

public class AuthService : IAuthService
{
    private readonly IDatabaseService _databaseService;
    private readonly ICurrentUserService _currentUserService;
    private readonly IMessagesService _messagesService;
    private readonly IPasswordProviderService _passwordProviderService;

    // ReSharper disable once ConvertToPrimaryConstructor
    public AuthService(
        IDatabaseService databaseService, 
        ICurrentUserService currentUserService,
        IMessagesService messagesService,
        IPasswordProviderService passwordProviderService)
    {
        _databaseService = databaseService;
        _currentUserService = currentUserService;
        _messagesService = messagesService;
        _passwordProviderService = passwordProviderService;
    }
    
    public void Login(string login, string password)
    {
        var isSuccess = IsUserValid(login, password);
        
        if (isSuccess)
        {
            _currentUserService.SetLoggedInUserLogin(login);
            _messagesService.AddMessage(MessageType.AuthSuccess, "Авторизован, однако...");
        }
        else
        {
            _currentUserService.LogOutUser();
            _messagesService.AddMessage(MessageType.AuthFailure, "Что то пошло не так, но вы точно справитесь");
        }
    }

    public void Logout()
    {
        var logoutLogin = _currentUserService.IsLoggedIn ? _currentUserService.Login  : "Guest";
        
        _currentUserService.LogOutUser();
        _messagesService.AddMessage(MessageType.Info, $"Пользователь [{logoutLogin}] вышел погулять");
    }
    
    private bool IsUserValid(string login, string password)
    {
        var user =
            _databaseService.Users.FirstOrDefault(u => u.Login == login);
        
        if (user == null) return false;
        
        var passwordData = user.Password;
        
        if (passwordData?.PasswordSalt == null) throw new DatabaseIsInInconsistentStateException();
        
        var computedPassword = _passwordProviderService.GetDbPasswordData(password, passwordData.PasswordSalt);
        
        return computedPassword.PasswordHash == passwordData.PasswordHash;
    }
}