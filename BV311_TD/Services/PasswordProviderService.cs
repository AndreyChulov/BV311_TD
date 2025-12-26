using System.Buffers.Text;
using System.Security.Cryptography;
using BV311_TD.Database.Tables;

namespace BV311_TD.Services;

public class PasswordProviderService :  IPasswordProviderService
{
    public Password GetDbPasswordData(string password)
    {
        var salt = Guid.NewGuid().ToString().Replace("-", "").ToLower();
        var base64Salt = ToBase64String(salt);
        var hashedSalt = MD5.HashData(Convert.FromBase64String(base64Salt));
        var secret = $"{base64Salt}.{password}.{hashedSalt}";
        var base64Secret = ToBase64String(secret);
        var hashedPassword = MD5.HashData(Convert.FromBase64String(base64Secret));

        return new Password()
        {
            PasswordHash = Convert.ToBase64String(hashedPassword),
            PasswordSalt = salt,
        };
    }

    private string ToBase64String(string salt)
    {
        using var stream =  new MemoryStream();
        using TextWriter writer = new StreamWriter(stream);
        
        writer.Write(salt);
        writer.Flush();
        stream.Flush();
        stream.Seek(0, SeekOrigin.Begin);
        
        using BinaryReader reader = new BinaryReader(stream);
        return Convert.ToBase64String(reader.ReadBytes(salt.Length * 2));
    }
}