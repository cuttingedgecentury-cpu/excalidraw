const ENDPOINT = "/api/contact";

/**
 * Sends a project enquiry to the studio API.
 * Resolves with the created record id, throws with a readable message.
 */
export async function submitInquiry(values) {
  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  let data = {};
  try {
    data = await response.json();
  } catch {
    data = {};
  }

  if (!response.ok) {
    throw new Error(
      data.error || "We could not send your enquiry. Please try again.",
    );
  }

  return data;
}
