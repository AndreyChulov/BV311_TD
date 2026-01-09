using System.Data;
using BV311_TD.Database.Tables;
using BV311_TD.Services.Interfaces;

namespace BV311_TD.Services.ScopedServices;

public class SessionDataService : ISessionDataService
{
    private readonly ISessionService _sessionService;
    private readonly IDatabaseService _databaseService;

    public LoggedInUserInfo? LoggedInUserInfo
    {
        get => _databaseService.Sessions.FirstOrDefault(x => x.Id == _sessionService.SessionGuid)?.UserInfo;
        set
        {
            if (_databaseService.Sessions.All(x => x.Id != _sessionService.SessionGuid))
            {
                _databaseService.Sessions.Add(new DbSession
                {
                    Id =  _sessionService.SessionGuid,
                    UserInfo = value,
                    MessagesInfo = new ()
                });
            }
            else
            {
                _databaseService.Sessions.First(x => x.Id == _sessionService.SessionGuid).UserInfo =  value;
            }
        }
    }

    public List<MessagesInfo> MessagesInfo
    {
        get => _databaseService.Sessions.FirstOrDefault(x => x.Id == _sessionService.SessionGuid)?.MessagesInfo 
               ?? new ();
        set
        {
            if (_databaseService.Sessions.All(x => x.Id != _sessionService.SessionGuid))
            {
                _databaseService.Sessions.Add(new DbSession
                {
                    Id =  _sessionService.SessionGuid,
                    UserInfo = null,
                    MessagesInfo = value
                });
            }
            else
            {
                _databaseService.Sessions.First(x => x.Id == _sessionService.SessionGuid).MessagesInfo =  value;
            }
        }
    }
    
    public bool IsLoggedIn => LoggedInUserInfo != null;
    
    // ReSharper disable once ConvertToPrimaryConstructor
    public SessionDataService(ISessionService sessionService, IDatabaseService databaseService)
    {
        _sessionService = sessionService;
        _databaseService = databaseService;
    }
}