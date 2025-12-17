using BV311_TD.Services.DataModel;

namespace BV311_TD.Services;

public class AuthService(SessionProviderService sessionProviderService)
{
    private IReadOnlyDictionary<string, UserData> _userDictionary =  new Dictionary<string, UserData>
    {
        {"root", UserData.Create("Admin", "root")},
        {"admin", UserData.Create("Admin", "admin")},
        {"user", UserData.Create("User", "user")},
    };

    public void Login(string login, string password)
    {
        var isSuccess = IsUserValid(login, password);
        
        if (isSuccess)
        {
            var sessionDataModel = sessionProviderService.SessionDataModel ?? new SessionDataModel();
            
            sessionDataModel.IsAuthorized = true;
            sessionDataModel.AuthorizationLogin = login;
            sessionDataModel.IsNewSession = false;
            
            sessionProviderService.SessionDataModel = sessionDataModel;
        }
        else
        {
            var sessionDataModel = sessionProviderService.SessionDataModel ?? new SessionDataModel();
            
            sessionDataModel.IsAuthorized = false;
            sessionDataModel.AuthorizationLogin = string.Empty;
            sessionDataModel.IsNewSession = false;
            
            sessionProviderService.SessionDataModel = sessionDataModel;
        }
    }
    
    private bool IsUserValid(string login, string password)
    {
        if (!_userDictionary.TryGetValue(login, out var userData))
        {
            return false;
        }
        
        return userData.Password == password;
    }

    public UserData GetUser(string login)
    {
        return _userDictionary[login];
    }
}