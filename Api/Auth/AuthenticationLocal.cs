using Pfm.Api.Data;
using Pfm.Api.Repository;

namespace Pfm.Api.Auth;

public sealed class AuthenticationLocal : IAuthenticationLocal
{
    private readonly IRepository<User> _users;

    public AuthenticationLocal(IRepository<User> users)
    {
        _users = users;
    }

    public async Task<bool> ValidateAsync(string email, string password)
    {
        var user = await _users.GetAsync(email);
        return user is not null && BCrypt.Net.BCrypt.Verify(password, user.PasswordHash);
    }
}
