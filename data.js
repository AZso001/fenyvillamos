
const DATA = {};

function add(route, dates, source, names, offsets, times) {
  const stops = names.split("|").map((name, i) => [
    name, offsets[i]
  ]);
  const trips = times.split(" ").map(t => {
    const [clock, limit] = t.split("/");
    const [h, m] = clock.split(":").map(Number);
    return [h * 60 + m, limit === undefined ? null : Number(limit)];
  });
  (DATA[route] ||= []).push({
    dates: dates.split(" "),
    stops,
    trips,
    source: source + ".pdf"
  });
}

function pair(route, dates, files, names, a, b, ta, tb) {
  add(route, dates, files[0], names, a, ta);
  add(route, dates, files[1],
    names.split("|").reverse().join("|"), b, tb);
}

// 2
pair("2",
  "2026-11-30 2026-12-02 2026-12-07 2026-12-09 2026-12-14 2026-12-16 2026-12-21 2026-12-23 2026-12-28 2026-12-30 2027-01-04 2027-01-06",
  ["1789368","1789488"],
  "Jászai Mari tér|Országház, látogatóközpont|Kossuth Lajos tér M|Széchenyi István tér|Eötvös tér|Vigadó tér|Március 15. tér|Fővám tér M|Zsil utca|Boráros tér H|Haller utca / Soroksári út|Müpa – Nemzeti Színház H|Közvágóhíd H",
  [0,1,3,5,6,7,9,11,13,14,16,18,20],
  [0,1,3,5,6,8,10,12,13,14,16,18,20],
  "16:28 17:28 18:27 20:12 21:15",
  "16:03 17:03 18:03 19:45 20:45"
);

// 14
pair("14",
  "2026-11-29 2026-12-20",
  ["1790693","1790765"],
  "Lehel tér M|Dévai utca|Lehel utca / Dózsa György út|Hun utca|Lehel utca / Róbert Károly körút|Béke tér|Frangepán utca|Fiastyúk utca|Rokolya utca|Gyöngyösi utca|Angyalföld vasútállomás|Angyalföld kocsiszín|Tél utca / Pozsonyi utca|Újpest-központ M|Szent István tér (Újpesti piac)|Kiss Ernő utca|Újpesti rendelőintézet|Szülőotthon|Rákospalota-Újpest vasútállomás|Atlétikai stadion|Óceán-árok utca|Járműtelep utca|Bőröndös utca|Bőrfestő utca|Káposztásmegyer, Megyeri út",
  [0,1,2,3,5,6,8,10,11,12,13,14,16,18,19,21,22,23,25,27,28,29,30,31,32],
  [0,1,1,3,4,5,7,8,9,10,12,13,14,16,17,18,19,21,22,23,25,26,28,29,30],
  "16:00 17:20 19:00 20:20",
  "16:38 17:58 19:38 20:59/25"
);

// 18
pair("18",
  "2026-12-13 2027-01-03",
  ["1799937","1800006"],
  "Savoya Park|Budafok kocsiszín|Fonyód utca|Albertfalva utca|Albertfalva kitérő|Andor utca|Kalotaszeg utca|Etele út / Fehérvári út|Hauszmann Alajos utca|Csonka János tér|Újbuda-központ M|Móricz Zsigmond körtér M|Gárdonyi tér|Szent Gellért tér – Műegyetem M|Rudas Gyógyfürdő|Döbrentei tér|Dózsa György tér|Krisztina tér|Mikó utca|Déli pályaudvar M|Széll Kálmán tér M|Nyúl utca|Városmajor|Szent János Kórház",
  [0,3,3,4,5,7,8,10,11,13,15,17,19,21,23,24,26,28,30,32,34,35,36,38],
  [0,1,2,4,6,7,8,10,12,13,16,17,20,22,23,24,25,27,28,29,31,32,33,37],
  "16:53 18:53 20:53",
  "16:01 18:01 20:01"
);

