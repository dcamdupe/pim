using Pfm.Api.Data;

namespace Pfm.Api.Services.FileParsers;

public interface IFileParser
{
    List<Transaction> Parse(string account);
}
