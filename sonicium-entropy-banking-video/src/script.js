// Narration of the supplied Bengali voice-over (assets/audio/voiceover_bn.mp3),
// one cue per spoken sentence, grouped into the seven scenes of the brief.
// The text is the user's script, unchanged. `say` is only a spoken-length hint
// for lines whose written form is much shorter than what is spoken. Cue times
// come from src/timing.js (tools/timing.mjs --voice), measured from the recording.
(function (root) {
  const SCRIPT = {
    fps: 30,
    voiceover: "assets/audio/voiceover_bn.mp3",
    scenes: [
      { id: "s01", title: "ব্যাংকিং নিরাপত্তার ভবিষ্যৎ", cues: [
        "আধুনিক ব্যাংকিং ব্যবস্থায় নিরাপত্তা শুধু একটি প্রযুক্তিগত বিষয় নয়—এটি আস্থা, নির্ভরযোগ্যতা এবং আর্থিক সুরক্ষার ভিত্তি।",
        "প্রতিদিন কোটি কোটি ডিজিটাল লেনদেন, অনলাইন ব্যাংকিং, মোবাইল ফাইন্যান্সিয়াল সার্ভিস এবং পেমেন্ট সিস্টেম পরিচালিত হচ্ছে।",
        "এসব ব্যবস্থার নিরাপত্তায় গুরুত্বপূর্ণ ভূমিকা রাখে শক্তিশালী ক্রিপ্টোগ্রাফি এবং নির্ভরযোগ্য র‍্যান্ডম নম্বর।",
      ] },
      { id: "s02", title: "Randomness কেন গুরুত্বপূর্ণ", cues: [
        "কিন্তু প্রশ্ন হচ্ছে—আপনার প্রতিষ্ঠানের ক্রিপ্টোগ্রাফিক সিস্টেমে ব্যবহৃত র‍্যান্ডম নম্বরের উৎস কতটা নির্ভরযোগ্য?",
        "প্রচলিত সফটওয়্যারভিত্তিক র‍্যান্ডম নম্বর জেনারেশনের পাশাপাশি এখন যুক্ত হচ্ছে কোয়ান্টাম প্রযুক্তিনির্ভর র‍্যান্ডমনেস।",
      ] },
      { id: "s03", title: "Sonicium Entropy", cues: [
        "এই লক্ষ্যেই Sonicium Quantum Lab Ltd. নিয়ে এসেছে Sonicium Entropy।",
        "Sonicium Entropy একটি Quantum Random Number Generation বা QRNG-ভিত্তিক Entropy API প্ল্যাটফর্ম।",
        "এটি কোয়ান্টাম উৎস থেকে সংগৃহীত র‍্যান্ডমনেস API-এর মাধ্যমে সরবরাহ করে, যা ব্যাংক ও আর্থিক প্রতিষ্ঠান তাদের বিদ্যমান নিরাপত্তা অবকাঠামোর সঙ্গে সমন্বয় করতে পারে।",
      ] },
      { id: "s04", title: "ব্যাংকিং ইন্টিগ্রেশনের ক্ষেত্র", cues: [
        "এখন প্রশ্ন—ব্যাংকের কোন কোন সিস্টেমে Sonicium Entropy ব্যবহার করা সম্ভব?",
        "প্রথমত, HSM এবং Key Management System।",
        "ক্রিপ্টোগ্রাফিক কী তৈরির প্রক্রিয়ায় প্রয়োজনীয় Entropy সরবরাহের জন্য Sonicium Entropy API সমন্বয় করা যেতে পারে।",
        "দ্বিতীয়ত, PKI এবং ডিজিটাল সার্টিফিকেট ব্যবস্থাপনা।",
        "কী জেনারেশন এবং সংশ্লিষ্ট নিরাপত্তা প্রক্রিয়ায় কোয়ান্টাম-উৎসভিত্তিক র‍্যান্ডমনেস ব্যবহার করা যেতে পারে।",
        "তৃতীয়ত, ইন্টারনেট ব্যাংকিং, মোবাইল ব্যাংকিং এবং ডিজিটাল পেমেন্ট সিস্টেম।",
        "অথেনটিকেশন টোকেন, সেশন চ্যালেঞ্জ এবং অন্যান্য ক্রিপ্টোগ্রাফিক ব্যবহারের ক্ষেত্রে প্রয়োজন অনুযায়ী Entropy সরবরাহ করা সম্ভব।",
        "এছাড়াও VPN, TLS, ডাটাবেজ এনক্রিপশন এবং অন্যান্য নিরাপত্তা অবকাঠামোয় উপযুক্ত ইন্টিগ্রেশন পদ্ধতির মাধ্যমে Sonicium Entropy ব্যবহার করা যেতে পারে।",
        "সবচেয়ে গুরুত্বপূর্ণ বিষয় হলো, Sonicium Entropy ব্যবহারের জন্য কোনো ব্যাংককে তাদের বিদ্যমান নিরাপত্তা অবকাঠামো পরিবর্তন করে ফেলতে হবে না।",
      ] },
      { id: "s05", title: "API ইন্টিগ্রেশন কীভাবে কাজ করে", cues: [
        "ইন্টিগ্রেশন প্রক্রিয়াটি অত্যন্ত সহজভাবে ব্যাখ্যা করা যায়।",
        "প্রথমে ব্যাংকের নিজস্ব সিকিউরড ব্যাকএন্ড সিস্টেম থেকে Sonicium Entropy API-তে একটি HTTPS রিকোয়েস্ট পাঠানো হবে।",
        "রিকোয়েস্টের সঙ্গে থাকবে অনুমোদিত API Key।",
        "এরপর Sonicium Entropy প্রয়োজনীয় Quantum-sourced Randomness API Response হিসেবে সরবরাহ করবে।",
        "ব্যাংকের নিজস্ব সিস্টেম সেই Response গ্রহণ করে যাচাই ও প্রয়োজনীয় প্রসেসিংয়ের মাধ্যমে তাদের অনুমোদিত Cryptographic Library, DRBG, KMS অথবা HSM ব্যবস্থায় ব্যবহার করবে।",
        "এখানে একটি বিষয় পরিষ্কার—Sonicium Entropy শুধু Entropy API Response সরবরাহ করে।",
        "ব্যাংকের নিজস্ব Encryption Key, Decryption Key, HSM, KMS এবং সম্পূর্ণ Key Management Process থাকবে ব্যাংকের নিজস্ব নিয়ন্ত্রণে।",
        "অর্থাৎ, আপনার প্রতিষ্ঠানের গুরুত্বপূর্ণ ক্রিপ্টোগ্রাফিক নিয়ন্ত্রণ আপনার কাছেই থাকবে।",
      ] },
      { id: "s06", title: "নিরাপত্তায় সুবিধা", cues: [
        "নিরাপত্তা ব্যবস্থায় এই প্রযুক্তি যুক্ত করার মাধ্যমে প্রতিষ্ঠানগুলো তাদের বিদ্যমান Cryptographic Architecture-কে আরও সমৃদ্ধ করতে পারে এবং র‍্যান্ডমনেসের উৎসে কোয়ান্টাম প্রযুক্তির সুবিধা গ্রহণ করতে পারে।",
        "তবে প্রকৃত নিরাপত্তা নির্ভর করবে সঠিক ইন্টিগ্রেশন, অনুমোদিত ক্রিপ্টোগ্রাফিক অ্যালগরিদম, কী ব্যবস্থাপনা, সিস্টেম ভ্যালিডেশন এবং প্রতিষ্ঠানের নিজস্ব নিরাপত্তানীতির ওপর।",
        "আমাদের লক্ষ্য শুধু একটি API সরবরাহ করা নয়; বরং ব্যাংক ও আর্থিক প্রতিষ্ঠানকে ভবিষ্যৎ-উপযোগী নিরাপত্তা প্রযুক্তির সঙ্গে সংযুক্ত করা।",
      ] },
      { id: "s07", title: "", cues: [
        "Sonicium Entropy—Quantum Entropy. Real Randomness.",
        "আপনার ব্যাংকের নিরাপত্তা অবকাঠামোকে আরও উন্নত করতে আজই জানুন Sonicium Entropy সম্পর্কে।",
        { t: "ভিজিট করুন: soniciumentropy.com", say: "ভিজিট করুন সোনিসিয়াম এনট্রপি ডট কম" },
        "Sonicium Quantum Lab Ltd.",
        "Powering the Future with Quantum Technology.",
      ] },
    ],
  };
  for (const sc of SCRIPT.scenes) sc.cues = sc.cues.map((c) => (typeof c === "string" ? { t: c, h: false } : { h: false, ...c }));
  root.SCRIPT = SCRIPT;
  if (typeof module !== "undefined") module.exports = SCRIPT;
})(typeof window !== "undefined" ? window : globalThis);
