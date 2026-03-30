import { useState, useEffect } from "react";
import { services as defaultServices, type Service } from "@/data/services";

const STORAGE_KEY = "admin_services_data";

export function getStoredServices(): Service[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch {}
  return defaultServices;
}

export function setStoredServices(data: Service[]) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function useServices() {
  const [data, setData] = useState<Service[]>(getStoredServices);

  useEffect(() => {
    setStoredServices(data);
  }, [data]);

  const resetToDefaults = () => {
    localStorage.removeItem(STORAGE_KEY);
    setData(defaultServices);
  };

  return { services: data, setServices: setData, resetToDefaults };
}
