import { useEffect } from "react";

const EXTERNAL_URL = "https://star-dev.xyz/imprint";

const Imprint = () => {
  useEffect(() => {
    // Versuche, das Impressum in einem neuen Tab zu öffnen.
    // Falls geblockt, navigiere im selben Tab weiter.
    const opened = window.open(EXTERNAL_URL, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = EXTERNAL_URL;
  }, []);

  const currentOrigin = typeof window !== "undefined" ? window.location.origin : "<diese Seite>'s Domain";

  return (
    <main className="container mx-auto px-6 py-24">
      <h1 className="text-2xl font-bold mb-4">Impressum</h1>

      <p className="mb-4">
        Das offizielle Impressum befindet sich unter
        {" "}
        <a
          href={EXTERNAL_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary hover:underline"
        >
          {EXTERNAL_URL}
        </a>
        . Es öffnet sich in einem neuen Tab.
      </p>

      <p className="mb-4">
        Dieses Impressum gilt ausdrücklich auch für folgende Webpräsenzen (bitte auf dem zentralen Impressum vollständig aufführen):
      </p>

      <ul className="list-disc pl-6 mb-6 text-sm text-muted-foreground">
        <li>{currentOrigin} (diese Seite)</li>
        <li>https://star-dev.xyz (Hauptseite / zentrale Domain)</li>
        <li>Weitere Domains/Projekte: bitte im zentralen Impressum ergänzen</li>
      </ul>

      <p className="mb-4 text-xs text-muted-foreground">
        Hinweis: Diese Seite leitet automatisch zum externen Impressum weiter. Wenn du der Betreiber bist und Änderungen am Geltungsbereich vornehmen möchtest, aktualisiere bitte das Impressum unter {EXTERNAL_URL} und füge dort die vollständige Liste der abgedeckten Domains und Seiten ein.
      </p>

      <a
        href={EXTERNAL_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="text-primary hover:underline"
      >
        Zum Impressum (öffnet in neuem Tab)
      </a>
    </main>
  );
};

export default Imprint;
