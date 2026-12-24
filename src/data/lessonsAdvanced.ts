import type { LessonItem, RoleplayScenario, SrsCard } from '../types/laolearn';

interface MediaBundle {
  cultural: {
    greeting: string;
    market: string;
    cuisine: string;
    patuxai: string;
    office: string;
    scriptHeritage: string;
  };
  reading: {
    introName: string;
    howAreYou: string;
    askPrice: string;
    bargainPrice: string;
    orderFood: string;
    noChili: string;
  };
}

export function buildAdvancedLessons({ cultural, reading }: MediaBundle): LessonItem[] {
  return [
    {
      id: 'l7',
      order: 7,
      level: 'A2',
      titleVi: 'Khám bệnh & Sức khỏe',
      titleLao: 'ສຸຂະພາບ ແລະ ການປິ່ນປົວ',
      image: reading.howAreYou,
      imageAlt: 'Hai người bạn hỏi thăm sức khỏe trong không gian ấm cúng',
      culturalNote:
        'Ở trình độ A2, bạn bắt đầu nối câu bằng liên từ ເພາະວ່າ (bởi vì), ຕັ້ງແຕ່ (từ khi) và mô tả triệu chứng rõ ràng cho bác sĩ.',
      sentences: [
        {
          lao: 'ຂ້ອຍເປັນໄຂ້ ແລະ ເຈັບຄໍຕັ້ງແຕ່ມື້ວານ',
          vi: 'Tôi bị sốt và đau họng từ hôm qua.',
          sceneImage: reading.howAreYou,
          sceneAlt: 'Tình huống mô tả triệu chứng sức khỏe cho bác sĩ',
          sceneHint: 'Tình huống A2: Kể triệu chứng khi đi khám',
          segments: [
            { text: 'ຂ້ອຍ', latin: 'khoy', phoneticVi: 'khọi', meaning: 'Tôi', visualKey: 'word-person', mnemonicTip: 'Chủ ngữ ngôi thứ nhất.' },
            { text: 'ເປັນໄຂ້', latin: 'pen khai', phoneticVi: 'pên khạy', meaning: 'Bị sốt', visualKey: 'word-health', mnemonicTip: 'ເປັນ (bị/là) + ໄຂ້ (sốt).' },
            { text: 'ແລະ', latin: 'lae', phoneticVi: 'lẹ', meaning: 'Và', visualKey: 'word-hello', mnemonicTip: 'Liên từ nối hai vế câu.' },
            { text: 'ເຈັບຄໍ', latin: 'chep kho', phoneticVi: 'chếp kho', meaning: 'Đau họng', visualKey: 'word-health', mnemonicTip: 'ເຈັບ (đau) + ຄໍ (cổ họng).' },
            { text: 'ຕັ້ງແຕ່ມື້ວານ', latin: 'tang-tae mue-wan', phoneticVi: 'tặng-tè mự-van', meaning: 'Từ hôm qua', visualKey: 'word-time', mnemonicTip: 'ຕັ້ງແຕ່ (từ lúc) chỉ mốc thời gian bắt đầu.' },
          ],
        },
        {
          lao: 'ທ່ານໝໍແນະນຳໃຫ້ກິນຢາຫຼັງອາຫານ',
          vi: 'Bác sĩ khuyên nên uống thuốc sau bữa ăn.',
          sceneImage: cultural.office,
          sceneAlt: 'Bác sĩ tư vấn cách dùng thuốc và nghỉ ngơi',
          sceneHint: 'Chỉ dẫn A2: Lời khuyên dùng thuốc của bác sĩ',
          segments: [
            { text: 'ທ່ານໝໍ', latin: 'than-mo', phoneticVi: 'thàn-mỏ', meaning: 'Bác sĩ', visualKey: 'word-health', mnemonicTip: 'ທ່ານ là cách xưng hô trang trọng với người có chuyên môn.' },
            { text: 'ແນະນຳ', latin: 'nae-nam', phoneticVi: 'nẹ-năm', meaning: 'Khuyên / Hướng dẫn', visualKey: 'word-hello', mnemonicTip: 'Động từ “khuyên, giới thiệu”.' },
            { text: 'ໃຫ້ກິນຢາ', latin: 'hai kin ya', phoneticVi: 'hạy kin da', meaning: 'Cho uống thuốc', visualKey: 'word-health', mnemonicTip: 'Tiếng Lào dùng ກິນຢາ (ăn/uống thuốc).' },
            { text: 'ຫຼັງອາຫານ', latin: 'lang ahan', phoneticVi: 'lẳng a-hản', meaning: 'Sau bữa ăn', visualKey: 'word-food', mnemonicTip: 'ຫຼັງ (sau) + ອາຫານ (bữa ăn/thức ăn).' },
          ],
        },
      ],
      quiz: {
        q: 'Cụm từ "Bị sốt" trong tiếng Lào là gì?',
        options: [
          { text: 'ເປັນໄຂ້ (pên khạy)', correct: true },
          { text: 'ພັກຜ່ອນ (phắc-phòn)', correct: false },
          { text: 'ອອກກຳລັງກາຍ (ọc căm-lăng-cai)', correct: false },
        ],
      },
    },
    {
      id: 'l8',
      order: 8,
      level: 'A2',
      titleVi: 'Du lịch, Khách sạn & Thời tiết',
      titleLao: 'ການທ່ອງທ່ຽວ ແລະ ອາກາດ',
      image: cultural.patuxai,
      imageAlt: 'Khải Hoàn Môn Patuxai giữa nắng đẹp mùa khô ở Viêng Chăn',
      culturalNote:
        'Lào có hai mùa rõ rệt: ລະດູແລ້ງ (mùa khô, tháng 11–4) rất đẹp để du lịch và ລະດູຝົນ (mùa mưa, tháng 5–10).',
      sentences: [
        {
          lao: 'ຂ້ອຍໄດ້ຈອງຫ້ອງພັກສອງຄືນແລ້ວ',
          vi: 'Tôi đã đặt phòng nghỉ hai đêm rồi.',
          sceneImage: cultural.patuxai,
          sceneAlt: 'Lịch trình du lịch và nhận phòng khách sạn tại Viêng Chăn',
          sceneHint: 'Tình huống A2: Làm thủ tục nhận phòng khách sạn',
          segments: [
            { text: 'ຂ້ອຍໄດ້', latin: 'khoy dai', phoneticVi: 'khọi đạy', meaning: 'Tôi đã', visualKey: 'word-person', mnemonicTip: 'ໄດ້ đứng trước động từ nhấn mạnh hành động đã thực hiện.' },
            { text: 'ຈອງຫ້ອງພັກ', latin: 'chong hong phak', phoneticVi: 'choong họng phắc', meaning: 'Đặt phòng nghỉ', visualKey: 'word-direction', mnemonicTip: 'ຈອງ (đặt trước) + ຫ້ອງພັກ (phòng nghỉ).' },
            { text: 'ສອງຄືນແລ້ວ', latin: 'song khuen laeo', phoneticVi: 'xỏng khưn lẹo', meaning: 'Hai đêm rồi', visualKey: 'word-time', mnemonicTip: 'ຄືນ (đêm) + ແລ້ວ (rồi).' },
          ],
        },
        {
          lao: 'ລະດູແລ້ງອາກາດເຢັນສະບາຍ ເພາະວ່າບໍ່ມີຝົນ',
          vi: 'Mùa khô thời tiết mát mẻ dễ chịu bởi vì không có mưa.',
          sceneImage: cultural.patuxai,
          sceneAlt: 'Bầu trời trong xanh vào mùa khô tại Lào',
          sceneHint: 'Mô tả A2: Dùng liên từ nguyên nhân “ເພາະວ່າ”',
          segments: [
            { text: 'ລະດູແລ້ງ', latin: 'ladu laeng', phoneticVi: 'lạ-đu lẹng', meaning: 'Mùa khô', visualKey: 'word-direction', mnemonicTip: 'ລະດູ (mùa) + ແລ້ງ (khô hanh).' },
            { text: 'ອາກາດເຢັນສະບາຍ', latin: 'akat yen sabai', phoneticVi: 'a-cạt dên xạ-bai', meaning: 'Thời tiết mát dễ chịu', visualKey: 'word-direction', mnemonicTip: 'ເຢັນ (mát) + ສະບາຍ (thoải mái).' },
            { text: 'ເພາະວ່າ', latin: 'pho-wa', phoneticVi: 'phọ-và', meaning: 'Bởi vì', visualKey: 'word-hello', mnemonicTip: 'Liên từ nối mệnh đề nguyên nhân quan trọng ở mức A2.' },
            { text: 'ບໍ່ມີຝົນ', latin: 'bo mi fon', phoneticVi: 'bò mi phổn', meaning: 'Không có mưa', visualKey: 'word-direction', mnemonicTip: 'ບໍ່ມີ (không có) + ຝົນ (mưa).' },
          ],
        },
      ],
      quiz: {
        q: 'Liên từ "Bởi vì" dùng để giải thích nguyên nhân trong tiếng Lào là từ nào?',
        options: [
          { text: 'ເພາະວ່າ (phọ-và)', correct: true },
          { text: 'ແຕ່ວ່າ (tè-và)', correct: false },
          { text: 'ຖ້າຫາກວ່າ (thạ-hạc-và)', correct: false },
        ],
      },
    },
    {
      id: 'l9',
      order: 9,
      level: 'B1',
      titleVi: 'Văn hóa, Di sản & Môi trường',
      titleLao: 'ວັດທະນະທຳ ແລະ ສິ່ງແວດລ້ອມ',
      image: cultural.scriptHeritage,
      imageAlt: 'Di sản chữ viết và văn hóa truyền thống Lào',
      culturalNote:
        'Từ cấp B1, tiếng Lào sử dụng nhiều danh từ trừu tượng bắt đầu bằng ການ- (sự/việc + động từ) và ຄວາມ- (tính/sự + tính từ), cùng các từ gốc Pali-Sanskrit như ວັດທະນະທຳ (văn hóa).',
      sentences: [
        {
          lao: 'ພວກເຮົາຄວນຊ່ວຍກັນປົກປັກຮັກສາສິ່ງແວດລ້ອມ',
          vi: 'Chúng ta nên cùng nhau gìn giữ và bảo vệ môi trường.',
          sceneImage: cultural.scriptHeritage,
          sceneAlt: 'Gìn giữ thiên nhiên và bản sắc văn hóa cộng đồng',
          sceneHint: 'Chủ đề B1: Trách nhiệm cộng đồng với môi trường',
          segments: [
            { text: 'ພວກເຮົາຄວນ', latin: 'phuak-hao khuan', phoneticVi: 'phuộc-hâu khuôn', meaning: 'Chúng ta nên', visualKey: 'word-society', mnemonicTip: 'ຄວນ (nên) dùng để đưa ra lời khuyên hoặc kiến nghị.' },
            { text: 'ຊ່ວຍກັນ', latin: 'suai kan', phoneticVi: 'xuồi căn', meaning: 'Cùng nhau giúp sức', visualKey: 'word-society', mnemonicTip: 'ກັນ mang nghĩa tương hỗ “cùng nhau”.' },
            { text: 'ປົກປັກຮັກສາ', latin: 'pok-pak haksa', phoneticVi: 'pốc-pắc hắc-xả', meaning: 'Gìn giữ / Bảo vệ', visualKey: 'word-society', mnemonicTip: 'Động từ ghép trang trọng rất phổ biến trong văn nói và báo chí Lào.' },
            { text: 'ສິ່ງແວດລ້ອມ', latin: 'sing-waet-lom', phoneticVi: 'xìng-vẹt-lọm', meaning: 'Môi trường', visualKey: 'word-society', mnemonicTip: 'ສິ່ງ (vật) + ແວດລ້ອມ (bao quanh).' },
          ],
        },
        {
          lao: 'ການແລກປ່ຽນວັດທະນະທຳຊ່ວຍສ້າງຄວາມເຂົ້າໃຈ',
          vi: 'Giao lưu văn hóa giúp xây dựng sự thấu hiểu lẫn nhau.',
          sceneImage: cultural.greeting,
          sceneAlt: 'Giao lưu văn hóa hữu nghị giữa các cộng đồng',
          sceneHint: 'Cấu trúc B1: Danh từ hóa với ການ- và ຄວາມ-',
          segments: [
            { text: 'ການແລກປ່ຽນ', latin: 'kan laek-pian', phoneticVi: 'can lẹc-piền', meaning: 'Sự giao lưu / Trao đổi', visualKey: 'word-society', mnemonicTip: 'Tiền tố ການ- biến động từ ແລກປ່ຽນ thành danh từ.' },
            { text: 'ວັດທະນະທຳ', latin: 'watthanatham', phoneticVi: 'vắt-thạ-nạ-thăm', meaning: 'Văn hóa', visualKey: 'word-society', mnemonicTip: 'Từ mượn gốc Pali rất hay gặp từ B1 trở lên.' },
            { text: 'ຊ່ວຍສ້າງ', latin: 'suai sang', phoneticVi: 'xuồi xạng', meaning: 'Giúp xây dựng', visualKey: 'word-society', mnemonicTip: 'ຊ່ວຍ (giúp) + ສ້າງ (xây dựng).' },
            { text: 'ຄວາມເຂົ້າໃຈ', latin: 'khwam khao-chai', phoneticVi: 'khoam khậu-chay', meaning: 'Sự thấu hiểu', visualKey: 'word-society', mnemonicTip: 'Tiền tố ຄວາມ- tạo danh từ trừu tượng chỉ nhận thức/trạng thái.' },
          ],
        },
      ],
      quiz: {
        q: 'Tiền tố nào trong tiếng Lào dùng để chuyển tính từ/trạng thái thành danh từ trừu tượng (như "Sự thấu hiểu")?',
        options: [
          { text: 'ຄວາມ- (khoam-)', correct: true },
          { text: 'ກຳລັງ- (căm-lăng-)', correct: false },
          { text: 'ຕັ້ງແຕ່- (tặng-tè-)', correct: false },
        ],
      },
    },
    {
      id: 'l10',
      order: 10,
      level: 'B1',
      titleVi: 'Trình bày Quan điểm & Giải pháp',
      titleLao: 'ການສະແດງຄວາມຄິດເຫັນ',
      image: cultural.office,
      imageAlt: 'Trao đổi và trình bày ý kiến chuyên nghiệp tại nơi làm việc',
      culturalNote:
        'Người Lào coi trọng sự lịch thiệp khi phản biện: nên mở đầu bằng ຕາມຄວາມຄິດເຫັນຂອງຂ້ອຍ (theo quan điểm của tôi) trước khi nêu đề xuất.',
      sentences: [
        {
          lao: 'ຕາມຄວາມຄິດເຫັນຂອງຂ້ອຍ ພວກເຮົາຄວນປຽບທຽບທາງເລືອກກ່ອນ',
          vi: 'Theo quan điểm của tôi, chúng ta nên so sánh các phương án trước.',
          sceneImage: cultural.office,
          sceneAlt: 'Thảo luận các phương án tối ưu trong buổi họp nhóm',
          sceneHint: 'Kỹ năng B1: Mở đầu ý kiến cá nhân lịch sự',
          segments: [
            { text: 'ຕາມຄວາມຄິດເຫັນຂອງຂ້ອຍ', latin: 'tam khwam khit-hen khong khoy', phoneticVi: 'tam khoam khít-hển khỏng khọi', meaning: 'Theo quan điểm của tôi', visualKey: 'word-society', mnemonicTip: 'Cụm mở câu chuẩn mực để trình bày ý kiến ở trình độ B1.' },
            { text: 'ພວກເຮົາຄວນ', latin: 'phuak-hao khuan', phoneticVi: 'phuộc-hâu khuôn', meaning: 'Chúng ta nên', visualKey: 'word-work', mnemonicTip: 'Diễn đạt đề nghị mang tính xây dựng.' },
            { text: 'ປຽບທຽບ', latin: 'piap-thiap', phoneticVi: 'piệp-thiệp', meaning: 'So sánh', visualKey: 'word-society', mnemonicTip: 'Động từ “so sánh, đối chiếu”.' },
            { text: 'ທາງເລືອກກ່ອນ', latin: 'thang-lueak kon', phoneticVi: 'thang-lược còn', meaning: 'Các phương án trước', visualKey: 'word-business', mnemonicTip: 'ທາງ (con đường) + ເລືອກ (chọn) = phương án lựa chọn.' },
          ],
        },
        {
          lao: 'ຂ້ອຍສະໜັບສະໜູນແຜນການນີ້ ເພາະມັນແກ້ໄຂບັນຫາໄດ້ໂດຍໄວ',
          vi: 'Tôi ủng hộ kế hoạch này vì nó giải quyết vấn đề một cách nhanh chóng.',
          sceneImage: cultural.office,
          sceneAlt: 'Đồng thuận giải pháp và phân công thực hiện kế hoạch',
          sceneHint: 'Kỹ năng B1: Bày tỏ sự ủng hộ kèm lý do',
          segments: [
            { text: 'ຂ້ອຍສະໜັບສະໜູນ', latin: 'khoy sanap-sanun', phoneticVi: 'khọi xạ-nắp-xạ-nủn', meaning: 'Tôi ủng hộ', visualKey: 'word-society', mnemonicTip: 'Từ trang trọng biểu thị sự đồng tình, hậu thuẫn.' },
            { text: 'ແຜນການນີ້', latin: 'phaen-kan ni', phoneticVi: 'phẻn-can nị', meaning: 'Kế hoạch này', visualKey: 'word-business', mnemonicTip: 'ແຜນການ = kế hoạch.' },
            { text: 'ເພາະມັນ', latin: 'pho man', phoneticVi: 'phọ măn', meaning: 'Vì nó', visualKey: 'word-hello', mnemonicTip: 'ເພາະ (vì) + ມັນ (nó).' },
            { text: 'ແກ້ໄຂບັນຫາ', latin: 'kae-khai banha', phoneticVi: 'kẹ-khảy băn-hả', meaning: 'Giải quyết vấn đề', visualKey: 'word-business', mnemonicTip: 'Cụm động-danh từ cốt lõi trong công việc và nghị luận.' },
            { text: 'ໄດ້ໂດຍໄວ', latin: 'dai doi wai', phoneticVi: 'đạy đôi vay', meaning: 'Được nhanh chóng', visualKey: 'word-time', mnemonicTip: 'ໂດຍໄວ = một cách nhanh chóng, kịp thời.' },
          ],
        },
      ],
      quiz: {
        q: 'Cụm từ "Giải quyết vấn đề" trong tiếng Lào nói như thế nào?',
        options: [
          { text: 'ແກ້ໄຂບັນຫາ (kẹ-khảy băn-hả)', correct: true },
          { text: 'ປົກປັກຮັກສາ (pốc-pắc hắc-xả)', correct: false },
          { text: 'ຈອງຫ້ອງພັກ (choong họng phắc)', correct: false },
        ],
      },
    },
    {
      id: 'l11',
      order: 11,
      level: 'B2',
      titleVi: 'Đàm phán Hợp đồng & Kinh doanh',
      titleLao: 'ການເຈລະຈາທຸລະກິດ',
      image: cultural.office,
      imageAlt: 'Đàm phán hợp đồng và hợp tác kinh doanh chuyên nghiệp',
      culturalNote:
        'Ở trình độ B2, bạn làm chủ ngôn ngữ thương mại: phân tích rủi ro (ຄວາມສ່ຽງ), tối ưu chi phí (ຕົ້ນທຶນ) và thảo luận điều khoản hợp đồng (ເງື່ອນໄຂສັນຍາ).',
      sentences: [
        {
          lao: 'ພວກເຮົາຕ້ອງວິເຄາະຄວາມສ່ຽງ ແລະ ງົບປະມານກ່ອນລົງນາມໃນສັນຍາ',
          vi: 'Chúng ta phải phân tích rủi ro và ngân sách trước khi ký kết hợp đồng.',
          sceneImage: cultural.office,
          sceneAlt: 'Rà soát ngân sách và các điều khoản trước khi ký hợp đồng',
          sceneHint: 'Thương mại B2: Thẩm định rủi ro & ngân sách',
          segments: [
            { text: 'ພວກເຮົາຕ້ອງວິເຄາະ', latin: 'phuak-hao tong wikho', phoneticVi: 'phuộc-hâu tọng vi-khọ', meaning: 'Chúng ta phải phân tích', visualKey: 'word-academic', mnemonicTip: 'ວິເຄາະ (phân tích) dùng nhiều trong kinh tế và học thuật.' },
            { text: 'ຄວາມສ່ຽງ', latin: 'khwam siang', phoneticVi: 'khoam xiềng', meaning: 'Rủi ro', visualKey: 'word-business', mnemonicTip: 'ສ່ຽງ = mạo hiểm, rủi ro.' },
            { text: 'ແລະ', latin: 'lae', phoneticVi: 'lẹ', meaning: 'Và', visualKey: 'word-hello', mnemonicTip: 'Liên từ nối hai danh từ.' },
            { text: 'ງົບປະມານ', latin: 'ngop-paman', phoneticVi: 'ngốp-pạ-man', meaning: 'Ngân sách', visualKey: 'word-business', mnemonicTip: 'Từ chuyên ngành tài chính – kế hoạch.' },
            { text: 'ກ່ອນລົງນາມໃນສັນຍາ', latin: 'kon long-nam nai sanya', phoneticVi: 'còn lông-nam nay xẳn-nha', meaning: 'Trước khi ký kết hợp đồng', visualKey: 'word-business', mnemonicTip: 'ລົງນາມ là cách nói trang trọng của “ký tên” (thay cho ເຊັນ).' },
          ],
        },
        {
          lao: 'ຄວາມໂປ່ງໃສໃນການເຈລະຈາຊ່ວຍເພີ່ມປະສິດທິພາບການຮ່ວມມື',
          vi: 'Tính minh bạch trong đàm phán giúp nâng cao hiệu quả hợp tác.',
          sceneImage: cultural.market,
          sceneAlt: 'Mở rộng hợp tác thương mại và xuất khẩu bền vững',
          sceneHint: 'Thương mại B2: Minh bạch & hiệu quả hợp tác',
          segments: [
            { text: 'ຄວາມໂປ່ງໃສ', latin: 'khwam pong-sai', phoneticVi: 'khoam pồng-xảy', meaning: 'Tính minh bạch', visualKey: 'word-business', mnemonicTip: 'ໂປ່ງ (thông thoáng) + ໃສ (trong suốt) = minh bạch.' },
            { text: 'ໃນການເຈລະຈາ', latin: 'nai kan chelacha', phoneticVi: 'nay can chê-lạ-cha', meaning: 'Trong việc đàm phán', visualKey: 'word-business', mnemonicTip: 'ເຈລະຈາ dùng cho đàm phán thương mại hoặc ngoại giao.' },
            { text: 'ຊ່ວຍເພີ່ມ', latin: 'suai phoem', phoneticVi: 'xuồi phờm', meaning: 'Giúp gia tăng', visualKey: 'word-business', mnemonicTip: 'ເພີ່ມ = tăng thêm.' },
            { text: 'ປະສິດທິພາບການຮ່ວມມື', latin: 'pasitthiphap kan huam-mue', phoneticVi: 'pạ-xít-thi-phạp can huồm-mư', meaning: 'Hiệu quả hợp tác', visualKey: 'word-business', mnemonicTip: 'Cụm danh từ học thuật/doanh nghiệp điển hình bậc B2.' },
          ],
        },
      ],
      quiz: {
        q: 'Động từ trang trọng nào mang nghĩa "Ký kết (hợp đồng)" ở trình độ B2?',
        options: [
          { text: 'ລົງນາມ (lông-nam)', correct: true },
          { text: 'ຕິດຕໍ່ (tít-tò)', correct: false },
          { text: 'ພັກຜ່ອນ (phắc-phòn)', correct: false },
        ],
      },
    },
    {
      id: 'l12',
      order: 12,
      level: 'C1',
      titleVi: 'Chính sách, Nghị luận & Ngoại giao',
      titleLao: 'ນະໂຍບາຍ ແລະ ການຮ່ວມມືສາກົນ',
      image: cultural.patuxai,
      imageAlt: 'Khải Hoàn Môn Patuxai — biểu tượng ngoại giao và phát triển của Lào',
      culturalNote:
        'Ở trình độ C1, văn phong trang trọng tiếng Lào kết hợp chặt chẽ thuật ngữ Pali-Sanskrit (ສະຖຽນລະພາບ, ວິໄສທັດ, ກົນໄກ) cùng cấu trúc nhượng bộ ເຖິງແມ່ນວ່າ...ແຕ່... và lập luận khách quan.',
      sentences: [
        {
          lao: 'ການປະຕິຮູບກົນໄກບໍລິຫານສອດຄ່ອງກັບວິໄສທັດການພັດທະນາແບບຍືນຍົງ',
          vi: 'Cải cách cơ chế quản trị phù hợp với tầm nhìn phát triển bền vững.',
          sceneImage: cultural.patuxai,
          sceneAlt: 'Diễn đàn chính sách và tầm nhìn phát triển khu vực tại Viêng Chăn',
          sceneHint: 'Nghị luận C1: Cấu trúc thuật ngữ chính sách & tầm nhìn',
          segments: [
            { text: 'ການປະຕິຮູບ', latin: 'kan patihup', phoneticVi: 'can pạ-ti-hụp', meaning: 'Công cuộc cải cách', visualKey: 'word-academic', mnemonicTip: 'Thuật ngữ hành chính – chính sách bậc C1.' },
            { text: 'ກົນໄກບໍລິຫານ', latin: 'konkai bolihan', phoneticVi: 'côn-cay bo-li-hản', meaning: 'Cơ chế quản trị', visualKey: 'word-academic', mnemonicTip: 'ກົນໄກ (cơ chế) + ບໍລິຫານ (quản trị/điều hành).' },
            { text: 'ສອດຄ່ອງກັບ', latin: 'sot-khong kap', phoneticVi: 'xọt-khoòng cặp', meaning: 'Phù hợp / Nhất quán với', visualKey: 'word-academic', mnemonicTip: 'Động từ liên kết chuẩn trong văn bản pháp quy và học thuật.' },
            { text: 'ວິໄສທັດ', latin: 'wisaithat', phoneticVi: 'vi-xảy-thắt', meaning: 'Tầm nhìn chiến lược', visualKey: 'word-academic', mnemonicTip: 'Thuật ngữ cấp cao về định hướng dài hạn.' },
            { text: 'ການພັດທະນາແບບຍືນຍົງ', latin: 'kan phatthana baep yuen-yong', phoneticVi: 'can phắt-thạ-na bẹp dưn-nhông', meaning: 'Phát triển bền vững', visualKey: 'word-society', mnemonicTip: 'Cụm từ tiêu chuẩn trong các văn kiện ASEAN và Liên Hợp Quốc.' },
          ],
        },
        {
          lao: 'ເຖິງແມ່ນຈະມີອຸປະສັກ ແຕ່ການເຊື່ອມໂຍງພາກພື້ນຍັງຮັກສາສະຖຽນລະພາບໄວ້ໄດ້',
          vi: 'Mặc dù còn nhiều rào cản, nhưng quá trình hội nhập khu vực vẫn duy trì được sự ổn định.',
          sceneImage: cultural.scriptHeritage,
          sceneAlt: 'Hội nhập khu vực và hợp tác quốc tế bền vững',
          sceneHint: 'Nghị luận C1: Câu phức nhượng bộ “ເຖິງແມ່ນ... ແຕ່...”',
          segments: [
            { text: 'ເຖິງແມ່ນຈະມີອຸປະສັກ', latin: 'thoeng-maen cha mi upasak', phoneticVi: 'thởng-mèn chạ mi u-pạ-xắc', meaning: 'Mặc dù sẽ có rào cản', visualKey: 'word-academic', mnemonicTip: 'Cặp liên từ nhượng bộ bậc C1: ເຖິງແມ່ນ... ແຕ່... (mặc dù... nhưng...).' },
            { text: 'ແຕ່', latin: 'tae', phoneticVi: 'tè', meaning: 'Nhưng', visualKey: 'word-hello', mnemonicTip: 'Đi cặp với ເຖິງແມ່ນ: “mặc dù... nhưng...”.' },
            { text: 'ການເຊື່ອມໂຍງພາກພື້ນ', latin: 'kan sueam-nyong phak-phuen', phoneticVi: 'can xườm-nhông phạc-phựn', meaning: 'Hội nhập khu vực', visualKey: 'word-society', mnemonicTip: 'ເຊື່ອມໂຍງ (liên kết/hội nhập) + ພາກພື້ນ (khu vực).' },
            { text: 'ຍັງຮັກສາ', latin: 'nyang haksa', phoneticVi: 'nhăng hắc-xả', meaning: 'Vẫn duy trì', visualKey: 'word-academic', mnemonicTip: 'ຍັງ (vẫn) + ຮັກສາ (duy trì/giữ vững).' },
            { text: 'ສະຖຽນລະພາບໄວ້ໄດ້', latin: 'sathianlaphap wai dai', phoneticVi: 'xạ-thiển-lạ-phạp vạy đạy', meaning: 'Được sự ổn định', visualKey: 'word-academic', mnemonicTip: 'ສະຖຽນລະພາບ chỉ sự ổn định vĩ mô; ໄວ້ໄດ້ diễn tả duy trì thành công.' },
          ],
        },
      ],
      quiz: {
        q: 'Thuật ngữ C1 nào mang nghĩa "Sự ổn định (kinh tế, chính trị vĩ mô)"?',
        options: [
          { text: 'ສະຖຽນລະພາບ (xạ-thiển-lạ-phạp)', correct: true },
          { text: 'ສົມມຸດຕິຖານ (xổm-mút-ti-thản)', correct: false },
          { text: 'ອຸປະສັກ (u-pạ-xắc)', correct: false },
        ],
      },
    },
  ];
}

