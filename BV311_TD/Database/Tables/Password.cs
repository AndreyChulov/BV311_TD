namespace BV311_TD.Database.Tables;

public class Password
{
    public string? PasswordHash { get; set; } = null;
    public string? PasswordSalt { get; set; } = null;
}