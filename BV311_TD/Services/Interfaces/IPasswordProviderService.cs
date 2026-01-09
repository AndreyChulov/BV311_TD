using BV311_TD.Database.Tables;

namespace BV311_TD.Services.Interfaces;

public interface IPasswordProviderService
{
    public Password GetDbPasswordData(string password);
    public string GetDbPasswordHash(string password, string salt);
}