import fs from 'fs';
import { loadConfig } from './config';
import type { Downloader } from './downloaders/downloader';
import { TmbankDownloader } from './downloaders/tmbank';
import { WestpacDownloader } from './downloaders/westpac';
import { PfmClient } from './pfm';
import { log, logError } from './logger';

async function main() {
  const config = loadConfig();

  // Each downloader's export is filed under that bank's configured PFM account name.
  const jobs: { downloader: Downloader; pfmAccount: string }[] = [
    { downloader: new WestpacDownloader(), pfmAccount: config.westpacPfmAccount },
    { downloader: new TmbankDownloader(), pfmAccount: config.tmbankPfmAccount },
  ];

  const startDate = process.env.StartDate;
  const endDate = process.env.EndDate;
  if (!startDate || !endDate) {
    throw new Error('Missing required StartDate/EndDate environment variables.');
  }

  log(`Downloading transactions from ${startDate} to ${endDate}`);

  const pfm = new PfmClient(config);

  for (const { downloader, pfmAccount } of jobs) {
    log(`Running ${downloader.constructor.name}`);
    const savedPath = await downloader.download(config, startDate, endDate);
    const { size } = fs.statSync(savedPath);
    log(`Saved: ${savedPath} (${size} bytes)`);

    await pfm.uploadFile(savedPath, pfmAccount);
    log(`Uploaded to PFM account: ${pfmAccount}`);
  }
}

if (require.main === module) {
  main().catch((error: unknown) => {
    logError(error);
    process.exitCode = 1;
  });
}
