using BV311_TD.Database.Tables;

namespace BV311_TD.Services.Interfaces;

public interface ISessionDataService
{
    public LoggedInUserInfo? LoggedInUserInfo { get; set; }
    public List<MessagesInfo> MessagesInfo { get; set; }
    public bool IsLoggedIn { get; }
}