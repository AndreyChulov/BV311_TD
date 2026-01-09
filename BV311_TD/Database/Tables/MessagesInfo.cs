using BV311_TD.Database.Enums;

namespace BV311_TD.Database.Tables;

public class MessagesInfo
{
    public MessageType MessageType { get; set; }
    public string? Message { get; set; }
}