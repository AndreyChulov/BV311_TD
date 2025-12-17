using BV311_TD.PartialViewModels.Auth;
using BV311_TD.Services;

namespace BV311_TD.ViewModels;

public class LoginViewModel
{
    public ModalPopupScriptViewModel ModalPopupScriptViewModel { get; init; }
    
    public string Message { get; private set; }

    public LoginViewModel(DataProviderService dataProviderService, CurrentUserService currentUserService)
    {
        ModalPopupScriptViewModel = new()
        {
            ShowModal = !dataProviderService.IsFirstRequest
        };
        
        Message = string.IsNullOrEmpty(currentUserService.CurrentUser.Password) ? 
            "Авторизация провалена" : "Авторизация успешна";
    }
}