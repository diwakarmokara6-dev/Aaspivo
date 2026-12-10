
export type SelectedLocation = {
  label: string;
  latitude?: number;
  longitude?: number;
};

const LOCATION_STORAGE_KEY = "aaspivo_selected_location";

export function getSavedLocation(): SelectedLocation | null {
  if (typeof window === "undefined") return null;

  try {
    const saved = localStorage.getItem(LOCATION_STORAGE_KEY);

    if (!saved) return null;

    const parsed = JSON.parse(saved) as SelectedLocation;

    if (!parsed || typeof parsed.label !== "string") return null;

    return parsed;
  } catch {
    return null;
  }
}

export function saveLocation(location: SelectedLocation): void {
  if (typeof window === "undefined") return;

  localStorage.setItem(
    LOCATION_STORAGE_KEY,
    JSON.stringify(location)
  );
}