export function buildAdvancedSrsCards({ cultural, reading }: MediaBundle): SrsCard[] {
  return [
    {
      id: 'c19',
      kind: 'Từ vựng',
      level: 'A2',
      front: 'ສຸຂະພາບ',
      vi: 'Sức khỏe',
      phonetic: 'sukhaphap • xu-khạ-phạp',
      image: reading.howAreYou,
      imageAlt: 'Hỏi thăm sức khỏe',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c20',
      kind: 'Từ vựng',
      level: 'A2',
      front: 'ເພາະວ່າ',
      vi: 'Bởi vì (liên từ nguyên nhân)',
      phonetic: 'pho-wa • phọ-và',
      image: cultural.patuxai,
      imageAlt: 'Liên từ nối câu trình độ A2',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c21',
      kind: 'Từ vựng',
      level: 'A2',
      front: 'ປະສົບການ',
      vi: 'Kinh nghiệm / Trải nghiệm',
      phonetic: 'pasop-kan • pạ-xốp-can',
      image: cultural.office,
      imageAlt: 'Kinh nghiệm làm việc thực tế',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c22',
      kind: 'Từ vựng',
      level: 'B1',
      front: 'ວັດທະນະທຳ',
      vi: 'Văn hóa',
      phonetic: 'watthanatham • vắt-thạ-nạ-thăm',
      image: cultural.scriptHeritage,
      imageAlt: 'Văn hóa truyền thống Lào',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c23',
      kind: 'Từ vựng',
      level: 'B1',
      front: 'ສິ່ງແວດລ້ອມ',
      vi: 'Môi trường',
      phonetic: 'sing-waet-lom • xìng-vẹt-lọm',
      image: cultural.patuxai,
      imageAlt: 'Bảo vệ môi trường xanh',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c24',
      kind: 'Mẫu câu',
      level: 'B1',
      front: 'ຕາມຄວາມຄິດເຫັນຂອງຂ້ອຍ',
      vi: 'Theo quan điểm của tôi',
      phonetic: 'tam khwam khit-hen khong khoy • tam khoam khít-hển khỏng khọi',
      image: cultural.office,
      imageAlt: 'Trình bày quan điểm trong cuộc họp',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c25',
      kind: 'Từ vựng',
      level: 'B2',
      front: 'ເສດຖະກິດ',
      vi: 'Kinh tế',
      phonetic: 'setthakit • xệt-thạ-kít',
      image: cultural.office,
      imageAlt: 'Phân tích kinh tế và thị trường',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c26',
      kind: 'Từ vựng',
      level: 'B2',
      front: 'ຄວາມໂປ່ງໃສ',
      vi: 'Tính minh bạch',
      phonetic: 'khwam pong-sai • khoam pồng-xảy',
      image: cultural.office,
      imageAlt: 'Minh bạch trong quản trị và đàm phán',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c27',
      kind: 'Từ vựng',
      level: 'B2',
      front: 'ປະສິດທິພາບ',
      vi: 'Hiệu quả / Hiệu suất',
      phonetic: 'pasitthiphap • pạ-xít-thi-phạp',
      image: cultural.office,
      imageAlt: 'Tối ưu hiệu quả công việc',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c28',
      kind: 'Từ vựng',
      level: 'C1',
      front: 'ສະຖຽນລະພາບ',
      vi: 'Sự ổn định (vĩ mô)',
      phonetic: 'sathianlaphap • xạ-thiển-lạ-phạp',
      image: cultural.patuxai,
      imageAlt: 'Ổn định kinh tế xã hội vĩ mô',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c29',
      kind: 'Từ vựng',
      level: 'C1',
      front: 'ວິຈາລະນະຍານ',
      vi: 'Tư duy phản biện',
      phonetic: 'wichalananyan • vi-cha-lạ-nạ-nhan',
      image: cultural.scriptHeritage,
      imageAlt: 'Tư duy phân tích phản biện bậc C1',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
    {
      id: 'c30',
      kind: 'Từ vựng',
      level: 'C1',
      front: 'ການປະຕິຮູບ',
      vi: 'Cải cách (hành chính / cơ chế)',
      phonetic: 'kan patihup • can pạ-ti-hụp',
      image: cultural.patuxai,
      imageAlt: 'Cải cách cơ chế và chính sách',
      reps: 0,
      interval: 0,
      ef: 2.5,
    },
  ];
}

export function buildAdvancedScenarios({ cultural, reading }: MediaBundle): RoleplayScenario[] {
  return [
    {
      id: 'clinic',
      level: 'A2',
      title: 'Khám bệnh tại phòng khám',
      sub: 'Sức khỏe & Đời sống · A2',
      context: 'Bạn đang mô tả triệu chứng sốt và đau họng với bác sĩ ở Viêng Chăn.',
      image: reading.howAreYou,
      imageAlt: 'Tình huống thăm khám sức khỏe',
      botLao: 'ສະບາຍດີ, ເຈົ້າມີອາການແນວໃດແດ່?',
      botVi: 'Xin chào, bạn có những triệu chứng như thế nào?',
      suggestions: [
        {
          lao: 'ຂ້ອຍເປັນໄຂ້ ແລະ ເຈັບຄໍຕັ້ງແຕ່ມື້ວານ',
          vi: 'Tôi bị sốt và đau họng từ hôm qua',
          replyLao: 'ບໍ່ຕ້ອງກັງວົນ, ກິນຢາຫຼັງອາຫານ ແລະ ພັກຜ່ອນຫຼາຍໆເດີ້.',
          replyVi: 'Đừng lo lắng, uống thuốc sau bữa ăn và nghỉ ngơi nhiều nhé.',
        },
        {
          lao: 'ຂ້ອຍເຈັບຫົວໜ້ອຍໜຶ່ງ ຂໍຢາແກ້ປວດແດ່',
          vi: 'Tôi hơi đau đầu, xin cho ít thuốc giảm đau',
          replyLao: 'ໂດຍ, ດື່ມນ້ຳອຸ່ນຫຼາຍໆນຳເດີ້.',
          replyVi: 'Vâng, nhớ uống nhiều nước ấm nữa nhé.',
        },
      ],
    },
    {
      id: 'interview',
      level: 'B1',
      title: 'Phỏng vấn việc làm',
      sub: 'Sự nghiệp & Kỹ năng · B1',
      context: 'Bạn đang trả lời nhà tuyển dụng về kinh nghiệm và lý do ứng tuyển tại Lào.',
      image: cultural.office,
      imageAlt: 'Buổi phỏng vấn tuyển dụng chuyên nghiệp tại văn phòng',
      botLao: 'ເຈົ້າຊ່ວຍແນະນຳປະສົບການເຮັດວຽກ ແລະ ເຫດຜົນທີ່ສະໝັກຕຳແໜ່ງນີ້ແດ່.',
      botVi: 'Bạn hãy giới thiệu kinh nghiệm làm việc và lý do ứng tuyển vị trí này nhé.',
      suggestions: [
        {
          lao: 'ຂ້ອຍມີປະສົບການສາມປີ ແລະ ຢາກຮ່ວມມືພັດທະນາໂຄງການກັບທີມ',
          vi: 'Tôi có ba năm kinh nghiệm và muốn hợp tác phát triển dự án cùng đội ngũ',
          replyLao: 'ດີຫຼາຍ! ຄວາມຮັບຜິດຊອບ ແລະ ທັກສະການສື່ສານຂອງເຈົ້າໜ້າປະທັບໃຈ.',
          replyVi: 'Rất tốt! Tinh thần trách nhiệm và kỹ năng giao tiếp của bạn rất ấn tượng.',
        },
        {
          lao: 'ຂ້ອຍເຊື່ອວ່ານີ້ແມ່ນໂອກາດດີທີ່ຈະນຳໃຊ້ຄວາມຮູ້ຂອງຂ້ອຍ',
          vi: 'Tôi tin đây là cơ hội tốt để vận dụng kiến thức của mình',
          replyLao: 'ພວກເຮົາຈະພິຈາລະນາ ແລະ ແຈ້ງຜົນໃຫ້ຊາບພາຍໃນອາທິດນີ້.',
          replyVi: 'Chúng tôi sẽ cân nhắc và thông báo kết quả trong tuần này.',
        },
      ],
    },
    {
      id: 'negotiation',
      level: 'B2',
      title: 'Đàm phán hợp đồng',
      sub: 'Thương mại & Doanh nghiệp · B2',
      context: 'Bạn trao đổi điều khoản thanh toán, ngân sách và tiến độ với đối tác Lào.',
      image: cultural.office,
      imageAlt: 'Cuộc họp đàm phán hợp đồng giữa hai doanh nghiệp',
      botLao: 'ກ່ຽວກັບເງື່ອນໄຂສັນຍາສະບັບນີ້ ຝ່າຍທ່ານມີຂໍ້ສະເໜີປັບປຸງແນວໃດ?',
      botVi: 'Về các điều khoản của bản hợp đồng này, phía quý vị có đề xuất điều chỉnh gì không?',
      suggestions: [
        {
          lao: 'ພວກເຮົາສະເໜີຂະຫຍາຍກຳນົດເວລາສົ່ງມອບ ເພື່ອຮັບປະກັນຄຸນນະພາບສູງສຸດ',
          vi: 'Chúng tôi đề xuất gia hạn thời điểm bàn giao để đảm bảo chất lượng cao nhất',
          replyLao: 'ຂໍ້ສະເໜີນີ້ມີເຫດຜົນ, ພວກເຮົາສາມາດບັນລຸຂໍ້ຕົກລົງຮ່ວມກັນໄດ້.',
          replyVi: 'Đề xuất này rất hợp lý, chúng ta có thể đạt được thỏa thuận chung.',
        },
        {
          lao: 'ພວກເຮົາຄວນວິເຄາະຄວາມສ່ຽງ ແລະ ຕົ້ນທຶນຢ່າງໂປ່ງໃສກ່ອນລົງນາມ',
          vi: 'Chúng ta nên phân tích rủi ro và chi phí một cách minh bạch trước khi ký kết',
          replyLao: 'ເຫັນດີຢ່າງຍິ່ງ, ຄວາມໂປ່ງໃສຊ່ວຍສ້າງຄວາມເຊື່ອໝັ້ນໄລຍະຍາວ.',
          replyVi: 'Hoàn toàn nhất trí, sự minh bạch giúp tạo dựng niềm tin lâu dài.',
        },
      ],
    },
    {
      id: 'conference',
      level: 'C1',
      title: 'Diễn đàn Hợp tác Quốc tế',
      sub: 'Chính sách & Ngoại giao · C1',
      context: 'Bạn phát biểu tham luận về chuyển đổi số và phát triển bền vững tại hội nghị Việt – Lào.',
      image: cultural.patuxai,
      imageAlt: 'Khải Hoàn Môn Patuxai biểu trưng cho hợp tác khu vực ASEAN',
      botLao: 'ໃນນາມຜູ້ແທນ ທ່ານປະເມີນແນວໃດຕໍ່ບົດບາດຂອງນະວັດຕະກຳຕໍ່ການເຊື່ອມໂຍງພາກພື້ນ?',
      botVi: 'Với tư cách đại biểu, ông/bà đánh giá thế nào về vai trò của đổi mới sáng tạo đối với hội nhập khu vực?',
      suggestions: [
        {
          lao: 'ນະວັດຕະກຳ ແລະ ການປະຕິຮູບກົນໄກຊ່ວຍຍົກລະດັບຂີດຄວາມສາມາດແຂ່ງຂັນຢ່າງຍືນຍົງ',
          vi: 'Đổi mới sáng tạo và cải cách cơ chế giúp nâng tầm năng lực cạnh tranh bền vững',
          replyLao: 'ຂໍຊົມເຊີຍທັດສະນະອັນເລິກເຊິ່ງ, ມັນສອດຄ່ອງກັບວິໄສທັດປະຊາຄົມອາຊຽນຢ່າງແທ້ຈິງ.',
          replyVi: 'Xin biểu dương góc nhìn sâu sắc này, hoàn toàn nhất quán với tầm nhìn Cộng đồng ASEAN.',
        },
        {
          lao: 'ເຖິງແມ່ນຈະມີອຸປະສັກ ແຕ່ຄວາມເປັນເອກະພາບໃນນະໂຍບາຍຈະຮັບປະກັນສະຖຽນລະພາບ',
          vi: 'Mặc dù còn rào cản nhưng sự đồng thuận chính sách sẽ đảm bảo ổn định vĩ mô',
          replyLao: 'ກອງປະຊຸມຂໍບັນທຶກຂໍ້ສະເໜີດັ່ງກ່າວໄວ້ໃນມະຕິສະຫຼຸບສັງລວມ.',
          replyVi: 'Hội nghị xin ghi nhận kiến nghị trên vào nghị quyết tổng kết.',
        },
      ],
    },
  ];
}
