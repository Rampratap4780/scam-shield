// Message text se saare URLs nikalna
export function extractUrls(text) {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  return text.match(urlRegex) || [];
}

// Short URL ko resolve karke asli (final) URL nikalna
export async function resolveUrl(url) {
  try {
    const response = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
    });
    return response.url; // final URL after all redirects
  } catch (error) {
    console.error("URL resolve failed:", error.message);
    return url; // agar resolve na ho paye, original hi wapas de do
  }
}

// Google Safe Browsing API se URL check karna
export async function checkUrlSafety(url) {
  const apiKey = process.env.SAFE_BROWSING_API_KEY;

  // Agar API key nahi hai, toh silently skip karo (crash nahi hoga)
  if (!apiKey) {
    console.warn("SAFE_BROWSING_API_KEY not set — skipping link safety check");
    return { isMalicious: false, threatType: null, skipped: true };
  }

  const endpoint = `https://safebrowsing.googleapis.com/v4/threatMatches:find?key=${apiKey}`;

  const requestBody = {
    client: { clientId: "scam-shield", clientVersion: "1.0.0" },
    threatInfo: {
      threatTypes: [
        "MALWARE",
        "SOCIAL_ENGINEERING",
        "UNWANTED_SOFTWARE",
        "POTENTIALLY_HARMFUL_APPLICATION",
      ],
      platformTypes: ["ANY_PLATFORM"],
      threatEntryTypes: ["URL"],
      threatEntries: [{ url }],
    },
  };

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(requestBody),
    });

    const data = await response.json();
    const isMalicious = data.matches && data.matches.length > 0;

    return {
      isMalicious,
      threatType: isMalicious ? data.matches[0].threatType : null,
    };
  } catch (error) {
    console.error("Safe Browsing check failed:", error.message);
    return { isMalicious: false, threatType: null, error: true };
  }
}

// Poora pipeline — message se URLs nikalo, resolve karo, safety check karo
export async function analyzeLinksInMessage(message) {
  const urls = extractUrls(message);

  if (urls.length === 0) {
    return { hasLinks: false, linkResults: [] };
  }

  const linkResults = await Promise.all(
    urls.map(async (url) => {
      const finalUrl = await resolveUrl(url);
      const safetyCheck = await checkUrlSafety(finalUrl);
      return {
        originalUrl: url,
        finalUrl,
        isMalicious: safetyCheck.isMalicious,
        threatType: safetyCheck.threatType,
      };
    })
  );

  return { hasLinks: true, linkResults };
}