// 19
pair("19",
  "2026-12-03 2026-12-10 2026-12-17 2027-01-07",
  ["1789985","1790054"],
  "Bécsi út / Vörösvári út|Váradi utca|Szent Margit Kórház|Selmeci utca|Katinyi mártírok parkja|Kolosy tér|Zsigmond tér|Komjádi Béla utca|Szent Lukács Gyógyfürdő|Margit híd, budai hídfő H|Bem József tér|Batthyány tér M+H|Halász utca|Clark Ádám tér|Várkert Bazár|Rudas Gyógyfürdő|Szent Gellért tér – Műegyetem M|Gárdonyi tér|Móricz Zsigmond körtér M|Kosztolányi Dezső tér|Karolina út|Csóka utca (Karinthy Színház)|Szent Gellért-templom|Kelenföld vasútállomás M",
  [0,1,2,3,5,6,8,9,10,12,14,16,16,18,20,21,24,26,29,31,32,33,35,37],
  [0,1,2,4,6,8,10,12,14,15,17,19,20,21,23,24,25,26,27,29,30,31,32,34],
  "16:33 18:12 20:19 22:01/33",
  "17:28 19:02 21:08"
);
DATA["19"][1].stops.push(["Bécsi út / Vörösvári út",36]);

// 42
pair("42",
  "2026-12-19",
  ["1790543","1790561"],
  "Határ út M|Corvin körút|Hungária út (Rendőrség)|Templom tér|Kossuth Lajos utca / Ady Endre út|Vas Gereben utca / Ady Endre út|Kispest, Tulipán utca",
  [0,2,3,5,6,7,8],
  [0,0,2,3,5,6,8],
  "16:01 16:31 17:01 17:31 18:01 18:31 19:01 19:31 20:01 20:31 21:00",
  "16:15 16:45 17:15 17:45 18:15 18:45 19:15 19:45 20:15 20:45 21:11"
);

// 42-50
add("42-50",
  "2026-12-06",
  "1790543",
  "Határ út M|Corvin körút|Hungária út (Rendőrség)|Templom tér|Kossuth Lajos utca / Ady Endre út|Vas Gereben utca / Ady Endre út|Kispest, Tulipán utca|Villanytelep|Árpád utca|Fő utca|Kossuth tér|Lehel utca|Corvin körút|Határ út M",
  [0,2,3,5,6,7,8,15,16,18,19,20,22,24],
  "16:02 16:45 17:32 18:14 19:14 20:02 20:40"
);

// 47
const stops47 =
  "Deák Ferenc tér M|Astoria M|Kálvin tér M|Fővám tér M|Szent Gellért tér – Műegyetem M|Gárdonyi tér|Móricz Zsigmond körtér M|Újbuda-központ M|Csonka János tér|Hauszmann Alajos utca|Etele út / Fehérvári út|Kalotaszeg utca|Andor utca|Albertfalva kitérő|Albertfalva utca|Fonyód utca|Budafok kocsiszín|Budafoki elágazás|Leányka utcai lakótelep|Savoyai Jenő tér|Városház tér";
const a47 = [0,1,3,4,7,9,12,14,15,16,18,19,20,21,23,24,25,28,29,30,32];
const b47 = [0,1,2,3,6,6,7,8,10,11,13,14,16,18,20,22,24,26,27,29,31];

pair("47",
  "2026-12-04 2026-12-11 2026-12-18 2027-01-08",
  ["1780673","1780733"], stops47, a47, b47,
  "16:04 17:29 18:53 20:19",
  "16:48 18:12 19:37"
);
pair("47",
  "2026-12-25 2027-01-01",
  ["1780673","1780733"], stops47, a47, b47,
  "16:03 17:29 18:53 20:18",
  "16:47 18:12 19:36"
);

// 49
pair("49",
  "2026-12-01 2026-12-08 2026-12-15 2026-12-22 2026-12-29 2027-01-05",
  ["1789854","1789887"],
  "Deák Ferenc tér M|Astoria M|Kálvin tér M|Fővám tér M|Szent Gellért tér – Műegyetem M|Gárdonyi tér|Móricz Zsigmond körtér M|Kosztolányi Dezső tér|Karolina út|Csóka utca (Karinthy Színház)|Szent Gellért-templom|Kelenföld vasútállomás M",
  [0,1,3,4,7,9,12,14,15,16,18,20],
  [0,1,2,4,6,8,10,12,14,15,17,19],
  "16:32 17:32 18:32 19:32 20:32",
  "16:05 17:05 18:05 19:05 20:05"
);

// 50
const stops50 =
  "Határ út M|Corvin körút|Lehel utca|Kossuth tér|Fő utca|Árpád utca|Villanytelep|Lajosmizsei sorompó|Tinódi utca|Margó Tivadar utca|Kemény Zsigmond utca|Baross utca|Thököly út|Szarvas csárda tér|Madarász utca|Iparvasút|Honvéd utca|Bajcsy-Zsilinszky út|Ungvár utca|Pestszentlőrinc, Béke tér";
