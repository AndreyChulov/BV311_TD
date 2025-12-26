namespace BV311_TD.Database.Tables;

public class RestorePassword
{
    public string? RestoreHash { get; set; } = null;
    public string? RestoreSalt { get; set; } = null;
}