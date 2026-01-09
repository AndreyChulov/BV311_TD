using BV311_TD.Services.DataModel;
using BV311_TD.Services.Interfaces;

namespace BV311_TD.Services.ScopedServices;

public class CurrentUserService : ICurrentUserService
{
    private readonly ISessionDataService _sessionDataService;

    /*public UserData CurrentUser { get; set; } =  
        UserData.Create("Великий и ужасный гость", String.Empty);*/

    public CurrentUserService(ISessionDataService sessionDataService)
    {
        _sessionDataService = sessionDataService;
    }
}