namespace BV311_TD.Services.DataModel;

public class SessionDataModel
{
    public bool IsNewSession { get; set; }
    public bool IsAuthorized { get; set; }
    public string? AuthorizationLogin { get; set; }
}
