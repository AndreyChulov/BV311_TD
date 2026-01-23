using BV311_TD.Database.Tables;

namespace BV311_TD.Services.Interfaces;

public interface IPasswordProviderService
{
    Password GetDbPasswordData(string password);
    Password GetDbPasswordData(string password, string salt);
}