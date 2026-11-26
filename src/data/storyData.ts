export interface StorySegment {
  id: string;
  chapterId: string;
  order: number;
  title: string;
  emotionLabel: string;
  pacingLabel: string;
  stylePrompt: string;
  femaleStylePrompt: string;
  paragraphs: string[];
}

export interface StoryChapter {
  id: string;
  roman: string;
  numberLabel: string;
  title: string;
  subtitle: string;
  moodSummary: string;
  coverImage: string;
  coverAlt: string;
  coverCaption: string;
}

export interface VoiceOption {
  id: 'Charon' | 'Fenrir' | 'Puck' | 'Kore' | 'Zephyr';
  name: string;
  role: 'male' | 'female';
  description: string;
}

export interface ProsodyPreset {
  id: string;
  label: string;
  emotionLabel: string;
  pacingLabel: string;
  stylePrompt: string;
  femaleStylePrompt: string;
}

export const VOICE_OPTIONS: VoiceOption[] = [
  {
    id: 'Charon',
    name: 'Charon · Trầm ấm kể chuyện',
    role: 'male',
    description: 'Giọng nam trầm dày, sâu lắng, hợp đọc truyện đêm khuya và cao trào bi kịch.',
  },
  {
    id: 'Fenrir',
    name: 'Fenrir · Chững chạc, dứt khoát',
    role: 'male',
    description: 'Giọng nam chắc khỏe, giàu nội lực, hợp những hồi chiến tranh và hành trình khắc nghiệt.',
  },
  {
    id: 'Puck',
    name: 'Puck · Tự nhiên, gần gũi',
    role: 'male',
    description: 'Giọng trẻ trung linh hoạt, hợp đối thoại đời thường câu lạc bộ sinh viên.',
  },
  {
    id: 'Kore',
    name: 'Kore · Dịu dàng, giàu cảm xúc',
    role: 'female',
    description: 'Giọng nữ mềm mại, trầm lắng và dễ rung cảm cho nhân vật Thục Anh hoặc toàn truyện.',
  },
  {
    id: 'Zephyr',
    name: 'Zephyr · Trong trẻo, tinh tế',
    role: 'female',
    description: 'Giọng nữ thanh thoát, nhẹ nhàng, tạo độ tương phản rõ nét khi kể truyện buồn.',
  },
];

export const PROSODY_PRESETS: ProsodyPreset[] = [
  {
    id: 'warm-nostalgia',
    label: 'Ấm áp, hoài niệm',
    emotionLabel: 'Ấm áp · Đời thường',
    pacingLabel: 'Nhịp tự nhiên, nhẹ nhàng',
    stylePrompt:
      'Warm Vietnamese audiobook storyteller, nostalgic April afternoon mood, relaxed conversational pacing, gentle smiles in dialogue, natural breathing pauses.',
    femaleStylePrompt:
      'Young Vietnamese woman, slightly blunt yet quietly fond tone, calm understated delivery with subtle warmth.',
  },
  {
    id: 'tender-whisper',
    label: 'Dịu dàng, thủ thỉ',
    emotionLabel: 'Dịu dàng · Lãng mạn',
    pacingLabel: 'Nhịp chậm, lắng sâu',
    stylePrompt:
      'Intimate late-night Vietnamese storyteller, soft tender cadence, unhurried pauses evoking sea wind at night, hushed sincerity and quiet longing.',
    femaleStylePrompt:
      'Soft, vulnerable young Vietnamese woman speaking quietly by the ocean at night, delicate emotional warmth.',
  },
  {
    id: 'urgent-chaos',
    label: 'Gấp gáp, nghẹt thở',
    emotionLabel: 'Căng thẳng · Hoảng loạn',
    pacingLabel: 'Nhịp dồn dập, ngắt gấp',
    stylePrompt:
      'Dramatic Vietnamese audio-drama narrator, tense breathless urgency, accelerated pacing during crisis, sharp contrast before sudden shocked silence.',
    femaleStylePrompt:
      'Frightened young Vietnamese woman on a breaking phone call, trembling voice barely holding back panic and tears.',
  },
  {
    id: 'grief-lullaby',
    label: 'Trầm buồn, nghẹn ngào',
    emotionLabel: 'Trầm buồn · Day dứt',
    pacingLabel: 'Nhịp rất chậm, nặng trĩu',
    stylePrompt:
      'Deeply melancholic Vietnamese literary narrator, slow heavy cadence, quiet aching pauses, understated grief and solemn stillness.',
    femaleStylePrompt:
      'Exhausted, heartbroken young Vietnamese woman fighting back sobs, fragile hoarse softness.',
  },
  {
    id: 'stoic-resolve',
    label: 'Chai sạn, kiên định',
    emotionLabel: 'Lạnh lẽo · Cố chấp',
    pacingLabel: 'Nhịp chắc, trầm đục',
    stylePrompt:
      'Stoic weathered Vietnamese storyteller, low controlled voice carrying suppressed pain, deliberate resolute cadence through bleak wasteland scenes.',
    femaleStylePrompt:
      'Quiet, weary Vietnamese female voice, restrained yet aching underneath.',
  },
  {
    id: 'devastating-climax',
    label: 'Cao trào bi thương',
    emotionLabel: 'Vỡ òa · Tuyệt vọng',
    pacingLabel: 'Cao trào rồi lắng lặng',
    stylePrompt:
      'Master Vietnamese audio-drama narrator at an emotional breaking point: raw desperate urgency cracking into heartbroken sobbing restraint, then settling into haunting, peaceful finality.',
    femaleStylePrompt:
      'Barely audible fading whisper of a dying young woman, trembling, fragile, lingering pause.',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'hoi-1',
    roman: 'I',
    numberLabel: '01',
    title: 'Nắng Tháng Tư',
    subtitle: 'Phòng sinh hoạt câu lạc bộ & dòng code thứ bốn mươi hai',
    moodSummary: 'Ấm áp, đời thường, đối thoại tung hứng tự nhiên giữa nhóm bạn đại học.',
    coverImage: '/src/assets/images/story_club_april_1795661628821.jpg',
    coverAlt: 'Phòng sinh hoạt câu lạc bộ tràn nắng mật ong tháng Tư với laptop mở code và ly cà phê sữa đá',
    coverCaption: 'Nắng chiều ngả màu mật ong — sự ồn ào tầm thường mà chẳng ai ngờ lại xa xỉ nhất đời người.',
  },
  {
    id: 'hoi-2',
    roman: 'II',
    numberLabel: '02',
    title: 'Bến Đá Long Hải',
    subtitle: 'Đêm gió biển và lời hẹn bâng quơ tuổi hai mươi',
    moodSummary: 'Dịu dàng, thủ thỉ, khoảng lặng sâu trên bến đá cũ ngoài khơi.',
    coverImage: '/src/assets/images/story_longhai_pier_1795661629979.jpg',
    coverAlt: 'Bến đá cũ Long Hải vươn ra biển đêm tĩnh lặng bên trụ neo sắt hoen gỉ dưới bầu trời sao',
    coverCaption: 'Em cứ ngồi đó, kiểu gì anh cũng lết tới cho bằng được.',
  },
  {
    id: 'hoi-3',
    roman: 'III',
    numberLabel: '03',
    title: 'Màn Sương Xám & Cuộc Gọi Cuối',
    subtitle: 'Dịch Xám, lệnh phong tỏa và ánh chớp trắng xanh phía Nam',
    moodSummary: 'Chuyển giọng đột ngột từ căng thẳng sang hoảng loạn, gấp gáp rồi chết lặng bàng hoàng.',
    coverImage: '/src/assets/images/story_ash_winter_1795661630517.jpg',
    coverAlt: 'Bầu trời xám chì nặng nề phủ bụi tro xuống mặt biển tối đen',
    coverCaption: 'Không một tiếng bíp báo ngắt máy, chỉ còn sự im lặng tuyệt đối giữa mưa tro.',
  },
  {
    id: 'hoi-4',
    roman: 'IV',
    numberLabel: '04',
    title: 'Tro Tàn Trạm Xăng',
    subtitle: 'Mùa đông hạt nhân và khúc hát ru cuối cùng cho Gia',
    moodSummary: 'Trầm lắng, kiệt quệ, xen chút cười gượng xót xa trước khi vỡ òa trong tĩnh lặng.',
    coverImage: '/src/assets/images/story_ash_winter_1795661630517.jpg',
    coverAlt: 'Khung cảnh mùa đông tro xám hoang lạnh dẫn về phía biển',
    coverCaption: 'Hát cái gì đi con nhỏ kia… ở đây im quá…',
  },
  {
    id: 'hoi-5',
    roman: 'V',
    numberLabel: '05',
    title: 'Bốn Mươi Cây Số Về Biển',
    subtitle: 'Sợi dây buộc tóc màu xanh nhạt và những người ở lại phía sau',
    moodSummary: 'Giọng trầm đục, chai sạn, nén chặt mất mát qua từng cái tên rụng rơi.',
    coverImage: '/src/assets/images/story_ash_winter_1795661630517.jpg',
    coverAlt: 'Sợi dây buộc tóc màu xanh nhạt bạc màu đặt trên bến đá xám tro gần trụ neo gỉ',
    coverCaption: 'Dũng không có hy vọng. Anh chỉ còn một phép tính duy nhất: khoảng cách tới bến đá cũ.',
  },
  {
    id: 'hoi-6',
    roman: 'VI',
    numberLabel: '06',
    title: 'Lời Hứa Lỡ Nhịp',
    subtitle: 'Bên trụ neo hoen gỉ giữa biển đen không còn sóng lớn',
    moodSummary: 'Rất chậm, mong manh, thầm thì đứt quãng như hơi thở sắp cạn.',
    coverImage: '/src/assets/images/story_ash_winter_1795661630517.jpg',
    coverAlt: 'Bến đá cũ Long Hải hoang tàn dưới trời xám chì và sợi dây buộc tóc màu xanh nhạt',
    coverCaption: 'Nói kiểu gì cũng tới mà… Em tới trước rồi này… Sao lâu vậy…',
  },
  {
    id: 'hoi-7',
    roman: 'VII',
    numberLabel: '07',
    title: 'Lần Này Không Lạc Nữa',
    subtitle: 'Chậm chưa đầy hai mươi phút và vầng sáng trắng xóa trên đường chân trời',
    moodSummary: 'Bùng nổ tuyệt vọng, nức nở nghẹn đặc, rồi khép lại bằng sự thanh thản ám ảnh.',
    coverImage: '/src/assets/images/story_longhai_pier_1795661629979.jpg',
    coverAlt: 'Bến đá cũ hướng ra chân trời biển đêm tĩnh mịch',
    coverCaption: 'Không sao rồi. Anh ở đây rồi. Lần này không lạc nữa đâu.',
  },
];

