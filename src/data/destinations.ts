export type DestinationEntry = {
  name: string;
  label: string;
  description: string;
  image: string;
  imageAlt: string;
  articleTitle: string;
  intro: string;
  story: string;
  highlights: string[];
  idealFor: string[];
  bestMoment: string;
  routeNote: string;
};

export const destinations: Record<"id" | "en", DestinationEntry[]> = {
  id: [
    {
      name: "Tanjung Gelam",
      label: "Sunset beach",
      description: "Pantai barat favorit untuk sunset, berenang santai, dan sore yang terasa panjang.",
      image: "/destinations/tanjung-gelam.jpg",
      imageAlt: "Pantai Tanjung Gelam di Karimunjawa",
      articleTitle: "Tanjung Gelam untuk sore yang tenang dan sunset yang sulit dilupakan",
      intro:
        "Tanjung Gelam sering jadi penutup hari terbaik di Karimunjawa. Pantainya menghadap barat, pasirnya terang, dan air depannya cenderung tenang saat cuaca bersahabat.",
      story:
        "Spot ini terasa cocok untuk traveler yang tidak ingin terburu-buru. Datang menjelang sore, jalan tanpa alas kaki di bibir pantai, lalu menunggu langit berubah warna perlahan. Karakternya bukan pantai yang ramai atraksi, tetapi pantai yang bekerja lewat suasana: cahaya hangat, garis pantai yang bersih, dan horizon terbuka untuk momen foto ataupun sekadar duduk diam.",
      highlights: [
        "View sunset barat yang paling sering masuk itinerary Karimunjawa.",
        "Pasir putih dengan air jernih untuk berenang ringan di tepi pantai.",
        "Cocok untuk sesi foto golden hour tanpa terasa terlalu ramai.",
      ],
      idealFor: [
        "Pasangan yang ingin sesi sore yang lebih intim.",
        "Keluarga yang ingin pantai tenang tanpa agenda berat.",
        "Traveler yang mengejar kombinasi pantai, cahaya hangat, dan waktu santai.",
      ],
      bestMoment: "Datang sekitar 60 sampai 90 menit sebelum matahari turun untuk dapat cahaya terbaik dan suasana paling pelan.",
      routeNote:
        "Paling enak dijadikan penutup hari setelah island hopping, jadi ritme trip terasa turun pelan sebelum kembali ke penginapan.",
    },
    {
      name: "Menjangan Kecil",
      label: "Snorkeling stop",
      description: "Spot favorit untuk snorkeling santai dengan air jernih dan taman karang yang mudah dinikmati.",
      image: "/destinations/menjangan-kecil.jpg",
      imageAlt: "Pesisir Pulau Menjangan Kecil di Karimunjawa",
      articleTitle: "Menjangan Kecil untuk snorkeling yang mudah dinikmati sejak pertama turun dari boat",
      intro:
        "Menjangan Kecil dikenal sebagai salah satu stop snorkeling paling populer di Karimunjawa. Airnya bening, banyak area dangkal, dan suasananya terasa ramah bahkan untuk tamu yang baru pertama kali ikut island hopping.",
      story:
        "Daya tarik utamanya ada pada transisi yang mulus antara pantai, air dangkal, dan area karang. Kamu tidak perlu jadi perenang agresif untuk menikmati spot ini. Saat visibilitas sedang bagus, warna karang dan ikan-ikan kecil terlihat cepat dari permukaan. Karena itu Menjangan Kecil cocok dijual sebagai destinasi yang terasa fun, ringan, dan tetap punya kualitas bawah laut yang memuaskan.",
      highlights: [
        "Karang dangkal yang nyaman untuk sesi snorkeling santai.",
        "Air relatif jernih dengan kehidupan bawah laut yang mudah terlihat.",
        "Vibe resort island yang tetap terasa natural dan bersih.",
      ],
      idealFor: [
        "Traveler first-timer yang ingin snorkeling tanpa tekanan.",
        "Trip pasangan atau grup kecil yang ingin stop paling fotogenik.",
        "Tamu yang suka kombinasi beach stop dan aktivitas laut ringan.",
      ],
      bestMoment: "Pagi sampai menjelang siang biasanya memberi air yang lebih terang dan pengalaman snorkeling yang lebih nyaman.",
      routeNote:
        "Cocok ditempatkan di awal island hopping saat energi masih penuh dan kondisi laut biasanya masih lebih tenang.",
    },
    {
      name: "Cemara Kecil",
      label: "Slow lunch island",
      description: "Pulau kecil yang tenang untuk singgah, makan siang, dan menikmati pasir putih tanpa tergesa.",
      image: "/destinations/cemara-kecil.jpg",
      imageAlt: "Pulau Cemara Kecil di Karimunjawa",
      articleTitle: "Cemara Kecil untuk jeda siang yang terasa seperti pulau pribadi",
      intro:
        "Cemara Kecil punya kualitas yang sederhana tapi kuat: pulau kecil, pasir putih, air bening, dan pepohonan rindang yang langsung memberi rasa teduh saat tiba.",
      story:
        "Ini tipe destinasi yang bagus bukan karena terlalu banyak aktivitas, tetapi karena memberi ruang bernapas di tengah itinerary laut. Banyak trip menjadikannya titik istirahat, makan siang, atau sesi barbeque karena suasananya pas untuk berlama-lama tanpa distraksi. Buat penawaran paket, Cemara Kecil terasa meyakinkan saat diposisikan sebagai momen recovery: setelah snorkeling, tamu pindah ke pulau kecil yang bersih, teduh, dan terasa eksklusif.",
      highlights: [
        "Pasir putih dan garis pantai bersih dengan air yang sangat jernih.",
        "Pepohonan cemara memberi bayangan alami saat siang.",
        "Sering jadi spot istirahat dan makan siang favorit saat island hopping.",
      ],
      idealFor: [
        "Traveler yang suka ritme perjalanan pelan.",
        "Grup privat yang ingin piknik atau barbeque di pulau kecil.",
        "Tamu yang ingin foto landscape tropis yang lebih sepi.",
      ],
      bestMoment: "Menjelang tengah hari sampai awal sore terasa pas untuk berhenti, makan santai, lalu menikmati pantai tanpa buru-buru.",
      routeNote:
        "Paling enak dipadukan dengan spot snorkeling sebelum atau sesudahnya, supaya perjalanan terasa seimbang antara aktif dan santai.",
    },
    {
      name: "Pulau Cilik",
      label: "Clear-water reef",
      description: "Pulau mungil dengan air sangat jernih, reef tenang, dan nuansa snorkeling yang ringan.",
      image: "/destinations/pulau-cilik.jpg",
      imageAlt: "Perairan jernih Pulau Cilik di Karimunjawa",
      articleTitle: "Pulau Cilik untuk laut bening, reef dangkal, dan pengalaman yang terasa intimate",
      intro:
        "Pulau Cilik kecil secara ukuran, tapi justru itu yang membuat karakternya kuat. Laut di sekelilingnya terasa bersih, tenang, dan cukup mudah dibaca dari permukaan.",
      story:
        "Dibanding destinasi yang menjual nama besar, Pulau Cilik terasa seperti secret stop yang menyenangkan untuk tamu yang suka laut jernih dan ritme lebih senyap. Dari area tepiannya saja, kejernihan air sudah jadi daya tarik utama. Ditambah reef garden di kedalaman yang relatif nyaman, spot ini cocok untuk snorkeling santai, berenang pendek, atau sekadar berhenti untuk menikmati warna laut Karimunjawa yang sebening kaca.",
      highlights: [
        "Kejernihan air sangat menonjol bahkan dari tepi pulau.",
        "Reef garden yang cocok untuk snorkeling santai dan beginner-friendly.",
        "Suasana lebih kecil dan terasa personal dibanding spot yang lebih ramai.",
      ],
      idealFor: [
        "Traveler yang mengejar air sebening mungkin untuk foto dan video.",
        "Snorkeler pemula yang lebih nyaman di area ringan.",
        "Tamu yang suka stop kecil dengan mood lebih private.",
      ],
      bestMoment: "Pagi hari biasanya jadi waktu terbaik untuk menikmati visibilitas air dan warna laut yang paling segar.",
      routeNote:
        "Bagus diposisikan sebagai hidden gem di itinerary, terutama untuk tamu yang ingin pengalaman Karimunjawa yang tidak terasa generik.",
    },
    {
      name: "Pulau Geleang",
      label: "White-sand horizon",
      description: "Pulau dengan hamparan pasir putih, horizon luas, dan rasa lepas yang kuat sejak mendekat.",
      image: "/destinations/pulau-geleang.jpg",
      imageAlt: "Pulau Geleang di Karimunjawa",
      articleTitle: "Pulau Geleang untuk hamparan pasir putih dan rasa escape yang benar-benar terasa",
      intro:
        "Pulau Geleang punya siluet yang langsung mengundang rasa ingin turun dari boat. Begitu mendekat, yang terasa adalah garis pasir putih, laut biru terbuka, dan suasana yang lebih liar dibanding stop yang dekat pulau utama.",
      story:
        "Ini destinasi yang kuat untuk dijual lewat sense of escape. Bukan sekadar cantik, tetapi terasa jauh dari ritme sehari-hari. Pantainya bersih, areanya lapang, dan cocok untuk tamu yang ingin banyak ruang untuk berjalan, bermain pasir, atau sekadar menikmati horizon tanpa banyak gangguan visual. Dalam paket perjalanan, Geleang bekerja sangat baik sebagai momen island fantasy: sederhana, terang, dan terasa seperti pulau yang dibuka khusus untuk tamu.",
      highlights: [
        "Hamparan pasir putih dengan horizon laut yang sangat terbuka.",
        "Area pantai luas untuk jalan santai, bermain pasir, dan foto landscape.",
        "Mood pulau lepas yang kuat untuk traveler yang ingin rasa escape total.",
      ],
      idealFor: [
        "Keluarga yang ingin pantai luas dan mudah dinikmati.",
        "Pasangan yang mencari spot island fantasy yang lebih sepi.",
        "Trip privat yang ingin banyak ruang untuk menikmati pantai tanpa tergesa.",
      ],
      bestMoment: "Siang terang sampai awal sore menonjolkan warna pasir dan air lautnya dengan paling maksimal.",
      routeNote:
        "Sering paling efektif dijadikan stop khusus untuk menikmati pantai dan makan santai, bukan sekadar singgah cepat.",
    },
  ],
  en: [
    {
      name: "Tanjung Gelam",
      label: "Sunset beach",
      description: "A west-facing beach loved for soft swims, open horizons, and slow golden-hour time.",
      image: "/destinations/tanjung-gelam.jpg",
      imageAlt: "Tanjung Gelam Beach in Karimunjawa",
      articleTitle: "Tanjung Gelam for quiet afternoons and a sunset worth planning around",
      intro:
        "Tanjung Gelam is one of the easiest places in Karimunjawa to end the day well. The beach opens to the west, the sand stays bright, and the water near shore feels calm on a friendly day.",
      story:
        "This is the kind of stop that works best when the itinerary slows down. Arrive in the late afternoon, walk the shoreline barefoot, and let the light shift gradually over the sea. It is not a beach built around action. It sells itself through mood: warm light, a clean coastline, and a horizon that gives couples, families, and photographers enough room to simply stay a little longer.",
      highlights: [
        "One of Karimunjawa's most reliable sunset-facing beaches.",
        "Clear water and white sand for easy swimming near shore.",
        "Strong golden-hour atmosphere for photos without feeling overpacked.",
      ],
      idealFor: [
        "Couples looking for a softer late-afternoon stop.",
        "Families who want a gentle beach without a heavy agenda.",
        "Travelers chasing beach time with strong sunset light.",
      ],
      bestMoment: "Arrive around 60 to 90 minutes before sunset for the best light and the calmest rhythm.",
      routeNote:
        "It works especially well as the final stop of the day, after snorkeling and island hopping have already taken place.",
    },
    {
      name: "Menjangan Kecil",
      label: "Snorkeling stop",
      description: "A favorite snorkeling island with clear water, shallow coral, and an easy first-timer feel.",
      image: "/destinations/menjangan-kecil.jpg",
      imageAlt: "Coastline of Menjangan Kecil in Karimunjawa",
      articleTitle: "Menjangan Kecil for snorkeling that feels easy from the moment you step off the boat",
      intro:
        "Menjangan Kecil is one of the best-known snorkeling stops in Karimunjawa. The water is clear, the reef starts in friendly depths, and the whole place feels welcoming even for first-time island hoppers.",
      story:
        "Its strength is how smoothly it moves from beach to shallow water to reef. You do not need to be an aggressive swimmer to enjoy it. When visibility is good, coral colors and small reef fish show up quickly from the surface. That makes Menjangan Kecil a strong destination to sell as something fun, light, and visually rewarding without turning the trip into a high-effort activity day.",
      highlights: [
        "Shallow coral zones that suit relaxed snorkeling.",
        "Clear water with marine life that is easy to spot.",
        "A polished island atmosphere that still feels natural.",
      ],
      idealFor: [
        "First-time snorkelers who want an easier start.",
        "Couples or small groups looking for a photogenic stop.",
        "Guests who like a mix of beach time and gentle marine activity.",
      ],
      bestMoment: "Morning to late morning usually gives brighter water and a more comfortable snorkeling session.",
      routeNote:
        "It works best near the start of the island-hopping route, when energy is high and the sea is often calmer.",
    },
    {
      name: "Cemara Kecil",
      label: "Slow lunch island",
      description: "A small island built for quiet beach breaks, long lunches, and shade between sea stops.",
      image: "/destinations/cemara-kecil.jpg",
      imageAlt: "Cemara Kecil Island in Karimunjawa",
      articleTitle: "Cemara Kecil for a midday pause that feels like a private island",
      intro:
        "Cemara Kecil has a simple but strong appeal: white sand, clear water, and enough coastal shade to make the whole island feel instantly restful.",
      story:
        "This destination stands out not because it is packed with activities, but because it creates breathing room inside a sea-heavy itinerary. Many tours use it as a lunch or barbecue stop for exactly that reason. After snorkeling, guests can move into a cleaner, quieter island setting that feels exclusive without needing any built infrastructure. It is a strong selling point for travelers who want beauty and comfort, not just movement.",
      highlights: [
        "Clean white sand and very clear water around the island.",
        "Natural shade from coastal trees that softens midday heat.",
        "A favorite stop for lunch breaks and relaxed island time.",
      ],
      idealFor: [
        "Travelers who enjoy a slower island rhythm.",
        "Private groups wanting a beach picnic or barbecue stop.",
        "Guests looking for a quieter tropical landscape for photos.",
      ],
      bestMoment: "Late morning into early afternoon feels right for a long stop, lunch, and unhurried beach time.",
      routeNote:
        "It pairs well with snorkeling stops before or after, helping the day feel balanced instead of rushed.",
    },
    {
      name: "Pulau Cilik",
      label: "Clear-water reef",
      description: "A compact island stop with glassy water, quiet reef edges, and a softer snorkeling mood.",
      image: "/destinations/pulau-cilik.jpg",
      imageAlt: "Clear water around Pulau Cilik in Karimunjawa",
      articleTitle: "Pulau Cilik for crystal-clear water, shallow reef, and a more intimate sea stop",
      intro:
        "Pulau Cilik may be small, but that is exactly where its charm comes from. The sea around it feels clean, calm, and easy to read from the surface.",
      story:
        "Compared with bigger-name stops, Pulau Cilik feels like a quieter secret. Water clarity is the first thing that sells it. In the right conditions, the reef beneath the surface becomes part of the experience even before guests enter the water. That makes it a strong destination for light snorkeling, short swims, and anyone who wants Karimunjawa's sea colors in their purest form.",
      highlights: [
        "Very clear water that stands out immediately on arrival.",
        "Gentle reef areas that support relaxed snorkeling.",
        "A smaller, more personal atmosphere than busier stops.",
      ],
      idealFor: [
        "Travelers who want clean water for photos and video.",
        "Beginner snorkelers who prefer easier conditions.",
        "Guests looking for a softer, more private island mood.",
      ],
      bestMoment: "Morning is usually the best time to catch the clearest water and freshest sea color.",
      routeNote:
        "It works well as a hidden-gem stop inside a private or premium island-hopping itinerary.",
    },
    {
      name: "Geleang Island",
      label: "White-sand horizon",
      description: "An open white-sand island with broad sea views and a strong sense of getting away.",
      image: "/destinations/pulau-geleang.jpg",
      imageAlt: "Geleang Island in Karimunjawa",
      articleTitle: "Geleang for wide white sand, open horizon, and a genuine sense of escape",
      intro:
        "Geleang makes an impression before you even step off the boat. You see the white shoreline first, then the open blue around it, and the whole stop immediately feels more removed from the everyday.",
      story:
        "This is a destination that sells the idea of escape very well. The beach is clean, the shoreline feels spacious, and there is enough visual openness to make guests slow down on their own. It works especially well for families, couples, and private groups who want room to walk, play, or simply enjoy the horizon. In a curated itinerary, Geleang feels like the pure island fantasy stop: bright, simple, and beautifully detached.",
      highlights: [
        "A broad white shoreline with open ocean views.",
        "Enough beach space for walking, photos, and relaxed play.",
        "A stronger castaway-island feeling than many closer stops.",
      ],
      idealFor: [
        "Families looking for an easy beach with space to spread out.",
        "Couples wanting a quieter island fantasy feel.",
        "Private groups who want time on a bright, open beach.",
      ],
      bestMoment: "Bright midday into early afternoon shows off the sand and sea color most clearly.",
      routeNote:
        "It works best as a dedicated beach stop rather than a quick pass-through, especially on private itineraries.",
    },
  ],
};
