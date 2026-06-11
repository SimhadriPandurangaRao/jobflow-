import type { JobSource } from "@jobflow/database";

export interface SourceConnector {
  source: JobSource;
  displayName: string;
  supportsCompanyBoards: boolean;
  requiresPartnerApi: boolean;
}

export const sourceConnectors: SourceConnector[] = [
  { source: "LINKEDIN", displayName: "LinkedIn", supportsCompanyBoards: false, requiresPartnerApi: true },
  { source: "INDEED", displayName: "Indeed", supportsCompanyBoards: false, requiresPartnerApi: true },
  { source: "NAUKRI", displayName: "Naukri", supportsCompanyBoards: false, requiresPartnerApi: true },
  { source: "FOUNDIT", displayName: "Foundit", supportsCompanyBoards: false, requiresPartnerApi: true },
  { source: "FRESHERSWORLD", displayName: "Freshersworld", supportsCompanyBoards: false, requiresPartnerApi: true },
  { source: "WELLFOUND", displayName: "Wellfound", supportsCompanyBoards: false, requiresPartnerApi: true },
  { source: "GLASSDOOR", displayName: "Glassdoor", supportsCompanyBoards: false, requiresPartnerApi: true },
  { source: "HIRIST", displayName: "Hirist", supportsCompanyBoards: false, requiresPartnerApi: true },
  { source: "REMOTE_CO", displayName: "Remote.co", supportsCompanyBoards: false, requiresPartnerApi: false },
  { source: "WEWORKREMOTELY", displayName: "We Work Remotely", supportsCompanyBoards: false, requiresPartnerApi: false },
  { source: "GREENHOUSE", displayName: "Greenhouse", supportsCompanyBoards: true, requiresPartnerApi: false },
  { source: "LEVER", displayName: "Lever", supportsCompanyBoards: true, requiresPartnerApi: false },
  { source: "ASHBY", displayName: "Ashby", supportsCompanyBoards: true, requiresPartnerApi: false },
  { source: "WORKDAY", displayName: "Workday", supportsCompanyBoards: true, requiresPartnerApi: true },
  { source: "COMPANY_CAREERS", displayName: "Company Career Pages", supportsCompanyBoards: true, requiresPartnerApi: false },
];

export const jobAggregatorService = {
  listConnectors() {
    return sourceConnectors;
  },

  async ingestNow() {
    // Production deployments should fan this out through a queue such as BullMQ,
    // one worker per source, and persist raw payloads for deduplication/audit.
    return {
      queuedSources: sourceConnectors.map((connector) => connector.source),
      status: "queued",
    };
  },
};
