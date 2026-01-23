using BV311_TD.Database.Enums;
using BV311_TD.Database.Tables;

namespace BV311_TD.Services.Interfaces;

public interface IMessagesService
{
    MessagesInfo[] GetAllMessages();
    MessagesInfo[] GetMessagesByType(MessageType type);
    void RemoveMessage(MessagesInfo messagesInfo);
    void AddMessage(MessagesInfo messagesInfo);
    void AddMessage(MessageType type, string message);
}