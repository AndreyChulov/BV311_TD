using BV311_TD.Services.DataModel;

namespace BV311_TD.Services;

public class DataProviderService(SessionProviderService  sessionProviderService)
{
    public bool IsFirstRequest
    {
        get => sessionProviderService.SessionDataModel?.IsNewSession ?? true;
        set {
            if (sessionProviderService.SessionDataModel == null)
            {
                sessionProviderService.SessionDataModel = new SessionDataModel()
                {
                    IsNewSession = value,
                    IsAuthorized = false,
                    AuthorizationLogin = string.Empty
                };
            }
            else
            {
                sessionProviderService.SessionDataModel.IsAuthorized = value;
            }
        }
    }
}