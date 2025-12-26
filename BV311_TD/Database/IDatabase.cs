using BV311_TD.Database.Tables;

namespace BV311_TD.Database;

public interface IDatabase
{
    public List<User> Users { get; set; }
    public List<DbSession> Sessions { get; set; }
}