const a50 = [0,1,3,5,6,7,8,10,11,12,14,15,16,18,19,20,22,23,24,25];
const b50 = [0,1,2,3,4,5,8,9,10,11,13,14,15,17,18,20,21,22,24,26];

pair("50",
  "2026-11-28",
  ["1781025","1781082"], stops50, a50, b50,
  "16:02 17:11 18:39 19:48 20:58",
  "16:34 17:43 19:12 20:20 21:30"
);
pair("50",
  "2026-12-27",
  ["1781025","1781082"], stops50, a50, b50,
  "16:00 17:08 18:38 19:48 20:58",
  "16:32 17:42 19:12 20:20 21:30"
);

// 56A
pair("56A",
  "2026-12-05 2026-12-26",
  ["1803194","1803260"],
  "Hűvösvölgy|Heinrich István utca|Völgy utca|Vadaskerti utca|Nagyhíd|Zuhatag sor|Kelemen László utca|Akadémia|Budagyöngye|Nagyajtai utca|Szent János Kórház|Városmajor|Nyúl utca|Széll Kálmán tér M|Déli pályaudvar M|Mikó utca|Krisztina tér|Dózsa György tér|Döbrentei tér|Rudas Gyógyfürdő|Szent Gellért tér – Műegyetem M|Gárdonyi tér|Móricz Zsigmond körtér M",
  [0,2,3,4,5,6,8,9,10,11,14,15,16,18,20,21,22,24,26,27,30,32,35],
  [0,2,4,6,7,9,11,13,15,17,18,19,20,22,24,25,26,27,28,29,30,31,34],
  "16:48 18:18 20:18 21:48",
  "15:58 17:28 19:28 20:58"
);

// 62A-69
add("62A-69",
  "2026-12-12 2027-01-02",
  "1800884",
  "Kőbánya alsó vá. (Mázsa tér)|Kőbánya alsó vasútállomás|Szent László tér|Szent László Gimnázium|Élessarok|Kincsem lakópark|Fehér úti ipari park|Örs vezér tere M+H|Örs vezér tere M+H|Tihamér utca|Pongrátz Gergely tér|Jeszenák János utca|Egressy tér|Szugló utca / Nagy Lajos király útja|Bosnyák tér|Kerékgyártó utca|Nagy Lajos király útja / Czobor utca|Laky Adolf utca|Erzsébet királyné útja, aluljáró|Mexikói út M|Erzsébet királyné útja, aluljáró|Laky Adolf utca|Nagy Lajos király útja / Czobor utca|Fűrész utca|Rákospatak utca|Miskolci utca / Erzsébet királyné útja|Öv utca|Tóth István utca|Rákospalota, MÁV-telep|Szerencs utca / Bánkút utca|Sárfű utca|Vásárcsarnok|Fő tér|Újpalota, Erdőkerülő utca",
  [0,2,3,5,7,9,10,12,13,14,15,16,18,19,21,22,24,26,27,28,31,33,35,37,38,39,40,42,44,46,48,49,51,53],
  "14:57 16:57 18:57"
);

add("62A-69",
  "2026-12-12 2027-01-02",
  "1800983",
  "Újpalota, Erdőkerülő utca|Fő tér|Vásárcsarnok|Sárfű utca|Szerencs utca / Bánkút utca|Rákospalota, MÁV-telep|Tóth István utca|Öv utca|Miskolci utca / Erzsébet királyné útja|Rákospatak utca|Fűrész utca|Nagy Lajos király útja / Czobor utca|Laky Adolf utca|Erzsébet királyné útja, aluljáró|Mexikói út M|Erzsébet királyné útja, aluljáró|Laky Adolf utca|Nagy Lajos király útja / Czobor utca|Nagy Lajos király útja / Czobor utca|Kerékgyártó utca|Bosnyák tér|Szugló utca / Nagy Lajos király útja|Egressy tér|Jeszenák János utca|Pongrátz Gergely tér|Tihamér utca|Örs vezér tere M+H|Örs vezér tere M+H|Fehér úti ipari park|Kincsem lakópark|Élessarok|Szent László Gimnázium|Szent László tér|Kőbánya alsó vasútállomás",
  [0,1,3,4,6,8,10,12,13,14,15,17,19,20,21,24,26,28,29,30,32,34,35,37,38,40,42,43,44,45,48,49,51,53],
  "15:55 17:55 19:55"
);

// Fényvillamos 2.0 - AZso Edition
