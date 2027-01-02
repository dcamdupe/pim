using Pfm.Api.Data;

namespace Pfm.Api.Services;

public interface ITransactionQueryService
{
    Task<List<Transaction>> GetTransactionsAsync(string email, DateOnly? startDate, DateOnly endDate);
}
