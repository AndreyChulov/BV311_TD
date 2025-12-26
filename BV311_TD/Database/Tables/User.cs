namespace BV311_TD.Database.Tables;

public class User
{
    public string? Login { get; set; } = null;
    public string? Name { get; set; } = null;
    public string? Email { get; set; } = null;
    public Password? Password { get; set; } = null;
    public RestorePassword? RestorePassword { get; set; } = null;
}