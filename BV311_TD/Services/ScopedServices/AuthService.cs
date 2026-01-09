using BV311_TD.Database.Enums;
using BV311_TD.Database.Tables;
using BV311_TD.Services.DataModel;
using BV311_TD.Services.Interfaces;

namespace BV311_TD.Services.ScopedServices;

public class AuthService
{
    private readonly IDatabaseService _databaseService;
    private readonly ISessionDataService _sessionDataService;
    private readonly IPasswordProviderService _passwordProviderService;

    // ReSharper disable once ConvertToPrimaryConstructor
    public AuthService(
        IDatabaseService databaseService, 
        ISessionDataService sessionDataService,
        IPasswordProviderService passwordProviderService)
    {
        _databaseService = databaseService;
        _sessionDataService = sessionDataService;
        _passwordProviderService = passwordProviderService;
    }
    
    public void Login(string login, string password)
    {
        var isSuccess = IsUserValid(login, password);
        
        if (isSuccess)
        {
            _sessionDataService.LoggedInUserInfo = new LoggedInUserInfo()
            {
                Login = login,
            };
            _sessionDataService.MessagesInfo.Add(new MessagesInfo()
            {
                MessageType = MessageType.AuthSuccess,
                Message = "Авторизован, однако...",
            });
        }
        else
        {
            _sessionDataService.LoggedInUserInfo = null;
            _sessionDataService.MessagesInfo.Add(new MessagesInfo()
            {
                MessageType = MessageType.AuthFailure,
                Message = "Чтото пошло не так, но вы справитесь"
            });
        }
    }
    
    private bool IsUserValid(string login, string password)
    {
        return _databaseService.Users.Any(
            x => x.Login == login && 
                 x.Password.PasswordHash == _passwordProviderService.GetDbPasswordHash(password, x.Password.PasswordSalt));
    }

    public UserData GetUser(string login)
    {
        return _userDictionary[login];
    }
}