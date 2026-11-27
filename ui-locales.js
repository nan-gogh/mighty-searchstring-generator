// Mighty terminology follows spawn_mighty in the pinned GAME_LOCALE_SOURCE export.
// Interface translations are separate from the game's exact search vocabulary.
// Existing German and English explanation copy remains in index.html.
const LOCALE_META = {
  en: { extras: 'EXTRAS', name: 'English', language: 'Language', info: 'Information and language', output: 'Search string' },
  de: { extras: 'EXTRAS', name: 'Deutsch', language: 'Sprache', info: 'Informationen und Sprache', output: 'Suchstring' },
  fr: { extras: 'EXTRAS', name: 'Français', language: 'Langue', info: 'Informations et langue', output: 'Recherche' },
  it: { extras: 'EXTRA', name: 'Italiano', language: 'Lingua', info: 'Informazioni e lingua', output: 'Stringa di ricerca' },
  es: { extras: 'EXTRAS', name: 'Español', language: 'Idioma', info: 'Información e idioma', output: 'Búsqueda' },
  'es-419': { extras: 'EXTRAS', name: 'Español (Latinoamérica)', language: 'Idioma', info: 'Información e idioma', output: 'Búsqueda' },
  'pt-BR': { extras: 'EXTRAS', name: 'Português (Brasil)', language: 'Idioma', info: 'Informações e idioma', output: 'Busca' },
  ja: { extras: 'その他', name: '日本語', language: '言語', info: '説明と言語', output: '検索文字列' },
  ko: { extras: '기타', name: '한국어', language: '언어', info: '설명 및 언어', output: '검색 문자열' },
  'zh-Hant': { extras: '更多', name: '繁體中文', language: '語言', info: '說明與語言', output: '搜尋字串' },
  th: { extras: 'เพิ่มเติม', name: 'ไทย', language: 'ภาษา', info: 'ข้อมูลและภาษา', output: 'ข้อความค้นหา' },
  tr: { extras: 'EKLER', name: 'Türkçe', language: 'Dil', info: 'Bilgi ve dil', output: 'Arama metni' },
  hi: { extras: 'अतिरिक्त', name: 'हिन्दी', language: 'भाषा', info: 'जानकारी और भाषा', output: 'खोज टेक्स्ट' },
  id: { extras: 'EKSTRA', name: 'Bahasa Indonesia', language: 'Bahasa', info: 'Informasi dan bahasa', output: 'Teks pencarian' },
};

// Display wording follows the localized GO Pokédex and Wild Area event text.
// Search tokens are intentionally separate from these names.
const POKEMON_NAME_FORMATS = {
  en: { alola: 'Alolan {name}', galar: 'Galarian {name}', jacket: '{name} wearing a modern jacket' },
  de: { alola: 'Alola-{name}', galar: 'Galar-{name}', jacket: '{name} mit modischer Jacke' },
  fr: { alola: '{name} d’Alola', galar: '{name} de Galar', jacket: '{name} portant une veste moderne' },
  it: { alola: '{name} di Alola', galar: '{name} di Galar', jacket: '{name} con giacca moderna' },
  es: { alola: '{name} de Alola', galar: '{name} de Galar', jacket: '{name} con chaqueta moderna' },
  'es-419': { alola: '{name} de Alola', galar: '{name} de Galar', jacket: '{name} con chamarra moderna' },
  'pt-BR': { alola: '{name} de Alola', galar: '{name} de Galar', jacket: '{name} com uma jaqueta moderna' },
  ja: { alola: '{name}（アローラのすがた）', galar: '{name}（ガラルのすがた）', jacket: 'ジャケットを身にまとった{name}' },
  ko: { alola: '{name}(알로라의 모습)', galar: '{name}(가라르의 모습)', jacket: '재킷을 두른 {name}' },
  'zh-Hant': { alola: '阿羅拉{name}', galar: '伽勒爾{name}', jacket: '穿著夾克的{name}' },
  th: { alola: '{name} (ร่างอโลลา)', galar: '{name} (ร่างกาลาร์)', jacket: '{name}สวมเสื้อแจ็กเก็ต' },
  tr: { alola: 'Alolalı {name}', galar: 'Galarlı {name}', jacket: 'Modern montlu {name}' },
  hi: { alola: 'अलोला {name}', galar: 'गलार {name}', jacket: 'जैकेट पहने {name}' },
  id: { alola: 'Alolan {name}', galar: 'Galarian {name}', jacket: '{name} berjaket modern' },
};

