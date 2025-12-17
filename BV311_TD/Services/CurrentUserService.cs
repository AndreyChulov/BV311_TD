using BV311_TD.Services.DataModel;

namespace BV311_TD.Services;

public class CurrentUserService
{
    public UserData CurrentUser { get; set; } =  
        UserData.Create("Великий и ужасный гость", String.Empty);
}