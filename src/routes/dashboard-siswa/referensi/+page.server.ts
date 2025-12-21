import { env } from "$env/dynamic/public";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals, url }) => {
  const apiKey = env.PUBLIC_GOOGLE_API_KEY;

  // 1. Ambil Materi Lokal dari Guru (Supabase)
  const { data: localMaterials } = await locals.supabase
    .from("references_tkj")
    .select("*")
    .order("created_at", { ascending: false });

  // 2. Daftar Topik Default (Jika tidak ada pencarian)
  const topics = [
    "Teknik Komputer Jaringan",
    "Teknologi Informasi Terbaru",
    "Cyber Security Basics",
    "Mikrotik Tutorial",
    "Cisco Networking",
    "Perakitan Komputer",
    "Linux Server Administration",
    "Internet of Things (IoT)",
    "Coding untuk Pemula",
    "Artificial Intelligence",
  ];

  // --- BAGIAN LOGIKA PENCARIAN (YANG BENAR) ---

  // Cek apakah ada parameter '?q=' di URL?
  const searchQuery = url.searchParams.get("q");

  // Jika ada search, pakai itu. Jika tidak, pilih random dari topik.
  const keyword = searchQuery
    ? searchQuery
    : topics[Math.floor(Math.random() * topics.length)];

  // Encode keyword agar aman masuk URL API
  const query = encodeURIComponent(keyword);

  // ---------------------------------------------
  // (JANGAN ADA KODE 'randomTopic' LAGI DI SINI, HAPUS BAGIAN ITU)
  // ---------------------------------------------

  // 3. Request ke API dengan Keyword yang sudah dipilih di atas
  const ytUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=14&q=tutorial+${query}&type=video&key=${apiKey}`;
  const booksUrl = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=14&key=${apiKey}`;

  // Jalankan kedua request secara paralel
  const [ytRes, booksRes] = await Promise.all([fetch(ytUrl), fetch(booksUrl)]);

  const ytData = await ytRes.json();
  const booksData = await booksRes.json();

  console.log(`Menampilkan referensi topik: ${keyword}`);

  return {
    localMaterials: localMaterials ?? [],
    youtubeVideos: ytData.items ?? [],
    googleBooks: booksData.items ?? [],
    currentTopic: keyword, // Pastikan ini 'keyword', bukan 'randomTopic'
  };
};
