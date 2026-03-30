import { useEffect, useState } from "react";
import { cloneServices, type Service } from "@/data/services";
import { getStorageItem, removeStorageItem, setStorageItem, STORAGE_KEYS } from "@/lib/storage";

export function getStoredServices(): Service[] {
  return getStorageItem<Service[]>(STORAGE_KEYS.services, cloneServices());
}

export function setStoredServices(data: Service[]) {
  setStorageItem(STORAGE_KEYS.services, data);
}

export function useServices() {
  const [data, setData] = useState<Service[]>(getStoredServices);

  useEffect(() => {
    setStoredServices(data);
  }, [data]);

  const resetToDefaults = () => {
    removeStorageItem(STORAGE_KEYS.services);
    setData(cloneServices());
  };

  return { services: data, setServices: setData, resetToDefaults };
}
