using BV311_TD.Database.Enums;
using BV311_TD.Database.Tables;
using BV311_TD.Services.Interfaces;

namespace BV311_TD.Services.ScopedServices;

public class MessagesService : IMessagesService
{
    private readonly ISessionDataService _sessionDataService;
    private readonly List<MessagesInfo> _messagesInfo;

    public MessagesInfo[] GetAllMessages() => _messagesInfo.ToArray();
    
    public MessagesInfo[] GetMessagesByType(MessageType type) => 
        _messagesInfo.Where(m => m.MessageType == type).ToArray();

    public void RemoveMessage(MessagesInfo messagesInfo)
    {
        _messagesInfo.Remove(messagesInfo);
        _sessionDataService.MessagesInfo = _messagesInfo;
    } 
    
    public void AddMessage(MessagesInfo messagesInfo) 
    {
        _messagesInfo.Add(messagesInfo);
        _sessionDataService.MessagesInfo = _messagesInfo;
    }
    
    public void AddMessage(MessageType type, string message) => 
        AddMessage(new MessagesInfo { MessageType = type, Message = message });
    
    // ReSharper disable once ConvertToPrimaryConstructor
    public MessagesService(ISessionDataService sessionDataService)
    {
        _sessionDataService = sessionDataService;
        _messagesInfo = _sessionDataService.MessagesInfo;
    }
}