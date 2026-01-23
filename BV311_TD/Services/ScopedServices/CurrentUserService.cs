using BV311_TD.Database.Tables;
using BV311_TD.Exceptions;
using BV311_TD.Services.Interfaces;

namespace BV311_TD.Services.ScopedServices;

public class CurrentUserService : ICurrentUserService
{
    private readonly ISessionDataService _sessionDataService;
    private LoggedInUserInfo? _loggedInUserInfo;

    public bool IsLoggedIn => _loggedInUserInfo != null;
    public string Login => _loggedInUserInfo?.Login ?? throw new NotAuthorizedException();

    public void SetLoggedInUserLogin(string login)
    {
        _loggedInUserInfo = new LoggedInUserInfo { Login = login };
        _sessionDataService.LoggedInUserInfo = _loggedInUserInfo;
    }

    public void LogOutUser()
    {
        _loggedInUserInfo = null;
        _sessionDataService.LoggedInUserInfo = null;
    }

    public CurrentUserService(ISessionDataService sessionDataService)
    {
        _sessionDataService = sessionDataService;
        _loggedInUserInfo = _sessionDataService.LoggedInUserInfo;
    }
}