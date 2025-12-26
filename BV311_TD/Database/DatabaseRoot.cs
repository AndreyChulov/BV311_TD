using BV311_TD.Database.Tables;

namespace BV311_TD.Database;

public class DatabaseRoot : IDatabase
{
    public List<User> Users { get; set; } = [];
    public List<DbSession> Sessions { get; set; } = [];
}