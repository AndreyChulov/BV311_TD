using BV311_TD.Database.Tables;

namespace BV311_TD.Services;

public interface IPasswordProviderService
{
    public Password GetDbPasswordData(string password);
}