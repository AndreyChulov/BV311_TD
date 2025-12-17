using System.Text.Json.Nodes;
using BV311_TD.Services.DataModel;
using Newtonsoft.Json;

namespace BV311_TD.Services;

public class SessionProviderService
{
    private const string SessionKey = "SessionProviderServiceData";
    
    private readonly IHttpContextAccessor _httpContextAccessor;

    public SessionDataModel? SessionDataModel
    {
        get => SessionData != null ? JsonConvert.DeserializeObject<SessionDataModel>(SessionData) : null;
        set => SessionData = value != null ? JsonConvert.SerializeObject(value) : null;
    }

    private string? SessionData
    {
        get => _httpContextAccessor.HttpContext?.Session.GetString(SessionKey);
        set
        {
            if (value == null)
            {
                _httpContextAccessor.HttpContext?.Session.Remove(SessionKey);
            }
            else
            {
                _httpContextAccessor.HttpContext?.Session.SetString(SessionKey, value);
            }
        }
    }

    public SessionProviderService(IHttpContextAccessor httpContextAccessor)
    {
        _httpContextAccessor = httpContextAccessor;
    }
}