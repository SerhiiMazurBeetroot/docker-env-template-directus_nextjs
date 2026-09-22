import { getServerHealth } from "@/helpers/api";

export default async function DirectusStatus() {
  const adminUrl = process.env.NEXT_PUBLIC_DIRECTUS_URL || "";
  let health = "starting";

  try {
    health = await getServerHealth();
  } catch {
    health = "starting";
  }

  if (!adminUrl) return null;

  return (
    <p style={{ textAlign: "center" }}>
      Directus admin:{" "}
      <a href={adminUrl} target="_blank" rel="noreferrer">
        {adminUrl}
      </a>{" "}
      ({health})
    </p>
  );
}
