namespace BV311_TD.Database.Tables;

public class DbSession
{
    public Guid? Id { get; set; } = null;
    public LoggedInUserInfo? UserInfo { get; set; } = null;
    public List<MessagesInfo> MessagesInfo { get; set; } = new();
}