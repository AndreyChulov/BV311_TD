namespace BV311_TD.PartialViewModels.Auth;

public class ModalPopupScriptViewModel
{
    public bool ShowModal { get; init; }

    public string ShowModalIfRequired()
    {
        return ShowModal ? """
                           // Показываем модальное окно при загрузке страницы
                           setTimeout(() => { modal.classList.add('active'); }, 300);  
                           """ : "";
    }
}