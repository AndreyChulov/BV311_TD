namespace BV311_TD.Services.Interfaces;

public interface ISessionService
{
    public Guid SessionGuid { get; set; }
    public void DestroySession();
}