// English narration for the Sonicium Entropy banking promo: a sentence-by-sentence
// translation of the Bengali voice-over, one cue per sentence, grouped into the
// same seven scenes. Record it from output/voiceover-script-en.txt. Until the
// recording arrives, src/timing.js is estimated (tools/timing.mjs); with the
// recording, `tools/timing.mjs --voice` measures every cue from the audio.
// `say` is only a spoken-length hint for a line written differently from how it is read.
(function (root) {
  const SCRIPT = {
    fps: 30,
    voiceover: "assets/audio/voiceover_en.mp3",
    scenes: [
      { id: "s01", title: "The Future of Banking Security", cues: [
        "In modern banking, security is not just a technical matter—it is the foundation of trust, reliability and financial protection.",
        "Every day, countless digital transactions flow through online banking, mobile financial services and payment systems.",
        "Strong cryptography and reliable random numbers play a vital role in securing these systems.",
      ] },
      { id: "s02", title: "Why Randomness Matters", cues: [
        "But here is the question: how reliable is the source of the random numbers used in your institution's cryptographic systems?",
        "Alongside conventional software-based random number generation, randomness based on quantum technology is now joining the picture.",
      ] },
      { id: "s03", title: "Sonicium Entropy", cues: [
        "With this goal, Sonicium Quantum Lab Ltd. introduces Sonicium Entropy.",
        "Sonicium Entropy is an Entropy API platform based on Quantum Random Number Generation, or QRNG.",
        "It delivers randomness collected from a quantum source through an API, which banks and financial institutions can integrate with their existing security infrastructure.",
      ] },
      { id: "s04", title: "Banking Integration Use Cases", cues: [
        "So, in which banking systems can Sonicium Entropy be used?",
        "First, HSMs and Key Management Systems.",
        "The Sonicium Entropy API can be integrated to supply the entropy needed in the cryptographic key generation process.",
        "Second, PKI and digital certificate management.",
        "Quantum-sourced randomness can be used in key generation and related security processes.",
        "Third, internet banking, mobile banking and digital payment systems.",
        "Entropy can be supplied as needed for authentication tokens, session challenges and other cryptographic uses.",
        "Sonicium Entropy can also be used in VPN, TLS, database encryption and other security infrastructure, through appropriate integration methods.",
        "Most importantly, a bank does not have to replace its existing security infrastructure to use Sonicium Entropy.",
      ] },
      { id: "s05", title: "How API Integration Works", cues: [
        "The integration process is simple to explain.",
        "First, the bank's own secured backend system sends an HTTPS request to the Sonicium Entropy API.",
        "The request carries an authorized API key.",
        "Sonicium Entropy then delivers the required quantum-sourced randomness as an API response.",
        "The bank's own system receives that response, validates and processes it, and uses it in its approved cryptographic library, DRBG, KMS or HSM.",
        "One thing is clear: Sonicium Entropy supplies only the entropy API response.",
        "The bank's own encryption keys, decryption keys, HSM, KMS and the entire key management process remain under the bank's own control.",
        "In other words, your institution's critical cryptographic control stays with you.",
      ] },
      { id: "s06", title: "Security Benefits", cues: [
        "By adding this technology to their security systems, institutions can enrich their existing cryptographic architecture and bring the benefits of quantum technology to their source of randomness.",
        "Real security, however, depends on correct integration, approved cryptographic algorithms, key management, system validation and the institution's own security policies.",
        "Our goal is not just to provide an API, but to connect banks and financial institutions with future-ready security technology.",
      ] },
      { id: "s07", title: "", cues: [
        "Sonicium Entropy—Quantum Entropy. Real Randomness.",
        "To strengthen your bank's security infrastructure, discover Sonicium Entropy today.",
        { t: "Visit: soniciumentropy.com", say: "Visit sonicium entropy dot com" },
        "Sonicium Quantum Lab Ltd.",
        "Powering the Future with Quantum Technology.",
      ] },
    ],
  };
  for (const sc of SCRIPT.scenes) sc.cues = sc.cues.map((c) => (typeof c === "string" ? { t: c, h: false } : { h: false, ...c }));
  root.SCRIPT = SCRIPT;
  if (typeof module !== "undefined") module.exports = SCRIPT;
})(typeof window !== "undefined" ? window : globalThis);