const EXTRA_UI = {
  fr: {
    title: 'IMPOSANTS', pageTitle: 'Générateur de recherche de Pokémon imposants', infoBtn: 'INFOS', backBtn: 'RETOUR', copyError: 'Échec de la copie',
    infoText: {
      usage: 'UTILISATION', usageContent: 'Choisissez la même langue que dans Pokémon GO. Appuyez sur le grand bouton ou copiez le texte de recherche, puis collez-le dans la recherche de votre stockage Pokémon. Vous pouvez attribuer une étiquette aux Pokémon trouvés.',
      limitations: 'PRINCIPE', limitationsContent: 'Pokémon GO ne propose pas de recherche directe des Pokémon imposants. Cette recherche combine espèce, forme et âge de capture. Les parenthèses et les conditions imbriquées ne sont pas prises en charge.',
      details: 'DÉTAILS', cnf: 'Conditions combinées', cnfContent: 'La virgule signifie OU, & signifie ET et ! exclut un terme. Chaque condition de forme ou de date ne concerne que son espèce. Les autres filtres concernent tous les résultats.',
      autoAge: 'Âge automatique', autoAgeContent: 'Les plages de jours sont recalculées à partir des dates des événements, selon la date UTC.',
      remarks: 'REMARQUES', precision: 'Précision', precisionContent: 'Vérifiez les résultats : certains Pokémon ordinaires peuvent aussi correspondre aux critères.', excluded: 'Exclusions', excludedContent: 'Les Pokémon échangés sont exclus. La recherche exige au moins 1 500 PC, une taille XL ou XXL et une évaluation de 3 ou 4 étoiles.',
      eventIntel: 'ÉVÉNEMENTS', event2024: 'Terres Sauvages · 23–24/11/2024', event2025: 'Terres Sauvages · 15–16/11/2025', event2026: 'Terres Sauvages mondiales · 14–15/11/2026', event2026InPerson: 'Terres Sauvages · Sendai / Mexico · 6–8/11/2026', event2026Shared: 'Comprend aussi les Pokémon de 2026 ci-dessus.', event2026Locations: '#131 : Sendai uniquement. #701 : Mexico uniquement.'
    }
  },
  it: {
    title: 'FORMIDABILI', pageTitle: 'Generatore di ricerca dei Pokémon formidabili', infoBtn: 'INFO', backBtn: 'INDIETRO', copyError: 'Copia non riuscita',
    infoText: {
      usage: 'UTILIZZO', usageContent: 'Scegli la stessa lingua di Pokémon GO. Premi il pulsante grande oppure copia il testo di ricerca e incollalo nella ricerca del tuo spazio Pokémon. Puoi assegnare un tag ai Pokémon trovati.',
      limitations: 'CRITERI', limitationsContent: 'Pokémon GO non offre una ricerca diretta dei Pokémon formidabili. La ricerca combina specie, forma e giorni dalla cattura. Non supporta parentesi o condizioni annidate.',
      details: 'DETTAGLI', cnf: 'Condizioni combinate', cnfContent: 'La virgola indica O, & indica E e ! esclude un termine. Le condizioni di forma e data si applicano alla rispettiva specie; gli altri filtri a tutti i risultati.',
      autoAge: 'Età automatica', autoAgeContent: 'Gli intervalli vengono ricalcolati dalle date degli eventi usando la data UTC.',
      remarks: 'NOTE', precision: 'Precisione', precisionContent: 'Controlla i risultati: anche alcuni Pokémon normali possono soddisfare i criteri.', excluded: 'Esclusioni', excludedContent: 'I Pokémon scambiati sono esclusi. Sono richiesti almeno 1500 PL, dimensioni XL o XXL e una valutazione di 3 o 4 stelle.',
      eventIntel: 'EVENTI', event2024: 'Terre Selvagge · 23–24/11/2024', event2025: 'Terre Selvagge · 15–16/11/2025', event2026: 'Terre Selvagge globali · 14–15/11/2026', event2026InPerson: 'Terre Selvagge · Sendai / Città del Messico · 6–8/11/2026', event2026Shared: 'Include anche i Pokémon del 2026 elencati sopra.', event2026Locations: '#131: solo Sendai. #701: solo Città del Messico.'
    }
  },
  es: {
    title: 'FORMIDABLES', pageTitle: 'Generador de búsqueda de Pokémon formidables', infoBtn: 'INFO', backBtn: 'VOLVER', copyError: 'Error al copiar',
    infoText: {
      usage: 'USO', usageContent: 'Elige el mismo idioma que en Pokémon GO. Pulsa el botón grande o copia el texto de búsqueda y pégalo en la búsqueda de tu almacenamiento Pokémon. Puedes asignar una etiqueta a los Pokémon encontrados.',
      limitations: 'CRITERIOS', limitationsContent: 'Pokémon GO no ofrece una búsqueda directa de Pokémon formidables. La búsqueda combina especie, forma y antigüedad de captura. No admite paréntesis ni condiciones anidadas.',
      details: 'DETALLES', cnf: 'Condiciones combinadas', cnfContent: 'La coma significa O, & significa Y y ! excluye un término. Las condiciones de forma y fecha se aplican a su especie; los demás filtros, a todos los resultados.',
      autoAge: 'Antigüedad automática', autoAgeContent: 'Los intervalos se recalculan a partir de las fechas de los eventos usando la fecha UTC.',
      remarks: 'NOTAS', precision: 'Precisión', precisionContent: 'Revisa los resultados: algunos Pokémon normales también pueden cumplir los criterios.', excluded: 'Exclusiones', excludedContent: 'Se excluyen los Pokémon intercambiados. Se requieren al menos 1500 PC, tamaño XL o XXL y una valoración de 3 o 4 estrellas.',
      eventIntel: 'EVENTOS', event2024: 'Área Silvestre · 23–24/11/2024', event2025: 'Área Silvestre · 15–16/11/2025', event2026: 'Área Silvestre global · 14–15/11/2026', event2026InPerson: 'Área Silvestre · Sendai / Ciudad de México · 6–8/11/2026', event2026Shared: 'Incluye también los Pokémon de 2026 indicados arriba.', event2026Locations: '#131: solo Sendai. #701: solo Ciudad de México.'
    }
  },
  'pt-BR': {
    title: 'INCRÍVEIS', pageTitle: 'Gerador de busca de Pokémon incríveis', infoBtn: 'INFO', backBtn: 'VOLTAR', copyError: 'Falha ao copiar',
    infoText: {
      usage: 'COMO USAR', usageContent: 'Escolha o mesmo idioma do Pokémon GO. Toque no botão grande ou copie o texto de busca e cole na busca do seu armazenamento Pokémon. Você pode atribuir uma etiqueta aos Pokémon encontrados.',
      limitations: 'CRITÉRIOS', limitationsContent: 'O Pokémon GO não oferece uma busca direta por Pokémon incríveis. A busca combina espécie, forma e tempo desde a captura. Parênteses e condições aninhadas não são aceitos.',
      details: 'DETALHES', cnf: 'Condições combinadas', cnfContent: 'A vírgula significa OU, & significa E e ! exclui um termo. Condições de forma e data se aplicam à respectiva espécie; os outros filtros se aplicam a todos os resultados.',
      autoAge: 'Idade automática', autoAgeContent: 'Os intervalos são recalculados a partir das datas dos eventos usando a data UTC.',
      remarks: 'OBSERVAÇÕES', precision: 'Precisão', precisionContent: 'Confira os resultados: alguns Pokémon comuns também podem atender aos critérios.', excluded: 'Exclusões', excludedContent: 'Pokémon trocados são excluídos. São necessários pelo menos 1500 PC, tamanho XL ou XXL e avaliação de 3 ou 4 estrelas.',
      eventIntel: 'EVENTOS', event2024: 'Área Selvagem · 23–24/11/2024', event2025: 'Área Selvagem · 15–16/11/2025', event2026: 'Área Selvagem global · 14–15/11/2026', event2026InPerson: 'Área Selvagem · Sendai / Cidade do México · 6–8/11/2026', event2026Shared: 'Também inclui os Pokémon de 2026 listados acima.', event2026Locations: '#131: somente Sendai. #701: somente Cidade do México.'
    }
  },
  ja: {
    title: 'つよい', pageTitle: 'つよいポケモン検索文字列ジェネレーター', infoBtn: '説明', backBtn: '戻る', copyError: 'コピーできませんでした',
    infoText: {
      usage: '使い方', usageContent: 'Pokémon GOと同じ言語を選んでください。大きなボタンを押すか検索文字列をコピーし、ポケモンボックスの検索欄に貼り付けます。見つかったポケモンにタグを付けると便利です。',
      limitations: '検索の仕組み', limitationsContent: 'つよいポケモンを直接検索するキーワードはありません。種類、すがた、捕まえてからの日数を組み合わせて検索します。括弧や入れ子の条件は使えません。',
      details: '詳細', cnf: '条件の組み合わせ', cnfContent: 'コンマは「または」、&は「かつ」、!は除外を表します。すがたと日付の条件は対応する種類にのみ適用され、共通フィルターはすべての結果に適用されます。',
      autoAge: '日数の自動更新', autoAgeContent: 'イベントの日付と現在のUTC日付から日数を計算します。',
      remarks: '注意事項', precision: '検索の精度', precisionContent: '通常のポケモンも条件に合う場合があります。検索結果を確認してください。', excluded: '対象外・共通条件', excludedContent: '交換したポケモンは除外します。CP1500以上、サイズXLまたはXXL、評価3つ星または4つ星が条件です。',
      eventIntel: 'イベント', event2024: 'ワイルドエリア · 2024年11月23～24日', event2025: 'ワイルドエリア · 2025年11月15～16日', event2026: 'ワイルドエリア：グローバル · 2026年11月14～15日', event2026InPerson: 'ワイルドエリア：仙台／メキシコシティ · 2026年11月6～8日', event2026Shared: '上記の2026年のポケモンも含みます。', event2026Locations: '#131：仙台のみ。#701：メキシコシティのみ。'
    }
  },
  ko: {
    title: '강한', pageTitle: '강한 포켓몬 검색 문자열 생성기', infoBtn: '설명', backBtn: '뒤로', copyError: '복사 실패',
    infoText: {
      usage: '사용 방법', usageContent: 'Pokémon GO와 같은 언어를 선택하세요. 큰 버튼을 누르거나 검색 문자열을 복사한 다음 포켓몬 박스의 검색창에 붙여 넣으세요. 찾은 포켓몬에 태그를 지정하면 편리합니다.',
      limitations: '검색 원리', limitationsContent: '강한 포켓몬을 직접 검색하는 키워드는 없습니다. 종류, 모습, 잡은 뒤 지난 일수를 조합합니다. 괄호나 중첩 조건은 지원되지 않습니다.',
      details: '세부 정보', cnf: '조건 조합', cnfContent: '쉼표는 또는, &는 그리고, !는 제외를 뜻합니다. 모습과 날짜 조건은 해당 종류에만 적용되고 공통 필터는 모든 결과에 적용됩니다.',
      autoAge: '일수 자동 계산', autoAgeContent: '이벤트 날짜와 현재 UTC 날짜를 기준으로 일수를 다시 계산합니다.',
      remarks: '참고', precision: '정확도', precisionContent: '일반 포켓몬도 조건에 맞을 수 있으므로 검색 결과를 확인하세요.', excluded: '제외 및 공통 조건', excludedContent: '교환한 포켓몬은 제외합니다. CP 1500 이상, XL 또는 XXL 크기, 별 3개 또는 4개 평가가 필요합니다.',
      eventIntel: '이벤트', event2024: '와일드 에리어 · 2024년 11월 23~24일', event2025: '와일드 에리어 · 2025년 11월 15~16일', event2026: '와일드 에리어: 글로벌 · 2026년 11월 14~15일', event2026InPerson: '와일드 에리어: 센다이 / 멕시코시티 · 2026년 11월 6~8일', event2026Shared: '위에 나열된 2026년 포켓몬도 포함됩니다.', event2026Locations: '#131: 센다이 한정. #701: 멕시코시티 한정.'
    }
  },
  'zh-Hant': {
    title: '強大', pageTitle: '強大寶可夢搜尋字串產生器', infoBtn: '說明', backBtn: '返回', copyError: '複製失敗',
    infoText: {
      usage: '使用方法', usageContent: '請選擇與Pokémon GO相同的語言。按下大按鈕或複製搜尋字串，再貼到寶可夢盒子的搜尋欄。可以為找到的寶可夢加上標籤，方便日後尋找。',
      limitations: '搜尋原理', limitationsContent: '遊戲沒有直接搜尋強大寶可夢的關鍵字。本搜尋結合種類、形態及捕獲天數。遊戲不支援括號或巢狀條件。',
      details: '詳細資訊', cnf: '組合條件', cnfContent: '逗號代表「或」，&代表「且」，!代表排除。形態和日期條件只適用於對應種類，共同條件則適用於所有結果。',
      autoAge: '自動計算天數', autoAgeContent: '根據活動日期與目前的UTC日期重新計算天數範圍。',
      remarks: '注意事項', precision: '準確度', precisionContent: '一般寶可夢也可能符合條件，請確認搜尋結果。', excluded: '排除與共同條件', excludedContent: '排除交換取得的寶可夢。需要CP至少1500、體型XL或XXL，以及3星或4星評價。',
      eventIntel: '活動資訊', event2024: '曠野地帶 · 2024年11月23～24日', event2025: '曠野地帶 · 2025年11月15～16日', event2026: '曠野地帶：全球 · 2026年11月14～15日', event2026InPerson: '曠野地帶：仙台／墨西哥城 · 2026年11月6～8日', event2026Shared: '也包含上方列出的2026年寶可夢。', event2026Locations: '#131：僅限仙台。#701：僅限墨西哥城。'
    }
  },
  th: {
    title: 'ทรงพลัง', pageTitle: 'ตัวสร้างข้อความค้นหาโปเกมอนทรงพลัง', infoBtn: 'ข้อมูล', backBtn: 'กลับ', copyError: 'คัดลอกไม่สำเร็จ',
    infoText: {
      usage: 'วิธีใช้', usageContent: 'เลือกภาษาเดียวกับใน Pokémon GO กดปุ่มใหญ่หรือคัดลอกข้อความค้นหา แล้ววางในช่องค้นหาของกล่องโปเกมอน คุณสามารถติดแท็กโปเกมอนที่พบเพื่อให้ค้นหาได้ง่ายขึ้น',
      limitations: 'หลักการ', limitationsContent: 'เกมไม่มีคำค้นหาโปเกมอนทรงพลังโดยตรง จึงใช้ชนิด ร่าง และจำนวนวันหลังจับร่วมกัน เกมไม่รองรับวงเล็บหรือเงื่อนไขซ้อนกัน',
      details: 'รายละเอียด', cnf: 'การรวมเงื่อนไข', cnfContent: 'เครื่องหมายจุลภาคหมายถึง หรือ เครื่องหมาย & หมายถึง และ ส่วน ! ใช้ตัดออก เงื่อนไขร่างและวันที่ใช้กับชนิดที่เกี่ยวข้อง ส่วนเงื่อนไขทั่วไปใช้กับผลลัพธ์ทั้งหมด',
      autoAge: 'คำนวณวันอัตโนมัติ', autoAgeContent: 'คำนวณช่วงวันใหม่จากวันที่กิจกรรมและวันที่ปัจจุบันตามเวลา UTC',
      remarks: 'หมายเหตุ', precision: 'ความแม่นยำ', precisionContent: 'โปรดตรวจสอบผลลัพธ์ เพราะโปเกมอนทั่วไปบางตัวอาจตรงตามเงื่อนไขเช่นกัน', excluded: 'ข้อยกเว้นและเงื่อนไข', excludedContent: 'ไม่รวมโปเกมอนที่ได้จากการแลกเปลี่ยน ต้องมี CP อย่างน้อย 1500 ขนาด XL หรือ XXL และคะแนนประเมิน 3 หรือ 4 ดาว',
      eventIntel: 'กิจกรรม', event2024: 'Wild Area · 23–24/11/2024', event2025: 'Wild Area · 15–16/11/2025', event2026: 'Wild Area ทั่วโลก · 14–15/11/2026', event2026InPerson: 'Wild Area เซ็นได / เม็กซิโกซิตี · 6–8/11/2026', event2026Shared: 'รวมโปเกมอนปี 2026 ที่ระบุไว้ด้านบนด้วย', event2026Locations: '#131: เฉพาะเซ็นได #701: เฉพาะเม็กซิโกซิตี'
    }
  },
  tr: {
    title: 'MUAZZAM', pageTitle: 'Muazzam Pokémon arama metni oluşturucu', infoBtn: 'BİLGİ', backBtn: 'GERİ', copyError: 'Kopyalanamadı',
    infoText: {
      usage: 'KULLANIM', usageContent: 'Pokémon GO ile aynı dili seçin. Büyük düğmeye basın veya arama metnini kopyalayıp Pokémon deponuzdaki arama alanına yapıştırın. Bulunan Pokémon’ları kolayca bulmak için etiketleyebilirsiniz.',
      limitations: 'YÖNTEM', limitationsContent: 'Pokémon GO, muazzam Pokémon’lar için doğrudan bir arama sözcüğü sunmaz. Arama; türü, formu ve yakalamadan sonra geçen günleri birleştirir. Parantez ve iç içe koşullar desteklenmez.',
      details: 'AYRINTILAR', cnf: 'Birleşik koşullar', cnfContent: 'Virgül VEYA, & VE anlamına gelir; ! bir terimi hariç tutar. Form ve tarih koşulları ilgili türe, ortak filtreler ise tüm sonuçlara uygulanır.',
      autoAge: 'Otomatik yaş filtresi', autoAgeContent: 'Gün aralıkları, etkinlik tarihleri ve güncel UTC tarihine göre yeniden hesaplanır.',
      remarks: 'NOTLAR', precision: 'Doğruluk', precisionContent: 'Bazı normal Pokémon’lar da koşulları sağlayabilir. Sonuçları kontrol edin.', excluded: 'Hariç tutulanlar', excludedContent: 'Takaslanan Pokémon’lar hariç tutulur. En az 1500 DG, XL veya XXL boyut ve 3 ya da 4 yıldız değerlendirme gerekir.',
      eventIntel: 'ETKİNLİKLER', event2024: 'Vahşi Bölge · 23–24/11/2024', event2025: 'Vahşi Bölge · 15–16/11/2025', event2026: 'Vahşi Bölge: Küresel · 14–15/11/2026', event2026InPerson: 'Vahşi Bölge: Sendai / Meksiko · 6–8/11/2026', event2026Shared: 'Yukarıdaki 2026 Pokémon’larını da içerir.', event2026Locations: '#131: yalnızca Sendai. #701: yalnızca Meksiko.'
    }
  },
  hi: {
    title: 'शक्तिशाली', pageTitle: 'शक्तिशाली पोकेमॉन खोज टेक्स्ट जनरेटर', infoBtn: 'जानकारी', backBtn: 'वापस', copyError: 'कॉपी नहीं हुआ',
    infoText: {
      usage: 'इस्तेमाल', usageContent: 'Pokémon GO वाली भाषा चुनें। बड़ा बटन दबाएँ या खोज टेक्स्ट कॉपी करके अपने पोकेमॉन स्टोरेज की खोज पट्टी में पेस्ट करें। मिले हुए पोकेमॉन को टैग देने से उन्हें बाद में ढूँढना आसान होगा।',
      limitations: 'तरीका', limitationsContent: 'गेम में शक्तिशाली पोकेमॉन के लिए सीधा खोज शब्द नहीं है। यह खोज प्रजाति, रूप और पकड़े जाने के बाद बीते दिनों को जोड़ती है। कोष्ठक और नेस्ट की गई शर्तें समर्थित नहीं हैं।',
      details: 'विवरण', cnf: 'मिली हुई शर्तें', cnfContent: 'कॉमा का अर्थ या, & का अर्थ और, तथा ! का अर्थ बाहर रखना है। रूप और तारीख की शर्तें संबंधित प्रजाति पर लागू होती हैं। बाकी फ़िल्टर सभी परिणामों पर लागू होते हैं।',
      autoAge: 'दिनों की स्वचालित गणना', autoAgeContent: 'इवेंट की तारीखों और वर्तमान UTC तारीख से दिनों की सीमा दोबारा निकाली जाती है।',
      remarks: 'ध्यान दें', precision: 'सटीकता', precisionContent: 'कुछ सामान्य पोकेमॉन भी शर्तों से मेल खा सकते हैं। परिणामों की जाँच करें।', excluded: 'बाहर रखे गए पोकेमॉन', excludedContent: 'ट्रेड किये गए पोकेमॉन शामिल नहीं होते। कम से कम 1500 CP, XL या XXL आकार और 3 या 4 स्टार मूल्यांकन ज़रूरी है।',
      eventIntel: 'इवेंट', event2024: 'वाइल्ड एरिया · 23–24/11/2024', event2025: 'वाइल्ड एरिया · 15–16/11/2025', event2026: 'वाइल्ड एरिया: ग्लोबल · 14–15/11/2026', event2026InPerson: 'वाइल्ड एरिया: सेंदाई / मेक्सिको सिटी · 6–8/11/2026', event2026Shared: 'ऊपर दिए गए 2026 के पोकेमॉन भी शामिल हैं।', event2026Locations: '#131: केवल सेंदाई। #701: केवल मेक्सिको सिटी।'
    }
  },
  id: {
    title: 'TANGGUH', pageTitle: 'Pembuat teks pencarian Pokémon tangguh', infoBtn: 'INFO', backBtn: 'KEMBALI', copyError: 'Gagal menyalin',
    infoText: {
      usage: 'CARA PAKAI', usageContent: 'Pilih bahasa yang sama dengan Pokémon GO. Tekan tombol besar atau salin teks pencarian, lalu tempelkan ke kolom pencarian penyimpanan Pokémon. Berikan tag pada Pokémon yang ditemukan agar mudah dicari lagi.',
      limitations: 'CARA KERJA', limitationsContent: 'Pokémon GO tidak memiliki kata kunci langsung untuk Pokémon tangguh. Pencarian ini menggabungkan spesies, wujud, dan jumlah hari sejak ditangkap. Tanda kurung dan kondisi bertingkat tidak didukung.',
      details: 'DETAIL', cnf: 'Gabungan kondisi', cnfContent: 'Koma berarti ATAU, & berarti DAN, dan ! mengecualikan istilah. Kondisi wujud dan tanggal berlaku untuk spesies terkait; filter umum berlaku untuk semua hasil.',
      autoAge: 'Usia otomatis', autoAgeContent: 'Rentang hari dihitung ulang berdasarkan tanggal acara dan tanggal UTC saat ini.',
      remarks: 'CATATAN', precision: 'Ketepatan', precisionContent: 'Periksa hasilnya: beberapa Pokémon biasa juga dapat memenuhi kriteria.', excluded: 'Pengecualian', excludedContent: 'Pokémon hasil pertukaran tidak disertakan. Diperlukan CP minimal 1500, ukuran XL atau XXL, serta penilaian 3 atau 4 bintang.',
      eventIntel: 'ACARA', event2024: 'Wild Area · 23–24/11/2024', event2025: 'Wild Area · 15–16/11/2025', event2026: 'Wild Area Global · 14–15/11/2026', event2026InPerson: 'Wild Area Sendai / Mexico City · 6–8/11/2026', event2026Shared: 'Juga mencakup Pokémon 2026 yang tercantum di atas.', event2026Locations: '#131: khusus Sendai. #701: khusus Mexico City.'
    }
  }
};
// These UI phrases are shared deliberately; game vocabulary and names remain separate.
EXTRA_UI['es-419'] = {
  ...EXTRA_UI.es,
  infoText: { ...EXTRA_UI.es.infoText, usageContent: 'Elige el mismo idioma que en Pokémon GO. Toca el botón grande o copia el texto de búsqueda y pégalo en la búsqueda de tu almacenamiento Pokémon. Puedes ponerles una etiqueta a los Pokémon que encuentres.' }
};

function resolveLocale(tag) {
  const normalized = String(tag || '').replaceAll('_', '-').toLowerCase();
  const exact = Object.keys(LOCALE_META).find(locale => locale.toLowerCase() === normalized);
  if(exact) return exact;
  if(normalized === 'zh' || /^zh-(hant|tw|hk|mo)(-|$)/.test(normalized)) return 'zh-Hant';
  if(normalized.startsWith('zh-')) return null; // Do not silently map Simplified to Traditional.
  const base = normalized.split('-')[0];
  if(base === 'pt') return 'pt-BR';
  if(base === 'es') return normalized === 'es-es' ? 'es' : 'es-419';
  return Object.hasOwn(LOCALE_META, base) ? base : null;
}
