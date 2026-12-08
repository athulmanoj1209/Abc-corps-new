// Scope-job seed for the 'dar-corp' internal-audit client.
// Generated from DAR Corp's real, currently-Approved scopes in
// audit-scope-static-indi-org.data.ts instead of being hand-written, so this
// list stays in sync with what Audit Scope Management shows as approved.

import { DAR_CORP_SCOPE_COMPANIES } from '@/app/features/audits/audit-plan/scope/audit-scope-static-indi-org.data';
import { SCOPE_JOB_ID_PREFIX } from '../constants/scope-job.constants';
import type { ScopeJob } from '../models/scope-job.model';
import { jobsForApprovedScopes } from './scope-job-generator';

export const DAR_CORP_SCOPE_JOBS: ScopeJob[] =
  jobsForApprovedScopes(DAR_CORP_SCOPE_COMPANIES, SCOPE_JOB_ID_PREFIX);
