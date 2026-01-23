using BV311_TD.PartialViewModels.Auth;
using BV311_TD.Services;
using BV311_TD.Services.Interfaces;
using BV311_TD.Services.ScopedServices;
using BV311_TD.Services.SingletonServices;

namespace BV311_TD.ViewModels;

public class LoginViewModel
{
    public ModalPopupScriptViewModel ModalPopupScriptViewModel { get; init; }
    
    public string Message { get; private set; }

    public LoginViewModel(IMessagesService messagesService)
    {
        if (messagesService.GetAllMessages().Any())
        {
            ModalPopupScriptViewModel = new()
            {
                ShowModal = true
            };
            
            var message = messagesService.GetAllMessages().First();
            
            messagesService.RemoveMessage(message);
            
            Message = message.Message ?? string.Empty;
        }
        else
        {
            ModalPopupScriptViewModel = new()
            {
                ShowModal = false
            };
            
            Message = string.Empty;
        }
    }
}