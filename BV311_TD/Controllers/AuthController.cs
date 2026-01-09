using BV311_TD.Services;
using BV311_TD.Services.ScopedServices;
using BV311_TD.Services.SingletonServices;
using BV311_TD.ViewModels;
using Microsoft.AspNetCore.Mvc;

namespace BV311_TD.Controllers;

public class AuthController (
        AuthService authService, 
        CurrentUserService currentUserService,
        DataProviderService dataProviderService,
        SessionProviderServiceOld sessionProviderServiceOld
    ) : Controller
{
    public IActionResult Index()
    {
        return RedirectToAction("Login");
    }
    
    /// <summary>
    /// Отображает форму входа
    /// </summary>
    public IActionResult Login()
    {
        var viewModel = new LoginViewModel(dataProviderService, currentUserService);
        
        dataProviderService.IsFirstRequest = false;
        
        return View(viewModel);
    }

    /// <summary>
    /// Обрабатывает данные формы входа
    /// </summary>
    [HttpPost]
    public IActionResult Login(string login, string password)
    {
        authService.Login(login, password);
        
        var isSuccess = sessionProviderServiceOld.SessionDataModel?.IsAuthorized ?? false;
        // Здесь будет логика проверки учетных данных

        if (isSuccess)
        {
            currentUserService.CurrentUser = authService.GetUser(login);
            
            return RedirectToAction("Index", "Home");
        }
        else
        {
            return RedirectToAction("Login", "Auth");
        }
        
    }
    
    /// <summary>
    /// Отображает форму регистрации
    /// </summary>
    public IActionResult Register()
    {
        return View();
    }

    /// <summary>
    /// Обрабатывает данные формы регистрации
    /// </summary>
    [HttpPost]
    public IActionResult Register(string login, string password, string confirmPassword, string email)
    {
        // Здесь будет логика валидации данных и сохранения пользователя
        return RedirectToAction("Index", "Home");
    }
    
    /// <summary>
    /// Отображает форму восстановления пароля
    /// </summary>
    public IActionResult ForgotPassword()
    {
        return View();
    }

    /// <summary>
    /// Обрабатывает запрос на восстановление пароля
    /// </summary>
    [HttpPost]
    public IActionResult ForgotPassword(string email)
    {
        // Здесь будет логика отправки инструкций по email
        return RedirectToAction("Index", "Home");
    }
}