import type { LeadSubmission } from "@/data/services";
import { getStorageItem, setStorageItem, STORAGE_KEYS } from "@/lib/storage";

export function getStoredLeads() {
  return getStorageItem<LeadSubmission[]>(STORAGE_KEYS.leads, []);
}

export function storeLeadSubmission(submission: LeadSubmission) {
  const existingLeads = getStoredLeads();
  setStorageItem(STORAGE_KEYS.leads, [submission, ...existingLeads]);
}
