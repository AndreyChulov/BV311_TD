using BV311_TD.Services.Interfaces;

namespace BV311_TD.Services.ScopedServices;

public class SessionService : ISessionService
{
    private const string SessionKey = "SessionProviderServiceData";
    
    private readonly IHttpContextAccessor _httpContextAccessor;

    public Guid SessionGuid
    {
        get
        {
            var sessionGuidString = _httpContextAccessor.HttpContext?.Session.GetString(SessionKey);
            var sessionGuid = sessionGuidString == null ? Guid.NewGuid() : Guid.Parse(sessionGuidString);
            
            if (sessionGuidString == null)
            {
                SessionGuid = sessionGuid;//вызываем сеттер, что обновляет GUID в сессии
            }
            
            return sessionGuid;
        }
        set => _httpContextAccessor.HttpContext?.Session.SetString(SessionKey, value.ToString());
    }

    public void DestroySession()
    {
        _httpContextAccessor.HttpContext?.Session.Remove(SessionKey);
    }
    
    // ReSharper disable once ConvertToPrimaryConstructor
    public SessionService(IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }
    
    
}