import { useCallback, useEffect, useState } from "react";
import { BUCKETS, db, type CatalogItemImageRow } from "@/lib/db";
import { publicImageUrl } from "@/lib/image-upload";
import { photos, type SitePhoto } from "@/lib/photography";

/** Key for one catalogue item. "Switches" exists in two categories, so the category is part of it. */
export const itemKey = (category: string, item: string) => `${category}::${item}`;

/**
 * Built-in photos for items where we have a real picture of that exact thing.
 * Items without one show an icon until an admin uploads a photo.
 */
const DEFAULTS: Record<string, SitePhoto> = {
  [itemKey("basic-electronics", "Resistors")]: photos.resistors,
  [itemKey("basic-electronics", "Capacitors")]: photos.capacitors,
  [itemKey("basic-electronics", "Connectors")]: photos.jumperWires,
  [itemKey("development-boards", "Arduino")]: photos.arduino,
  [itemKey("development-boards", "ESP32")]: photos.esp32,
  [itemKey("development-boards", "Microcontrollers")]: photos.esp32,
  [itemKey("sensors-modules", "Sensor za ultrasonic")]: photos.ultrasonic,
  [itemKey("prototyping", "Breadboards")]: photos.breadboard,
  [itemKey("prototyping", "Jumper wires")]: photos.jumperWires,
  [itemKey("prototyping", "Bodi za PCB")]: photos.pcb3dBoard,
  [itemKey("prototyping", "Zana za soldering")]: photos.solderingIron,
  [itemKey("networking", "Routers")]: photos.router,
  [itemKey("networking", "Access points")]: photos.router,
  [itemKey("networking", "Switches")]: photos.rack,
  [itemKey("networking", "Ethernet cables")]: photos.cable,
  [itemKey("networking", "RJ45 connectors")]: photos.cable,
  [itemKey("testing-equipment", "Digital multimeters")]: photos.multimeter,
  [itemKey("testing-equipment", "Oscilloscopes")]: photos.oscilloscope,
  [itemKey("testing-equipment", "Vifaa vya kupima elektroniki")]: photos.multimeter,
};

export function defaultItemPhoto(category: string, item: string): SitePhoto | null {
  return DEFAULTS[itemKey(category, item)] ?? null;
}

export type ItemPicture = { src: string; custom: boolean } | null;

/** The picture to show: the admin's upload first, then the built-in photo. */
export function itemPicture(
  category: string,
  item: string,
  uploads: Map<string, string>,
): ItemPicture {
  const uploaded = uploads.get(itemKey(category, item));
  if (uploaded) return { src: publicImageUrl(BUCKETS.products, uploaded), custom: true };
  const fallback = defaultItemPhoto(category, item);
  return fallback ? { src: fallback.src, custom: false } : null;
}

/** Uploaded item pictures, keyed by itemKey → storage path. Missing table = no uploads yet. */
export function useCatalogItemImages() {
  const [uploads, setUploads] = useState<Map<string, string>>(new Map());
  const [ready, setReady] = useState(false);
  const [missing, setMissing] = useState(false);

  const reload = useCallback(async () => {
    const { data, error } = await db.from("catalog_item_images").select("*");
    if (error) {
      setMissing(/does not exist|42P01|PGRST205|schema cache/i.test(error.message));
      setUploads(new Map());
    } else {
      setMissing(false);
      setUploads(
        new Map(
          ((data ?? []) as CatalogItemImageRow[]).map((r) => [
            itemKey(r.category, r.item),
            r.image_path,
          ]),
        ),
      );
    }
    setReady(true);
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  return { uploads, ready, missing, reload };
}
