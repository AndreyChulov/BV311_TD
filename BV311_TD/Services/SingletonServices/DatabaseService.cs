using BV311_TD.Database.Tables;
using BV311_TD.Services.Interfaces;

namespace BV311_TD.Services.SingletonServices;

public class DatabaseService : IDatabaseService
{
    public List<User> Users { get; set; } = [];
    public List<DbSession> Sessions { get; set; } = [];
}