namespace BV311_TD.Services.DataModel;

public class UserData
{
    public string Name { get; set; }
    public string Password { get; set; }

    public static UserData Create(string userName, string password)
    {
        return new UserData
        {
            Name = userName,
            Password = password
        };
    }
}