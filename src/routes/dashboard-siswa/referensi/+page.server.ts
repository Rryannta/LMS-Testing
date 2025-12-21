import { env } from "$env/dynamic/public";
import type { PageServerLoad } from "./$types";

export const load: PageServerLoad = async ({ locals }) => {
  const apiKey = env.PUBLIC_GOOGLE_API_KEY;

  // 1. Ambil Materi Lokal dari Guru (Supabase)
  const { data: localMaterials } = await locals.supabase
    .from("references_tkj")
    .select("*")
    .order("created_at", { ascending: false });

  // 2. Daftar Topik untuk Merandom Konten (Agar tidak hanya ASJ)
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

  // Pilih satu topik secara acak setiap kali halaman dimuat
  const randomTopic = topics[Math.floor(Math.random() * topics.length)];

  // Encode agar aman di URL (spasi jadi %20)
  const query = encodeURIComponent(randomTopic);

  // 3. Request ke API dengan Topik Acak
  const ytUrl = `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=14&q=tutorial+${query}&type=video&key=${apiKey}`;
  const booksUrl = `https://www.googleapis.com/books/v1/volumes?q=${query}&maxResults=14&key=${apiKey}`;

  // Jalankan kedua request secara paralel
  const [ytRes, booksRes] = await Promise.all([
    fetch(ytUrl), // Ingat: Jika masih di localhost dan dibatasi, mungkin perlu header Referer
    fetch(booksUrl),
  ]);

  const ytData = await ytRes.json();
  const booksData = await booksRes.json();

  // Log untuk mengecek topik apa yang sedang tampil di terminal
  console.log(`Menampilkan referensi topik: ${randomTopic}`);

  return {
    localMaterials: localMaterials ?? [],
    youtubeVideos: ytData.items ?? [],
    googleBooks: booksData.items ?? [],
    currentTopic: randomTopic, // Kirim nama topik ke frontend agar siswa tahu
  };
};
