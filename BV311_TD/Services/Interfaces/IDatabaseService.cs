using BV311_TD.Database.Tables;

namespace BV311_TD.Services.Interfaces;

public interface IDatabaseService
{
    public List<User> Users { get; set; }
    public List<DbSession> Sessions { get; set; }
}