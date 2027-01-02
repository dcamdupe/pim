import fs from 'fs';
import path from 'path';
import type { Config } from './config';

// Manages uploading a downloaded transactions file to the PFM Api. Authenticates with a
// provisioned API key (Settings page -> API Key) via the X-Api-Key header - the interactive
// Google/Cognito login flow isn't usable from a headless script (UBE-106).
export class PfmClient {
  constructor(private readonly config: Config) {}

  async uploadFile(filePath: string, account: string): Promise<void> {
    const form = new FormData();
    form.append('account', account);
    form.append('file', new Blob([fs.readFileSync(filePath)]), path.basename(filePath));

    const response = await fetch(`${this.config.pfmBaseUrl}/transactions/file`, {
      method: 'POST',
      headers: { 'X-Api-Key': this.config.pfmApiKey },
      body: form,
    });
    if (!response.ok) {
      throw new Error(`PFM file upload failed: ${response.status} ${response.statusText}`);
    }
  }
}
