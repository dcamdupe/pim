using Microsoft.AspNetCore.Http;
using Pfm.Api.Data;

namespace Pfm.Api.Services;

public interface IFileProcessor
{
    /// <exception cref="FileParseException">The file could not be parsed.</exception>
    // user is the caller's already-loaded record, so the upload doesn't re-read it.
    Task ProcessAsync(User user, string account, IFormFile file);
}