export const INITIAL_STORY_SEGMENTS: StorySegment[] = [
  // HỒI I
  {
    id: 'h1-s1',
    chapterId: 'hoi-1',
    order: 1,
    title: 'Phòng máy tháng Tư & dòng bốn mươi hai',
    emotionLabel: 'Ấm áp · Đời thường',
    pacingLabel: 'Nhịp chậm rãi, tự nhiên',
    stylePrompt:
      'Vietnamese literary audiobook narrator. Begin gently and warmly, evoking a quiet sunny April afternoon in a university club room. Lazy, affectionate amusement on Dũng’s line, crisp understated cadence on Thục Anh’s short reply.',
    femaleStylePrompt:
      'Young Vietnamese woman (Thục Anh), concise deadpan delivery with quiet focus, slightly curt on the surface without real anger.',
    paragraphs: [
      'Tiếng điều hòa cũ trong phòng sinh hoạt câu lạc bộ rì rì đều đặn, phả ra thứ hơi lạnh ngai ngái mùi bụi lọc lẫn cà phê sữa đá tan nước. Nắng tháng Tư ngoài hành lang gắt đến mức hắt qua khung cửa kính cũng làm mặt bàn nhựa nóng ran.',
      'Nguyễn Trần Thục Anh ngồi khoanh chân trên ghế, hai vai hơi khom về phía màn hình laptop. Cửa sổ code mở chi chít dòng lệnh, bên cạnh là file slide báo cáo học thuật còn dang dở. Môi em mấp máy theo một đoạn điệp khúc cũ rích nào đó chẳng rõ tên, âm thanh nhỏ đến mức chỉ lọt qua kẽ răng, đều đặn như nhịp thở mỗi lần em tập trung.',
      'Cách đó hai cái ghế, Phạm Quang Dũng ngả lưng gần như nằm ngang, hai chân gác hờ lên thanh sắt dưới gầm bàn, ngón tay xoay cây bút bi đã hết mực. Nhìn từ ngoài vào, trưởng ban học thuật trông chẳng khác gì một kẻ đi lạc vào phòng máy để ngủ trưa. Mắt anh hờ hững lướt qua trần nhà, nhưng thực chất lại dừng đúng chỗ góc màn hình của Thục Anh phản chiếu trên mặt kính.',
      'Dũng: Dòng bốn mươi hai bị lặp vô hạn kìa.',
      'Thục Anh không quay đầu lại, ngón tay vẫn gõ lách cách thêm vài nhịp rồi mới khựng lại. Em nheo mắt nhìn dòng lệnh, khẽ tặc lưỡi.',
      'Thục Anh: Biết rồi. Đang sửa.',
    ],
  },
  {
    id: 'h1-s2',
    chapterId: 'hoi-1',
    order: 2,
    title: 'Cơm tấm chiều & sự tàng tàng khó ghét',
    emotionLabel: 'Dịu nhẹ · Hóm hỉnh',
    pacingLabel: 'Nhịp đối thoại mềm mại',
    stylePrompt:
      'Warm Vietnamese storytelling voice, gentle observant narration, relaxed teasing charm in Dũng’s voice, subtle softening tenderness at the end of the passage.',
    femaleStylePrompt:
      'Young Vietnamese woman, dryly casual and lightly guarded, hiding quiet fondness beneath a blunt reply.',
    paragraphs: [
      'Giọng em ngắn gọn, cụt lủn, chẳng buồn thêm chủ ngữ hay đuôi câu. Người lạ mới vào ban nghe kiểu nói trống không ấy thường hay chột dạ tưởng em đang bực mình, nhưng Dũng ở cạnh em cả học kỳ rồi. Anh biết thừa lúc Thục Anh gắt ngầm thì vai em cứng lại và em sẽ im bặt, chứ không phải cái giọng lười nhác mà vẫn ngân nga trong cổ họng thế kia.',
      'Dũng: Sửa nhanh đi rồi lát xuống ăn cơm tấm. Anh đói muốn rụng bao tử rồi.',
      'Thục Anh: Đói thì đi ăn trước đi, ai giữ đâu.',
      'Dũng: Đi một mình mất công lát nữa em lại bỏ bữa rồi tối than đau dạ dày.',
      'Thục Anh liếc sang anh một cái. Dũng vẫn nằm ườn ra đó, tóc mái hơi dài phủ xuống gần chân mày, khóe miệng nhếch lên một nét lười biếng rất khó ghét. Em quay lại màn hình, giấu đi cái nhíu mày vừa dịu xuống. Cái thói quen tự gồng mình cho xong việc, làm cái gì cũng muốn phải chỉn chu không thừa một lỗi nhỏ của em, lạ lùng thay lại hay bị sự tàng tàng có phần bất cần của anh làm cho chùng xuống.',
    ],
  },
  {
    id: 'h1-s3',
    chapterId: 'hoi-1',
    order: 3,
    title: 'Cánh cửa bật mở & hai ly trà tắc',
    emotionLabel: 'Sôi nổi · Vui tươi',
    pacingLabel: 'Nhịp linh hoạt, tung hứng',
    stylePrompt:
      'Lively Vietnamese storytelling narrator. Bring bright comedic energy and playful exasperation for Gia bursting into the room, contrasted with Dũng’s unbothered drawl and Thục Anh’s sharp dry comeback.',
    femaleStylePrompt:
      'Young Vietnamese woman, witty deadpan teasing toward her close friend Gia, crisp playful timing.',
    paragraphs: [
      'Cửa phòng bị đẩy bật ra đánh rầm một tiếng. Nguyễn Hoàng Gia bước vào, tay xách hai ly trà tắc ngoại cỡ, miệng chưa kịp khép đã quét mắt một vòng quanh phòng.',
      'Gia: Trời đất ơi, cái ban học thuật này định tu tiên trong đây luôn hả? Đặng Minh Quân nó đang réo slide muốn cháy máy bên kia kìa Dũng, mày nằm đó mày thở oxy cho đẹp đội hình hả?',
      'Dũng: Mày bớt gào đi Gia, tao nghe từ ngoài cầu thang rồi. Bảo thằng Quân năm giờ có, không thiếu một chữ.',
      'Gia bước tới, đặt phịch một ly trà tắc xuống trước mặt Thục Anh, rồi chống nạnh nhìn em.',
      'Gia: Còn con nhỏ này nữa, sáng giờ có uống miếng nước nào chưa? Mặt mày trắng bệch như cái tờ giấy A4 rồi kìa.',
      'Thục Anh: Chưa chết được đâu mà lo. Mà bỏ cái tay khỏi bàn đi, ướt hết giấy giờ.',
      'Gia: Ê nói chuyện với phó chủ nhiệm kiểu đó hả? Mày gọi thằng Dũng bằng anh ngọt xớt, gọi thằng Quân bằng anh dạ thưa đàng hoàng, tới lượt tao mày cứ Gia ơi Gia à, nay còn đuổi tao nữa chứ.',
      'Thục Anh: Tại anh Dũng không có đứng giữa phòng làm cái loa phường.',
    ],
  },
  {
    id: 'h1-s4',
    chapterId: 'hoi-1',
    order: 4,
    title: 'Nắng mật ong & thứ xa xỉ tầm thường',
    emotionLabel: 'Náo nhiệt → Lắng đọng',
    pacingLabel: 'Sôi động rồi chậm hẳn ở câu cuối',
    stylePrompt:
      'Vietnamese audiobook narrator. Playful laughter and lively college banter for Tùng and Gia, then deliberately slow down and lower the pitch on the final paragraph with quiet wistful foreshadowing.',
    femaleStylePrompt:
      'Young Vietnamese woman, quiet subtle amusement.',
    paragraphs: [
      'Đoàn Xuân Tùng vừa ló đầu vào cửa sau lưng Gia nghe câu đó liền bật cười sặc sụa, tay giơ điện thoại lên lắc lắc.',
      'Tùng: Chết mày chưa Gia, tao vừa quay lại rồi nha, lát tao chế sticker gửi vô nhóm tổng cho cả câu lạc bộ chiêm ngưỡng.',
      'Gia: Mày thử gửi xem tao có bẻ cổ mày trước khi hội thảo diễn ra không Tùng!',
      'Cả góc phòng lập tức ồn ào hẳn lên. Nguyễn Quốc Uy ngồi tận bàn cuối từ nãy giờ vẫn cắm mặt vào màn hình, lúc này mới đẩy nhẹ gọng kính, đẩy cái USB sang phía Thục Anh mà chẳng nói lời nào, chỉ gật đầu một cái báo hiệu phần dữ liệu cậu làm đã xong. Trần Thiện Nhân từ ngoài hành lang lách qua người Tùng bước vào, miệng liến thoắng kể chuyện cái máy chiếu ở hội trường tự dưng dở chứng rồi chuyển sang chuyện tiệm bún bò đầu ngõ mới tăng giá, một mình cậu đủ làm căn phòng chật chội náo nhiệt hẳn lên.',
      'Bên ngoài, nắng chiều bắt đầu ngả màu mật ong. Không một ai trong căn phòng đầy tiếng cãi vã vụn vặt ấy từng nghĩ rằng sự ồn ào tầm thường đó lại là thứ xa xỉ nhất đời người.',
    ],
  },

  // HỒI II
  {
    id: 'h2-s1',
    chapterId: 'hoi-2',
    order: 5,
    title: 'Những điều nhỏ bé lớn lên thành thương',
    emotionLabel: 'Êm dịu · Hoài niệm',
    pacingLabel: 'Nhịp kể chậm rãi, truyền cảm',
    stylePrompt:
      'Warm reflective Vietnamese literary narrator, nostalgic tenderness in every sentence, smooth lyrical pacing with soft pauses between cherished memories.',
    femaleStylePrompt:
      'Soft nostalgic Vietnamese female voice.',
    paragraphs: [
      'Mối quan hệ giữa Dũng và Thục Anh không bắt đầu bằng một màn tỏ tình rình rang nào cả. Nó lớn lên từ những buổi tối cả câu lạc bộ tan muộn, Dũng tiện đường chở em về qua con dốc đầy gió; từ những lần Thục Anh ngồi co ro ở quán hủ tiếu gõ vỉa hè, lẳng lặng gạt hết hành lá sang chén anh mà không cần hỏi anh có ăn được không; từ cách Dũng — vốn là kẻ cực kỳ ngại dính vào mấy chuyện rắc rối tốn năng lượng — lại sẵn sàng thức tới hai giờ sáng chỉ để nghe em than vãn vụn vặt về một bài kiểm tra không được điểm tuyệt đối, rồi buông một câu đùa nhạt nhẽo đủ làm em bật cười.',
      'Chuyến đi Long Hải cuối năm học của câu lạc bộ là lần đầu tiên hai người đứng hẳn ra ngoài cái vỏ bọc đàn anh - đàn em. Đêm đó, đám Quân, Đức, Gia và Tùng vẫn còn tụ tập đốt lửa, cãi nhau ỏm tỏi trên bãi cát vì mấy trò chơi phạt. Thục Anh mệt tiếng ồn, lặng lẽ tách nhóm đi dọc theo con đường bê tông vỡ nát dẫn ra bến đá cũ nhô hẳn ra biển.',
    ],
  },
  {
    id: 'h2-s2',
    chapterId: 'hoi-2',
    order: 6,
    title: 'Chiếc áo khoác gió ngoài bến đá',
    emotionLabel: 'Dịu dàng · Thủ thỉ',
    pacingLabel: 'Nhịp chậm, lắng sâu',
    stylePrompt:
      'Intimate late-night Vietnamese storyteller. Soft calm sea-breeze tone, hushed sincere warmth on Dũng’s gentle lines, deeply tender stillness when describing Thục Anh lowering her guard.',
    femaleStylePrompt:
      'Soft, slightly shy young Vietnamese woman speaking quietly into the sea wind, warm understated vulnerability.',
    paragraphs: [
      'Gió biển thổi rát mặt, mang theo vị mặn chát và tiếng sóng đập ầm ì vào kè đá. Em ngồi trên cái trụ neo hoen gỉ, hai tay ôm gối, khẽ ngân nga một bài hát buồn. Chưa hát hết nửa đoạn thì một cái áo khoác gió rộng thùng thình chụp xuống vai em, mang theo mùi nước xả vải nhạt và hơi ấm quen thuộc.',
      'Dũng không hỏi sao em ra đây một mình. Anh chỉ ngồi xuống bậc đá bên cạnh, để vai mình chạm nhẹ vào vai em.',
      'Dũng: Hát tiếp đi. Đang nghe.',
      'Thục Anh: Hát dở lắm. Gió lớn thế này nghe gì.',
      'Dũng: Gió lớn mới dễ nghe. Với lại anh thích nghe em hát.',
      'Thục Anh quay sang nhìn anh. Dưới ánh đèn mờ hắt từ xa ngoài mũi biển, nét mặt lúc nào cũng có vẻ hờ hững, bất cần của Dũng dịu hẳn xuống. Anh không cười cợt, không né tránh, đôi mắt đen sâu thẳm chỉ nhìn thẳng vào em với một thứ trầm tĩnh khiến tim em khẽ hẫng một nhịp. Thục Anh không phải người dễ đặt lòng tin; sâu bên trong vẻ ngoài điềm đạm và những câu nói trống không là hàng tá lớp phòng bị mà em tự dựng lên để chẳng ai nhìn thấy sự yếu đuối của mình. Vậy mà trước Dũng, em bỗng thấy chẳng cần phải gồng nữa.',
    ],
  },
  {
    id: 'h2-s3',
    chapterId: 'hoi-2',
    order: 7,
    title: 'Lời hẹn tuổi hai mươi',
    emotionLabel: 'Lãng mạn · Man mác',
    pacingLabel: 'Nhịp chậm, nhấn sâu câu hứa',
    stylePrompt:
      'Deeply tender Vietnamese audiobook narrator. Soft reassuring sincerity when Dũng makes the promise, lingering warmly on "Em cứ ngồi đó, kiểu gì anh cũng lết tới cho bằng được", then turning quietly bittersweet on the closing sentence.',
    femaleStylePrompt:
      'Gentle affectionate young Vietnamese woman, softly smiling through quiet uncertainty.',
    paragraphs: [
      'Anh vươn tay, ngón tay hơi lạnh khẽ vén lọn tóc bị gió đánh rối ra sau tai em, rồi dừng lại nơi gò má. Thục Anh không né. Em hơi nghiêng đầu, tựa má vào lòng bàn tay anh, cảm nhận rõ nhịp đập chậm rãi nơi cổ tay anh.',
      'Thục Anh: Mai mốt ra trường rồi, anh đi làm bận bịu chắc quên luôn chỗ này ha.',
      'Dũng: Làm gì có chuyện đó. Anh lười lắm, đã quen chỗ nào, quen ai rồi là không muốn đổi nữa đâu.',
      'Anh kéo em sát lại, vòng tay qua vai em để chắn bớt gió từ ngoài khơi thổi vào. Bầu trời đêm rộng thênh thang, đen kịt nhưng lác đác vài ngôi sao sáng rõ.',
      'Dũng: Lỡ sau này đời chán quá, hay có chuyện gì làm mọi thứ rối tung lên hết, thì hai đứa cứ bỏ hết mà chạy ra cái bến đá này. Ở đây chẳng ai tìm, chẳng có deadline, cũng chẳng có thằng Gia gào bên tai.',
      'Thục Anh bật cười khẽ, vùi mặt vào vai áo anh.',
      'Thục Anh: Hứa vớ vẩn. Lỡ em ra trước mà anh không tới thì sao?',
      'Dũng: Không có vụ đó đâu. Em cứ ngồi đó, kiểu gì anh cũng lết tới cho bằng được.',
      'Một lời hẹn bâng quơ giữa đêm gió mát lành của hai kẻ hai mươi tuổi, khi cả hai còn tin chắc rằng tương lai là một con đường thẳng tắp có thể tính toán bằng lịch học và những kế hoạch cuối tuần.',
    ],
  },

  // HỒI III
  {
    id: 'h3-s1',
    chapterId: 'hoi-3',
    order: 8,
    title: 'Còi báo động & Dịch Xám',
    emotionLabel: 'U ám · Căng thẳng',
    pacingLabel: 'Nhịp trầm, tăng dần kịch tính',
    stylePrompt:
      'Serious, ominous Vietnamese documentary-drama narrator. Sobering tonal shift from everyday peace into creeping dread, clear crisp pauses on "Thứ giết người đầu tiên không phải tiếng nổ, mà là sương."',
    femaleStylePrompt:
      'Quiet tense Vietnamese female voice.',
    paragraphs: [
      'Chiến tranh không ập xuống cùng tiếng trống trận. Nó bắt đầu bằng những bản tin đỏ rực chạy liên tục dưới góc màn hình điện thoại, những cuộc tranh cãi nửa đùa nửa thật trong nhóm chat khi Tùng vẫn còn cố gửi vài tấm ảnh chế cho đỡ căng thẳng, và rồi đột ngột cắt đứt mọi thứ vào một buổi chiều thứ Ba nặng mây.',
      'Còi báo động phòng không rú lên từ phía cảng, âm thanh chói gắt xé toạc bầu không khí oi bức của thành phố. Không còn là xung đột biên giới ở nửa kia địa cầu nữa. Những khối liên minh lớn đã kéo nhau xuống vũng lầy cuối cùng, và thành phố cảng sầm uất này trở thành một trong những mục tiêu chiến lược đầu tiên bị nhắm tới.',
      'Thứ giết người đầu tiên không phải tiếng nổ, mà là sương.',
      'Một màn sương xám đục mang mùi hóa chất ngọt lợ rơi xuống sau loạt máy bay không người lái bị bắn rụng trên bầu trời khu công nghiệp phía Đông. Ban đầu người ta chỉ nghĩ đó là khói cháy kho hàng. Hai ngày sau, các bệnh viện lớn quá tải hoàn toàn. Những người hít phải luồng khí ấy bắt đầu ho ra thứ dịch đặc màu xám đen, sốt cao đến co giật, mạch máu dưới da vỡ loang lổ trước khi phổi họ ngừng hoạt động hẳn. Người ta gọi nó là Dịch Xám. Không có vắc-xin, không có phác đồ điều trị, chỉ có những hàng rào kẽm gai dựng vội và tiếng súng cảnh cáo vang lên mỗi khi dòng người hoảng loạn tìm cách phá vòng vây cách ly.',
    ],
  },
  {
    id: 'h3-s2',
    chapterId: 'hoi-3',
    order: 9,
    title: 'Cuộc gọi chập chờn bên kia sông',
    emotionLabel: 'Gấp gáp · Hoảng loạn',
    pacingLabel: 'Nhịp dồn dập, đứt quãng',
    stylePrompt:
      'High-stakes Vietnamese audio-drama narrator. Urgent breathless running cadence, raw protective intensity in Dũng’s shouting voice, cutting off abruptly on the final unfinished sentence.',
    femaleStylePrompt:
      'Terrified young Vietnamese woman on a cracking phone line, voice trembling and breaking like a lost child, choking out "Dũng ơi…" and "Em sợ lắm…".',
    paragraphs: [
      'Hôm lệnh phong tỏa liên quận có hiệu lực, Dũng đang ở khu vực gần trường cùng Nguyễn Trường Đức và Đặng Minh Quân thu gom thuốc hạ sốt, khẩu trang lọc khí và lương khô từ kho dự trữ của phường cũ. Còn Thục Anh lại kẹt bên kia sông, trong căn nhà trọ nhỏ nơi em đang cố kéo mẹ và đứa em trai mới lên lớp chín thu dọn đồ đạc.',
      'Đường dây di động chập chờn như sợi chỉ sắp đứt. Dũng vừa chạy ngược dòng người chen lấn trên con đường ngập rác thải và xe máy bỏ lại, vừa áp chặt điện thoại vào tai. Tim anh đập thình thịch đến đau nhói lồng ngực. Vẻ bình thản cố hữu của anh biến mất sạch sẽ.',
      'Dũng: Thục Anh! Em nghe anh nói không? Đừng đi hướng cầu lớn, bên đó quân đội chặn rồi, tụi nó đang xịt khử khuẩn, khói mù mịt không thở được đâu!',
      'Đầu dây bên kia ngập tiếng còi xe cứu thương, tiếng la hét hỗn loạn và những tiếng nổ trầm đục dội từ xa. Giọng Thục Anh vọng lại qua lớp nhiễu sóng rè rè, lạc đi nhưng vẫn cố giữ cho khỏi vỡ.',
      'Thục Anh: Em nghe… Mẹ em sốt rồi anh ơi. Thằng Bin nó cũng ho từ sáng… Em không đưa hai người đi xa được.',
      'Dũng: Nghe anh, đóng kín hết cửa sổ lại, lấy khăn ướt chèn khe cửa! Đứng yên ở đó, anh đang qua bên cầu phụ với thằng Đức, cùng lắm tối nay anh tới được chỗ em. Nghe rõ không?',
      'Thục Anh: Dũng ơi…',
      'Lần đầu tiên kể từ khi quen nhau, em gọi thẳng tên anh mà giọng run bần bật như một đứa trẻ bị bỏ lạc giữa chợ. Nỗi sợ hãi bị nén chặt suốt mấy ngày qua cuối cùng cũng rạn vỡ.',
      'Thục Anh: Ngoài đường người ta ngã đầy ra rồi. Em sợ lắm…',
      'Dũng: Anh đây. Anh đang chạy tới rồi, đừng cúp máy, cứ nói chuyện với anh đi—',
    ],
  },
  {
    id: 'h3-s3',
    chapterId: 'hoi-3',
    order: 10,
    title: 'Ánh sáng trắng xanh & cơn mưa tro',
    emotionLabel: 'Bàng hoàng · Chết lặng',
    pacingLabel: 'Bùng nổ rồi rơi vào tĩnh lặng lạnh buốt',
    stylePrompt:
      'Cinematic Vietnamese dramatic narrator. Sharp breathless impact on the blinding flash and shockwave, then drop into a hollow, stunned, desolate whisper as Dũng calls "Thục Anh…" into the hot ash wind.',
    femaleStylePrompt:
      'Quiet haunted Vietnamese female voice.',
    paragraphs: [
      'Một tiếng rít xé gió chưa từng có trong ký ức nhân loại đột ngột đâm thẳng xuống bầu trời phía Nam thành phố.',
      'Toàn bộ không gian chớp lòa lên một thứ ánh sáng trắng xanh chói lọi đến nhức óc, sáng hơn cả mặt trời giữa trưa, nuốt chửng mọi bóng đổ trên mặt đất. Đường dây điện thoại lập tức chết lịm. Không một tiếng bíp báo ngắt máy, chỉ còn sự im lặng tuyệt đối của con chip bị xung điện từ thiêu rụi trong tích tắc.',
      'Ba giây sau, sóng xung kích ập tới.',
      'Dũng bị Đức xô mạnh xuống rãnh thoát nước ven đường ngay trước khi toàn bộ cửa kính của dãy nhà phố hai bên nổ tung thành cơn mưa mảnh vỡ. Mặt đất rung chuyển dữ dội như muốn tách làm đôi. Một cột khói hình nấm khổng lồ, đen kịt ở chân và cuộn đỏ rực như máu ở đỉnh, chậm rãi vươn cao lên nền trời đang sẫm lại nhanh chóng.',
      'Dũng nằm sấp dưới lớp bụi xi măng dày đặc, hai tai ù đặc chỉ còn tiếng rít kéo dài, miệng đầy vị sắt tanh của máu. Anh điên cuồng vùng dậy bất chấp bàn tay Đức đang ghì chặt vai mình lại, ánh mắt đỏ ngầu nhìn về phía bờ sông bên kia — nơi đám mây phóng xạ đen đặc đang bắt đầu trút xuống cơn mưa tro nóng rẫy.',
      'Dũng: Thục Anh…',
      'Tiếng gọi của anh bị gió nóng cuốn phăng đi, mỏng tang và vô nghĩa giữa tiếng gầm rú của một nền văn minh đang chết dần.',
    ],
  },

  // HỒI IV
  {
    id: 'h4-s1',
    chapterId: 'hoi-4',
    order: 11,
    title: 'Mùa đông hạt nhân & trạm xăng bỏ hoang',
    emotionLabel: 'Hoang tàn · Xót xa',
    pacingLabel: 'Nhịp chậm, trầm đục',
    stylePrompt:
      'Bleak, tender Vietnamese literary narrator. Cold leaden atmosphere for the nuclear winter, weary hollow strength for Thục Anh, and a raspy brave attempt at humor from Gia that hurts more than tears.',
    femaleStylePrompt:
      'Exhausted, hoarse yet stubbornly resilient young Vietnamese woman speaking softly by a tiny wood fire.',
    paragraphs: [
      'Mùa đông hạt nhân không mang theo tuyết trắng. Nó mang theo những tháng ngày trời lúc nào cũng mang màu chì xám xịt, không phân biệt được sáng hay chiều, và thứ mưa bụi lạnh buốt rơi xuống dính bết lên da như dầu bẩn.',
      'Tám tháng sau ngày quả bom đầu tiên rơi xuống khu cảng, thế giới bên ngoài không còn tin tức, không còn chính phủ, không còn những bản đồ có ý nghĩa. Chỉ còn những cuộc không kích rải rác của những tàn quân chẳng còn rõ mình đang đánh vì cái gì, những ổ dịch lan tràn theo nguồn nước, và những đám người sống sót vật vờ như bóng ma giữa đống bê tông gãy vụn.',
      'Thục Anh đã không còn khóc được nữa. Nước mắt của em đã cạn khô từ cái đêm em tự tay kéo tấm chăn mỏng phủ lên khuôn mặt tái xám của đứa em trai trong căn hầm ẩm thấp, và cạn kiệt hoàn toàn ba tuần sau đó khi một loạt pháo kích đánh sập nửa dãy nhà khiến mẹ em chẳng kịp gọi thêm một tiếng nào.',
      'Bây giờ, em đang co ro trong góc một trạm xăng bỏ hoang dọc quốc lộ cũ dẫn về hướng biển, bàn tay gầy guộc bọc trong lớp vải rách quấn chặt lấy cái ấm nhôm đen nhẻm. Ánh lửa nhỏ đốt từ ván gỗ vụn hắt lên khuôn mặt hốc hác của em. Đôi mắt to ngày nào giờ trũng sâu, nhưng ánh nhìn vẫn còn giữ lại một thứ lì lợm đến đau lòng.',
      'Đối diện em là Gia.',
      'Không ai còn nhận ra chàng phó chủ nhiệm hay chải chuốt, ăn nói duyên dáng ngày xưa nữa. Tóc Gia bết dính đầy bụi tro, má hóp lại để lộ xương hàm sắc cạnh, một bên cánh tay quấn băng gạc đã ngả màu nâu sẫm. Vậy mà cái miệng cậu vẫn chẳng chịu yên. Gia tựa lưng vào bức tường nứt toác, thở khò khè một hơi rồi cố nhếch mép cười.',
      'Gia: Ê Thục Anh, nhìn mày bây giờ y chang mấy con ma đói trong phim kinh dị hạng B hồi xưa tụi mình coi chung ở phòng câu lạc bộ á.',
      'Thục Anh không ngẩng lên, chỉ dùng que củi khều nhẹ đống than hồng.',
      'Thục Anh: Mày cũng đẹp đẽ gì hơn tao đâu. Lo mà uống hết ngụm nước đó đi, nói nhiều tốn hơi.',
      'Gia: Kệ tao. Không nói chuyện lát nữa im ắng quá tao tưởng tao chết rồi sao?',
    ],
  },
  {
    id: 'h4-s2',
    chapterId: 'hoi-4',
    order: 12,
    title: 'Những cái tên rụng rơi',
    emotionLabel: 'Trầm buồn · Ám ảnh',
    pacingLabel: 'Nhịp chậm rãi, nặng trĩu',
    stylePrompt:
      'Solemn, deeply sorrowful Vietnamese storyteller. Heavy silence hanging between sentences as Thục Anh remembers Thiện Nhân and Thúy Ngân; understated devastating restraint on the final line.',
    femaleStylePrompt:
      'Quiet haunted Vietnamese female voice.',
    paragraphs: [
      'Câu nói đùa rớt xuống khoảng không tĩnh mịch, nặng trĩu. Cả hai cùng im bặt. Trong tâm trí Thục Anh thoáng hiện lên khuôn mặt của Trần Thiện Nhân hai tháng trước, khi cả nhóm bốn người còn trốn dưới hầm gửi xe của một trung tâm thương mại đổ nát. Đêm đó Nhân sốt mê man vì Dịch Xám, vậy mà môi cậu vẫn mấp máy kể không ngừng về cái quán lẩu bò gần trường, kể về bộ đồ cosplay mới của Thanh Vy, kể mãi như thể chỉ cần cậu còn nói thì cái chết sẽ không dám bước tới. Cho đến khi cổ họng cậu trào ra thứ dịch đen đặc, và sự im lặng ập xuống ngay sau đó khiến Thục Anh run rẩy suốt cả đêm không ngủ nổi.',
      'Rồi đến Trương Thị Thúy Ngân. Cô bạn cùng ngành ít nói, lúc nào cũng điềm tĩnh đến lạnh lùng ấy đã không kịp chạy khi một quả đạn cối rơi trúng góc chợ cũ trong chuyến đi tìm thuốc. Trước lúc bức tường gạch đổ ập xuống, Ngân chỉ kịp ném mạnh ba lô nước sạch về phía Thục Anh, ánh mắt bình thản đến kỳ lạ như thể đã tính trước mọi kết cục.',
      'Mọi người cứ thế rụng rơi từng chút một, chẳng có nhạc nền bi tráng, chẳng có lời trăn trối dài dòng. Chỉ là một giây trước còn thở cạnh nhau, giây sau đã biến thành một cái tên không còn ai gọi.',
    ],
  },
  {
    id: 'h4-s3',
    chapterId: 'hoi-4',
    order: 13,
    title: 'Vệt xám đen trên tấm khăn cũ',
    emotionLabel: 'Nghẹn ngào · Xót thương',
    pacingLabel: 'Nhịp chậm, giọng khàn yếu dần cho Gia',
    stylePrompt:
      'Heartbreaking Vietnamese audiobook narrator. Sudden choked tension when Gia coughs, then soften into a weak, hoarse, deeply affectionate voice for Gia’s last advice to Thục Anh.',
    femaleStylePrompt:
      'Young Vietnamese woman, throat tightening with sudden dread, barely able to whisper "Gia…".',
    paragraphs: [
      'Gia đột nhiên ho rũ rượi. Cậu vội úp tấm khăn cũ lên miệng, vai gầy run lên bần bật. Khi cậu hạ khăn xuống, dưới ánh lửa chập chờn, Thục Anh vẫn kịp nhìn thấy vệt xám đen sẫm màu thấm loang trên nền vải.',
      'Bàn tay cầm que củi của Thục Anh khựng lại. Cổ họng em thắt chặt.',
      'Thục Anh: Gia…',
      'Gia: Xì, bụi than thôi. Mày nhìn cái gì mà mặt mày như sắp đưa đám tao vậy?',
      'Gia cố gượng cười, nhưng mồ hôi lạnh đã túa ra đầy trán, đôi mắt vốn tinh anh giờ vẩn đục một lớp sương mệt mỏi. Cậu đã giấu cơn sốt này suốt ba ngày đi bộ qua vùng trũng ngập nước chỉ để không làm chậm bước em. Gia biết thừa lý do duy nhất khiến Thục Anh còn chịu lê đôi chân phồng rộp đi về hướng Đông Nam này.',
      'Gia: Thằng Dũng nó lỳ lắm, chắc chưa chết đâu. Thằng đó hồi xưa trốn họp còn giỏi hơn ai hết, bom rơi nó cũng biết đường chui lỗ nào mà sống thôi.',
      'Giọng Gia nhỏ dần, khàn đặc. Cậu trượt nhẹ lưng xuống sàn bê tông lạnh ngắt, khẽ nhắm mắt.',
      'Gia: Nhưng mà Thục Anh này… lỡ tới Long Hải rồi mà không thấy nó… mày cũng đừng có ngồi đó chờ chết nghe chưa? Đời này đã khốn nạn lắm rồi, mày đừng có tự làm khổ mày nữa.',
    ],
  },
  {
    id: 'h4-s4',
    chapterId: 'hoi-4',
    order: 14,
    title: 'Khúc hát ru trong ánh lửa tàn',
    emotionLabel: 'Bi thương · Lặng lẽ',
    pacingLabel: 'Nhịp rất chậm, nghẹn giọng',
    stylePrompt:
      'Deeply moving Vietnamese literary storyteller. Fragile dying breath for Gia’s final words, quiet devastating pause when his hand goes cold, solemn grim resolve as Thục Anh buries him and walks on alone.',
    femaleStylePrompt:
      'Young Vietnamese woman holding back desperate sobs, trembling fierce affection in her voice telling Gia to sleep.',
    paragraphs: [
      'Thục Anh bỏ que củi xuống, bò sang bên cạnh, run rẩy kéo tấm áo khoác mỏng đắp thêm lên ngực Gia. Em không trả lời, chỉ nắm chặt lấy bàn tay nóng rực của cậu. Trong lòng em, một cơn đau buốt nhói dâng lên tận óc. Nếu Gia cũng đi nốt, trên cái trái đất mục rữa này sẽ chẳng còn một ai biết tên thật của em nữa.',
      'Thục Anh: Câm miệng đi Gia. Ngủ một giấc rồi mai đi tiếp. Mày hứa dẫn tao ra tới biển rồi còn chửi anh Dũng một trận mà.',
      'Gia khẽ cười, một hơi thở mỏng dính thoát ra khỏi kẽ môi nứt nẻ.',
      'Gia: Ừ… để mai tao chửi… nó cho mày nghe… Hát cái gì đi con nhỏ kia… ở đây im quá…',
      'Thục Anh cắn chặt môi cho khỏi bật tiếng nấc. Em cúi đầu sát bên tai Gia, cất lên một giai điệu đã cũ, giọng khàn đục và lạc nhịp vì hơi khói. Em hát suốt cả nửa đêm trong ánh lửa lụi tàn dần. Cho đến khi bài hát lặp lại lần thứ tư, bàn tay trong lòng tay em đã nguội lạnh từ bao giờ.',
      'Sáng hôm sau, trời vẫn xám ngoét. Thục Anh một mình dùng miếng tôn gỉ đào một cái hố nông sau bức tường trạm xăng, móng tay bật máu tứa ra lẫn với đất cát ẩm ướt. Lúc em lấp nắm đất cuối cùng lên khuôn mặt Gia, không có tiếng gió, cũng không có tiếng chim. Cả thế giới rộng lớn chỉ còn lại tiếng thở nặng nhọc, rít nhẹ nơi lồng ngực em — dấu hiệu đầu tiên của cơn ho mà em đã cố lờ đi suốt một tuần nay.',
      'Em đứng dậy, khoác cái ba lô gần như trống rỗng lên vai, lầm lũi bước tiếp trên con đường nhựa nứt toác hướng về phía biển.',
    ],
  },

  // HỒI V
  {
    id: 'h5-s1',
    chapterId: 'hoi-5',
    order: 15,
    title: 'Sợi dây buộc tóc màu xanh nhạt',
    emotionLabel: 'Chai sạn · Đau đáu',
    pacingLabel: 'Nhịp trầm, sắc lạnh rồi dịu lại',
    stylePrompt:
      'Weathered, stoic Vietnamese male storyteller. Cold stubborn quietness depicting Dũng’s scarred body and radiation sickness, softening for a fleeting moment when he twirls the faded pale-blue hair tie.',
    femaleStylePrompt:
      'Soft remembered Vietnamese female voice.',
    paragraphs: [
      'Cách đó hơn bốn mươi cây số về phía Tây Bắc, trong một căn nhà kho đổ sập ven con đường tỉnh lộ, Phạm Quang Dũng đang tự dùng một mảnh vải xé từ áo sơ mi buộc chặt lấy bắp chân trái đã sưng tấy.',
      'Nửa năm qua đã gọt sạch mọi nét mềm mại, lười nhác từng tồn tại trên con người anh. Gương mặt anh gầy rộc, phủ đầy râu ria xồm xoàm và một vết sẹo bỏng kéo dài từ xương quai xanh xuống hết vai trái — dấu tích từ đợt mưa tro phóng xạ hồi đầu chiến tranh. Thỉnh thoảng mũi anh lại tự chảy ra vài giọt máu loãng, đầu óc choáng váng mỗi khi đứng lên quá nhanh. Cơ thể anh đang mục rữa từ bên trong vì liều phóng xạ tích tụ, anh biết rõ điều đó.',
      'Nhưng anh không quan tâm.',
      'Cái sự bình thản hời hợt ngày xưa của Dũng giờ đã lắng cặn thành một thứ cố chấp lạnh lẽo, gần như điên rồ. Khi thế giới sụp đổ, người ta thường tìm hy vọng để sống. Dũng không có hy vọng. Anh chỉ có một phép tính duy nhất còn sót lại trong đầu: khoảng cách từ chỗ anh đứng tới bến đá cũ ở Long Hải.',
      'Trong túi áo ngực của anh có một sợi dây buộc tóc màu xanh nhạt đã bạc màu, thứ Thục Anh vô tình làm rơi trên xe anh hồi còn hòa bình. Mỗi đêm không ngủ được vì cơn đau âm ỉ trong tủy xương, anh lại lôi nó ra quấn quanh ngón tay, nhớ lại dáng vẻ em ngồi gõ code, nhớ giọng nói trống không cụt lủn mà lại dịu dàng đến lạ mỗi khi hai đứa ở riêng.',
    ],
  },
  {
    id: 'h5-s2',
    chapterId: 'hoi-5',
    order: 16,
    title: 'Minh Quân, Xuân Tùng và Đức Ân',
    emotionLabel: 'Day dứt · Trầm uất',
    pacingLabel: 'Nhịp kể điềm tĩnh, nặng nề',
    stylePrompt:
      'Grave, deeply restrained Vietnamese audiobook narrator. Crisp decisive command in Minh Quân’s farewell, bittersweet crooked smile for Xuân Tùng, quiet aching sorrow for Đức Ân’s dying apology.',
    femaleStylePrompt:
      'Quiet sorrowful Vietnamese female voice.',
    paragraphs: [
      'Những người từng đi cùng anh cũng chẳng còn ai.',
      'Đặng Minh Quân là người đầu tiên ở lại phía sau. Khi căn hầm tránh bom ở khu quận cũ bị một nhóm người đói khát lẫn người nhiễm bệnh tràn vào giữa đêm pháo kích, Quân vẫn giữ nguyên cái vẻ điềm tĩnh sắc lạnh của một gã chủ nhiệm quen tính toán mọi kịch bản. Cậu tính rất nhanh: cánh cửa sắt chỉ đủ sức giữ thêm hai phút nếu có người chèn thanh thép từ bên trong. Không một lời tạm biệt sướt mướt, Quân chỉ hất cằm về phía ống thông gió sau lưng Dũng, giọng dứt khoát như đang giao việc trước hạn chót: "Dắt tụi nó đi đi Dũng. Ở đây để tao." Cánh cửa đóng sập lại. Tiếng nổ ngay sau đó chôn vùi toàn bộ tầng hầm.',
      'Rồi đến Đoàn Xuân Tùng, chết vì nhiễm trùng mảnh đạn ngay trong mùa mưa tro tháng Chín. Ngay cả lúc sốt đến mức răng va vào nhau cầm cập dưới tấm bạt rách, Tùng vẫn cố nhe răng cười méo xệch với Dũng, thì thào rằng nhìn mặt Dũng lúc này ghê quá, lát gặp Thục Anh chắc em nó bỏ chạy mất dép. Dũng ngồi canh xác cậu bạn suốt nửa ngày trời, chẳng nói được câu nào, chỉ thấy lồng ngực trống rỗng như bị khoét mất một mảng thịt.',
      'Tống Viết Đinh Đức Ân thì ra đi theo cách khiến Dũng day dứt lâu nhất. Cậu em ban học thuật lúc nào cũng mang mặc cảm tự ti ấy bị mảnh kính bẩn rạch sâu một đường ở cẳng tay lúc trèo qua hàng rào bệnh viện dã chiến. Sợ trở thành gánh nặng, sợ bị bỏ lại, Ân cứ giấu tiệt đi, ai hỏi cũng cười gượng bảo mình khỏe re, chỉ hơi cảm lạnh chút thôi. Cho đến một buổi chiều cậu ngã gục xuống vũng bùn đen ven đường, tay áo xắn lên để lộ vết thương đã hoại tử tím ngắt. Trước khi tắt thở, cậu nhìn Dũng bằng ánh mắt đầy hổ thẹn, lắp bắp xin lỗi vì đã nói dối. Dũng chỉ lặng lẽ vuốt mắt cho cậu, thấy lòng mình chết lặng.',
    ],
  },
  {
    id: 'h5-s3',
    chapterId: 'hoi-5',
    order: 17,
    title: 'Người bạn cuối cùng & bốn mươi cây số cuối',
    emotionLabel: 'Kiên định · Bi tráng',
    pacingLabel: 'Nhịp chắc, vang vọng lời hứa ở cuối',
    stylePrompt:
      'Stoic Vietnamese audio-drama narrator. Low strained composure for Trường Đức’s final words, frantic desperate protest from Dũng, closing on cold fierce determination as he repeats the old promise.',
    femaleStylePrompt:
      'Quiet solemn Vietnamese female voice.',
    paragraphs: [
      'Người cuối cùng đồng hành cùng anh là Nguyễn Trường Đức. Suốt ba tháng trời, hai thằng đàn ông ít nói nương tựa vào nhau mà sống qua những khu dân cư bỏ hoang đầy xác chết. Đức sửa được cái đài thu phát sóng cũ, sửa được ổ khóa xe, băng bó vết bỏng cho Dũng bằng thứ cồn công nghiệp tìm được trong xưởng in. Hai ngày trước, khi cả hai vừa vượt qua cây cầu gãy cuối cùng để ra quốc lộ hướng biển, một phát súng bắn tỉa vô danh từ tầng thượng khu chung cư hoang nã xuống. Viên đạn xuyên thẳng qua bụng Đức.',
      'Đức gục xuống sau dải phân cách bê tông, máu ộc ra thấm đỏ cả vạt áo khoác rách. Cậu không kêu la. Chỉ nhìn Dũng một cái thật lâu, rồi rút cái bật lửa kim loại và mảnh bản đồ nhàu nát nhét vào tay anh.',
      'Đức: Tao đi tới đây thôi. Mày đi tiếp đi.',
      'Dũng: Mày im đi Đức, để tao cõng mày tìm chỗ băng—',
      'Đức: Đừng ngu Dũng. Mày nhìn bụng tao xem, băng cái gì nữa. Đi đi, không kịp tìm con nhỏ đó đâu.',
      'Đức nhắm mắt lại trước khi Dũng kịp nói thêm một lời nào.',
      'Bây giờ, Dũng đứng dậy giữa căn nhà kho vắng lặng, cầm lấy thanh gỗ dài làm gậy chống. Cơn chóng mặt ập tới làm trước mắt anh tối sầm lại vài giây. Anh vịn tay vào cột bê tông, hít vào một hơi đầy mùi ẩm mốc và tro bụi, rồi lại lê chân bước ra con đường nhựa vắng ngắt.',
      'Còn khoảng bốn mươi cây số nữa. Nếu trời không đổ trận mưa axit nào, nếu cái chân này chưa gãy hẳn, anh sẽ tới được trước khi cơ thể này đầu hàng.',
      'Anh đã hứa rồi. Em cứ ngồi đó, kiểu gì anh cũng lết tới cho bằng được.',
    ],
  },

  // HỒI VI
  {
    id: 'h6-s1',
    chapterId: 'hoi-6',
    order: 18,
    title: 'Biển đen không còn sóng lớn',
    emotionLabel: 'Cô độc · Lạnh buốt',
    pacingLabel: 'Nhịp rất chậm, khoảng lặng sâu',
    stylePrompt:
      'Hauntingly quiet Vietnamese literary storyteller. Slow cold stillness describing the black dead sea of Long Hải, letting the short line "Không có ai cả." hang in devastating emptiness.',
    femaleStylePrompt:
      'Fragile weary Vietnamese female voice.',
    paragraphs: [
      'Biển Long Hải không còn màu xanh nữa.',
      'Dưới bầu trời đặc quánh một màu xám bầm như chì nóng chảy, mặt nước phẳng lặng đến rợn người, đen đặc và lờ đờ trôi dạt những váng tro xám xịt. Bãi cát ngày xưa từng rộn tiếng cười giờ ngổn ngang mảnh vỡ gỗ, chai nhựa chảy biến dạng và những vỏ đạn rỉ sét. Không một bóng người. Không một tiếng sóng lớn. Chỉ có thứ tĩnh lặng khổng lồ, lạnh lẽo như đáy mồ bao trùm lấy toàn bộ đường chân trời.',
      'Thục Anh không nhớ mình đã đi bao lâu mới lết được ra tới đầu bến đá cũ. Giày của em đã bung đế từ mấy cây số trước, bàn chân tê dại đi vì lạnh và máu khô. Ngực em đau rát như có ai đang chà giấy nhám vào từng lá phổi mỗi lần em cố hít khí vào. Cơn sốt của Dịch Xám đã ăn sâu vào từng khớp xương, khiến trước mắt em cảnh vật cứ nhòe đi rồi lại chồng chéo lên nhau.',
      'Em loạng choạng bước từng bước trên mặt bê tông nứt nẻ của bến đá, rồi kiệt sức khuỵu xuống đúng bên cái trụ neo hoen gỉ năm nào.',
      'Em tựa lưng vào khối sắt lạnh ngắt, co hai đầu gối sát vào ngực, kéo vạt áo khoác mỏng tang phủ qua vai. Mắt em hướng về phía con đường nhựa chạy dọc bờ biển. Con đường kéo dài hút mắt, trống hoác, chỉ có những bụi cỏ cháy khô rung nhẹ trong luồng gió lạnh mang mùi muối cũ.',
      'Không có ai cả.',
      'Một nỗi cô độc khủng khiếp, nặng nề và buốt giá hơn bất cứ vết thương nào đột ngột trùm kín lấy em. Thục Anh chợt nhận ra suốt gần một năm qua, em không hề sống. Em chỉ đang cố giữ cho cái xác này di chuyển bằng một sợi dây mảnh dẻ duy nhất: niềm tin rằng Dũng vẫn còn đâu đó ngoài kia, rằng cuối con đường này sẽ có một người chìa tay ra đón lấy em như anh vẫn từng làm.',
      'Bây giờ, em đã tới cuối con đường rồi. Và chẳng có ai chờ em cả.',
    ],
  },
  {
    id: 'h6-s2',
    chapterId: 'hoi-6',
    order: 19,
    title: 'Đồ nói dối… Anh Dũng ơi…',
    emotionLabel: 'Vỡ vụn · Thầm thì',
    pacingLabel: 'Nhịp mỏng manh, tắt dần ở cuối',
    stylePrompt:
      'Heart-wrenching, whispered Vietnamese literary narration. Soft warm nostalgia briefly glows during the hallucination of the club room, then fades into an unbearably tender, quiet final breath and cold sea water lapping against stone.',
    femaleStylePrompt:
      'Dying young Vietnamese woman speaking in a broken, trembling, barely audible whisper filled with tears and longing: "Đồ nói dối…", "Sao lâu vậy…", and a final fading breath "Anh Dũng ơi…".',
    paragraphs: [
      'Nước mắt bất chợt tràn ra khỏi khóe mắt khô khốc, nóng hổi trượt xuống hai gò má xanh xao đầy bụi đất. Em không khóc thành tiếng, chỉ thấy vai mình run lên từng chặp, yếu ớt và nhỏ bé giữa biển trời hoang tàn.',
      'Thục Anh: Đồ nói dối…',
      'Em thì thào với khoảng không lạnh buốt, giọng vỡ vụn đến mức chính em cũng chẳng còn nhận ra giọng mình nữa.',
      'Thục Anh: Nói kiểu gì cũng tới mà… Em tới trước rồi này… Sao lâu vậy…',
      'Cơn ho dữ dội lại ập đến, xé toạc cổ họng em. Thục Anh gập người xuống, máu đen lẫn dịch xám trào ra thấm ướt cả tay áo. Toàn thân em lạnh dần đi từ các đầu ngón tay, cơn đau trong ngực kỳ lạ thay lại bắt đầu dịu xuống, nhường chỗ cho một cảm giác buồn ngủ nặng trĩu và mênh mông.',
      'Trong cơn mê man chập chờn, em bỗng ngửi thấy mùi cà phê sữa đá tan nước, nghe tiếng điều hòa rì rì và tiếng Gia đang gào ầm lên đòi slide. Em thấy Dũng nằm vắt chân trên hai cái ghế nhựa, ngón tay xoay cây bút hết mực, mắt lười biếng nhìn sang em bảo sửa dòng code đi rồi đi ăn cơm tấm. Thế giới ấy ấm quá. Ấm đến mức em chỉ muốn nhắm mắt lại để ở lì trong đó mãi mãi.',
      'Nhưng sâu trong lớp sương mù đang phủ kín tâm trí, nỗi sợ bị bỏ lại một mình vẫn cào xé chút ý thức cuối cùng của em. Chết giữa một nơi lạnh lẽo thế này, không có ai nắm tay, không biết người mình yêu nhất còn sống hay đã hóa thành tro bụi ở một xó xỉnh nào đó… hóa ra lại đáng sợ đến thế.',
      'Đôi môi nứt nẻ, tím tái của Thục Anh khẽ động đậy. Em cố gắng cất lên câu hát cũ ngày xưa anh từng bảo anh thích nghe, nhưng cổ họng đã khô cứng, chỉ còn thoát ra một hơi gió mỏng manh không thành giai điệu.',
      'Thục Anh: Anh Dũng ơi…',
      'Ánh mắt em vẫn nhìn đăm đăm về phía cuối con đường vắng. Đợi thêm một nhịp thở nữa. Rồi mí mắt nặng trĩu khẽ khép lại. Đầu em nghiêng nhẹ, tựa hẳn vào khối bê tông lạnh lẽo. Bàn tay gầy guộc trượt khỏi đầu gối, rơi xuống mặt đá, mở hờ như đang chờ ai đó đặt tay mình vào.',
      'Chỉ còn tiếng nước biển đen ngòm khẽ vỗ vào chân kè đá, đều đặn và vô tình.',
    ],
  },

  // HỒI VII
  {
    id: 'h7-s1',
    chapterId: 'hoi-7',
    order: 20,
    title: 'Chưa đầy hai mươi phút sau',
    emotionLabel: 'Gấp gáp · Bùng vỡ hy vọng',
    pacingLabel: 'Tăng tốc dồn dập, gào gọi khàn đặc',
    stylePrompt:
      'Intense Vietnamese audio-drama narrator. Start labored and staggering, then surge with overwhelming desperate joy and terror as Dũng sees her silhouette and shouts hoarsely while stumbling forward.',
    femaleStylePrompt:
      'Silent still Vietnamese female voice.',
    paragraphs: [
      'Chưa đầy hai mươi phút sau, từ khúc cua khuất sau hàng phi lao cháy đen bên kia con đường nhựa, một bóng người loạng choạng bước ra.',
      'Dũng gần như không còn đi bằng chân nữa mà đang tự kéo lê thân xác mình về phía trước bằng thanh gỗ gãy. Một bên mắt anh sưng húp vì va đập, máu khô đóng vảy đen dưới mũi, hơi thở đứt quãng từng hồi ngắn ngủn. Từ khi ngửi thấy mùi mặn của biển cách đây hai cây số, lý trí anh đã chẳng còn hoạt động nữa; chỉ còn bản năng nguyên thủy nhất thúc đẩy anh tiến thêm từng mét một.',
      'Rồi anh nhìn thấy bến đá cũ hiện ra dưới màn sương xám.',
      'Và trên bến đá ấy, tựa vào cái trụ neo hoen gỉ, có một dáng người nhỏ bé đang ngồi co ro.',
      'Trái tim gần như đã đóng băng suốt cả năm trời trong lồng ngực Dũng bỗng đập thốc lên một nhịp dữ dội đến muốn vỡ tung. Thứ cảm xúc đã bị chiến tranh nghiền nát — niềm vui sướng vỡ òa pha lẫn nỗi sợ hãi tột cùng — tràn qua huyết quản anh như một luồng điện.',
      'Dũng: Thục Anh!',
      'Anh gào lên, giọng khàn đặc như bị cào rách. Thanh gỗ tuột khỏi tay rơi xuống mặt đường. Anh không còn cảm thấy cái chân đau nhức hay cơn choáng váng nữa, cứ thế lao bổ về phía bến đá, vấp ngã sóng soài xuống mặt bê tông làm đầu gối rách toạc, rồi lại lồm cồm đứng dậy chạy tiếp.',
      'Dũng: Thục Anh! Anh tới rồi! Thục Anh ơi!',
    ],
  },
  {
    id: 'h7-s2',
    chapterId: 'hoi-7',
    order: 21,
    title: 'Năm phút thôi mà…',
    emotionLabel: 'Vỡ nát · Tuyệt vọng tột cùng',
    pacingLabel: 'Chậm nghẹt, giọng run vỡ nức nở',
    stylePrompt:
      'Devastating emotional peak by a master Vietnamese storyteller. Sudden freezing dread as his steps slow, shattering into raw heartbroken pleading and choked sobs on "Không… không được…" and "Năm phút thôi mà…", then quiet trembling tenderness as he slips the blue hair tie onto her wrist.',
    femaleStylePrompt:
      'Quiet still Vietnamese female voice.',
    paragraphs: [
      'Dáng người nhỏ bé bên trụ neo vẫn không quay đầu lại. Không có tiếng trả lời cụt lủn quen thuộc. Không có cái liếc mắt hờn dỗi nào cả.',
      'Bước chân Dũng chậm dần lại khi chỉ còn cách em vài thước. Một luồng khí lạnh buốt chạy dọc sống lưng anh, lạnh hơn cả mùa đông hạt nhân ngoài kia. Anh quỵ gối xuống ngay trước mặt em, hai bàn tay đầy vết xước run rẩy vươn ra, chạm vào gò má em.',
      'Da em vẫn còn giữ lại một chút hơi ấm cực kỳ mong manh — cái hơi ấm vừa mới kịp rời đi trước khi anh tới được khúc cua kia.',
      'Chỉ chậm vài phút thôi.',
      'Hàng trăm cây số băng qua tro bụi, qua những cái chết của bạn bè, qua phóng xạ và đạn lạc, để rồi họ lỡ mất nhau chỉ trong vỏn vẹn vài nhịp thở cuối cùng.',
      'Dũng: Không… không được…',
      'Giọng Dũng vỡ nát. Anh luống cuống kéo em vào lòng, ôm chặt lấy thân hình nhẹ bẫng, mềm nhũn của em. Anh đặt tay lên cổ em, lên ngực em, điên cuồng tìm kiếm một nhịp đập dù là yếu ớt nhất. Chẳng có gì cả. Chỉ có sự im lặng tuyệt đối và vệt máu đen đã khô nơi khóe môi em.',
      'Dũng: Thục Anh, mở mắt ra nhìn anh đi… Em dậy đi, anh tới rồi mà! Anh có thất hứa đâu… Sao em không chờ anh thêm chút nữa hả? Năm phút thôi mà…',
      'Anh lắc nhẹ vai em, rồi lại sợ làm em đau nên lập tức dừng lại, chỉ biết siết chặt lấy em vào lồng ngực đang phập phồng dữ dội của mình. Gã đàn ông vốn luôn giữ khoảng cách, luôn dùng vẻ ngoài hời hợt để che giấu mọi tổn thương ấy giờ đây hoàn toàn sụp đổ. Không còn lớp vỏ bọc nào nữa. Dũng gục mặt xuống mái tóc rối bết đầy tro bụi của em, vai run lên dữ dội, những tiếng nấc nghẹn đặc bật ra từ cổ họng khô khốc, đắng ngắt và tuyệt vọng đến tận cùng.',
      'Em đã chết một mình ở đây. Lạnh lẽo, đau đớn, và nghĩ rằng anh không tới.',
      'Dũng run rẩy móc từ trong túi áo ngực ra sợi dây buộc tóc màu xanh nhạt, lặng lẽ lồng vào cổ tay gầy guộc, lạnh ngắt của em. Rồi anh kéo tấm áo khoác rách nát của chính mình lên, quấn chặt quanh người em như sợ gió biển sẽ làm em lạnh thêm nữa.',
    ],
  },
  {
    id: 'h7-s3',
    chapterId: 'hoi-7',
    order: 22,
    title: 'Vầng sáng trắng & lời hứa cũ',
    emotionLabel: 'Lắng đọng · Thanh thản ám ảnh',
    pacingLabel: 'Rất chậm, ngân vang ở câu kết',
    stylePrompt:
      'Solemn, transcendent Vietnamese literary audiobook finale. Awed quiet as the blinding white light rises over the black sea; deeply peaceful, tender whispered love on "Không sao rồi. Anh ở đây rồi. Lần này không lạc nữa đâu."; slow resonant stillness for the final haunting epitaph.',
    femaleStylePrompt:
      'Serene fading Vietnamese female voice.',
    paragraphs: [
      'Ngay khoảnh khắc đó, từ phía ngoài khơi xa tít tắp của vùng biển đen, bầu trời xám xịt bỗng nứt toác ra.',
      'Không còn còi báo động nào nữa. Đợt tấn công cuối cùng — đợt thanh trừng tổng lực nhằm xóa sổ hoàn toàn những dải đất ven biển còn sót lại khỏi bản đồ — rơi xuống trong sự im lặng rợn người. Một vầng sáng trắng xóa, chói lòa hơn vạn lần ánh mặt trời bùng nở ngay trên đường chân trời, nhanh chóng nuốt chửng mặt nước đen ngòm và lao thẳng về phía đất liền như một bức tường lửa khổng lồ.',
      'Dũng ngẩng đầu nhìn vầng sáng đang xóa nhòa mọi đường nét của thế giới trước mắt. Anh không đứng dậy, không tìm chỗ trốn, cũng chẳng còn thấy sợ.',
      'Anh cúi xuống, nhẹ nhàng áp trán mình vào vầng trán lạnh buốt của Thục Anh, siết vòng tay ôm em thật chặt, như thể chỉ cần ôm đủ chặt thì ngay cả cái chết cũng không thể tách hai người ra thêm một lần nào nữa.',
      'Dũng: Không sao rồi. Anh ở đây rồi. Lần này không lạc nữa đâu.',
      'Ánh sáng trắng tinh khiết và tàn nhẫn ập tới, nhấn chìm bến đá cũ, nhấn chìm con đường vắng, nhấn chìm đại dương đen kịt và cuốn sạch đi hai bóng người đang ôm chặt lấy nhau.',
      'Một giây sau, không còn tiếng gió, không còn tro bụi, cũng không còn bất kỳ dấu vết nào chứng minh rằng trên thế gian này từng có một câu lạc bộ ồn ào, những buổi chiều nắng gắt, hay hai con người đã đi qua tận cùng địa ngục chỉ để giữ một lời hứa cũ.',
    ],
  },
];
