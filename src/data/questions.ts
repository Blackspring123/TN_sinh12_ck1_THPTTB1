import { Question, TopicInfo } from '../types';

export const TOPICS: TopicInfo[] = [
  { id: 'dna-replication', order: 1, title: 'DNA & Tái bản DNA', shortTitle: 'DNA & Tái bản' },
  { id: 'gene-expression', order: 2, title: 'Gene, hệ gene & Truyền thông tin di truyền', shortTitle: 'Gene & Hệ gene' },
  { id: 'operon-lac', order: 3, title: 'Điều hòa biểu hiện gene (Operon Lac)', shortTitle: 'Operon Lac' },
  { id: 'gene-mutation', order: 4, title: 'Đột biến gene', shortTitle: 'Đột biến gene' },
  { id: 'gene-tech', order: 5, title: 'Công nghệ gene', shortTitle: 'Công nghệ gene' },
  { id: 'dna-extraction', order: 6, title: 'Thực hành tách chiết DNA', shortTitle: 'Tách chiết DNA' },
  { id: 'chromosome-structure', order: 7, title: 'Cấu trúc và chức năng của NST', shortTitle: 'Cấu trúc NST' },
  { id: 'mendel', order: 8, title: 'Học thuyết di truyền Mendel & Mở rộng', shortTitle: 'Mendel & Mở rộng' },
  { id: 'sex-linkage', order: 9, title: 'Di truyền liên kết với giới tính', shortTitle: 'Liên kết giới tính' },
  { id: 'linkage-crossing', order: 10, title: 'Liên kết gene và hoán vị gene', shortTitle: 'LKG & Hoán vị gene' },
  { id: 'chromosome-mutation', order: 11, title: 'Đột biến nhiễm sắc thể', shortTitle: 'Đột biến NST' },
  { id: 'human-genetics', order: 12, title: 'Di truyền học người và di truyền y học', shortTitle: 'Di truyền người' },
  { id: 'extranuclear', order: 13, title: 'Di truyền gene ngoài nhân', shortTitle: 'Ngoài nhân' },
  { id: 'gene-environment', order: 14, title: 'Tương tác giữa kiểu gene và môi trường', shortTitle: 'KG & Môi trường' },
  { id: 'population-genetics', order: 15, title: 'Di truyền quần thể', shortTitle: 'DT Quần thể' },
  { id: 'practice-lab', order: 16, title: 'Bài thực hành tổng hợp', shortTitle: 'Thực hành' },
];

export const TOPIC_MAP: Record<string, TopicInfo> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
);

export const QUESTIONS: Question[] = [
  // === 1. DNA & TÁI BẢN DNA (6 câu) ===
  {
    id: 'dna-1',
    topicId: 'dna-replication',
    originalNumber: 1,
    question:
      'Cho một đoạn mạch gốc của gene chỉ chứa 3 loại nucleotide adenine, guanine, cytosine. Trong điều kiện không có đột biến, mạch bổ sung của gene không có loại nucleotide nào sau đây?',
    options: { A: 'Thymine.', B: 'Adenine.', C: 'Guanine.', D: 'Cytosine.' },
    correctAnswer: 'B',
    explanation:
      'Mạch gốc không có Thymine (T). Theo nguyên tắc bổ sung A – T, G – C nên mạch bổ sung sẽ không có Adenine (A).',
  },
  {
    id: 'dna-2',
    topicId: 'dna-replication',
    originalNumber: 2,
    question:
      'Liên kết nối giữa các nucleotide trong một mạch DNA tạo nên chuỗi polynucleotide là liên kết',
    options: { A: 'peptide.', B: 'phosphodiester.', C: 'ion.', D: 'hydrogen.' },
    correctAnswer: 'B',
    explanation:
      'Trên cùng một mạch đơn, các nucleotide nối với nhau bằng liên kết phosphodiester bền vững (còn hydrogen nối giữa hai mạch).',
  },
  {
    id: 'dna-3',
    topicId: 'dna-replication',
    originalNumber: 3,
    question: 'Trong quá trình nhân đôi DNA, enzyme xúc tác nối các đoạn Okazaki là',
    options: { A: 'RNA polymerase.', B: 'restrictase.', C: 'ligase.', D: 'DNA polymerase.' },
    correctAnswer: 'C',
    explanation:
      'Enzyme ligase đóng vai trò như "keo dán sinh học", nối các đoạn Okazaki rời rạc trên mạch tổng hợp gián đoạn thành mạch liên tục.',
  },
  {
    id: 'dna-4',
    topicId: 'dna-replication',
    originalNumber: 4,
    question:
      'Trong quá trình nhân đôi DNA, một trong những vai trò của enzyme DNA polymerase là',
    options: {
      A: 'nối các đoạn Okazaki để tạo thành mạch liên tục.',
      B: 'tổng hợp mạch mới theo nguyên tắc bổ sung với mạch khuôn của DNA.',
      C: 'tháo xoắn và làm tách hai mạch của phân tử DNA.',
      D: 'bẻ gãy các liên kết hydrogen giữa hai mạch của phân tử DNA.',
    },
    correctAnswer: 'B',
    explanation:
      'DNA polymerase lắp ghép các nucleotide tự do vào mạch mới theo nguyên tắc bổ sung với mạch khuôn (kéo dài mạch theo chiều 5\' → 3\').',
  },
  {
    id: 'dna-5',
    topicId: 'dna-replication',
    originalNumber: 5,
    question:
      'Vật chất di truyền của một chủng virus gây bệnh ở người là một phân tử nucleic acid được cấu tạo từ 4 loại nucleotide A, T, G, C, trong đó A = T = G = 23%. Vật chất di truyền của chủng virus này là',
    options: { A: 'DNA mạch kép.', B: 'DNA mạch đơn.', C: 'RNA mạch kép.', D: 'RNA mạch đơn.' },
    correctAnswer: 'B',
    explanation:
      'Có loại T nên đây là DNA. Vì %C = 100% − 3×23% = 31% ≠ %G (23%), không tuân theo nguyên tắc bổ sung → DNA mạch đơn.',
  },
  {
    id: 'dna-6',
    topicId: 'dna-replication',
    originalNumber: 6,
    question:
      'Một mạch đơn của phân tử DNA có trình tự các nucleotide như sau: ...ATGCATGGCCGC... Trong quá trình tái bản, mạch DNA mới được hình thành từ đoạn mạch này sẽ có trình tự:',
    options: {
      A: '...TACGTACCGGCG...',
      B: '...ATGCATGGCCGC...',
      C: '...UACGUACCGGCG...',
      D: '...ATGCGTACCGGCT...',
    },
    correctAnswer: 'A',
    explanation:
      'Áp dụng nguyên tắc bổ sung A–T, T–A, G–C, C–G: ATGCATGGCCGC chuyển thành TACGTACCGGCG (DNA dùng T, không dùng U).',
  },

  // === 2. GENE, HỆ GENE & TRUYỀN TT DI TRUYỀN (5 câu) ===
  {
    id: 'gene-1',
    topicId: 'gene-expression',
    originalNumber: 1,
    question:
      'Một đoạn của phân tử DNA mang thông tin mã hóa cho một chuỗi polypeptide hay một phân tử RNA được gọi là',
    options: { A: 'anticodon.', B: 'gene.', C: 'codon.', D: 'mã di truyền.' },
    correctAnswer: 'B',
    explanation:
      'Đây là định nghĩa chuẩn của gene: một đoạn DNA mang thông tin mã hóa cho một sản phẩm xác định (chuỗi polypeptide hoặc RNA).',
  },
  {
    id: 'gene-2',
    topicId: 'gene-expression',
    originalNumber: 2,
    question: 'Hệ gene gồm tập hợp',
    options: {
      A: 'các exon trong tế bào của một sinh vật.',
      B: 'các exon và intron trong tế bào của một sinh vật.',
      C: 'các DNA trong tế bào của một sinh vật.',
      D: 'các exon quy định protein và các vùng mã hóa quy định rRNA, tRNA.',
    },
    correctAnswer: 'C',
    explanation:
      'Hệ gene (genome) là toàn bộ vật chất di truyền (các phân tử DNA) có trong một tế bào của sinh vật.',
  },
  {
    id: 'gene-3',
    topicId: 'gene-expression',
    originalNumber: 3,
    question: 'Bản chất mối quan hệ DNA – RNA – protein là:',
    options: {
      A: 'Trình tự amino acid – trình tự nucleotide – trình tự ribonucleotide.',
      B: 'Trình tự ribonucleotide – trình tự nucleotide – trình tự amino acid.',
      C: 'Trình tự amino acid – trình tự ribonucleotide – trình tự nucleotide.',
      D: 'Trình tự nucleotide – trình tự ribonucleotide – trình tự amino acid.',
    },
    correctAnswer: 'D',
    explanation:
      'Đơn phân tương ứng: DNA (nucleotide) → phiên mã tạo RNA (ribonucleotide) → dịch mã tạo protein (amino acid).',
  },
  {
    id: 'gene-4',
    topicId: 'gene-expression',
    originalNumber: 4,
    question: 'Gene và protein có mối quan hệ với nhau thông qua cấu trúc trung gian nào?',
    options: { A: 'mRNA', B: 'tRNA', C: 'rRNA', D: 'DNA' },
    correctAnswer: 'A',
    explanation:
      'mRNA đóng vai trò "người đưa thư" truyền thông tin di truyền từ gene (trong nhân) ra ribosome để tổng hợp protein.',
  },
  {
    id: 'gene-5',
    topicId: 'gene-expression',
    originalNumber: 5,
    question:
      'Mỗi gene mã hóa protein điển hình có 3 vùng trình tự nucleotide. Vùng trình tự nucleotide nằm ở đầu 5\' trên mạch mã gốc của gene có chức năng',
    options: {
      A: 'mang tín hiệu kết thúc quá trình dịch mã.',
      B: 'mang tín hiệu kết thúc quá trình phiên mã.',
      C: 'mang tín hiệu mở đầu quá trình phiên mã.',
      D: 'mang tín hiệu mở đầu quá trình dịch mã.',
    },
    correctAnswer: 'B',
    explanation:
      'Phiên mã đi theo chiều 3\' → 5\' trên mạch gốc, nên đầu 3\' là vùng điều hòa (mở đầu), còn đầu 5\' là vùng kết thúc phiên mã.',
  },

  // === 3. ĐIỀU HÒA BIỂU HIỆN GENE — OPERON LAC (5 câu) ===
  {
    id: 'lac-1',
    topicId: 'operon-lac',
    originalNumber: 1,
    level: 'NB',
    question: 'Operon Lac của vi khuẩn E. coli gồm có các thành phần theo trật tự là',
    options: {
      A: 'trình tự P – trình tự O – nhóm gene cấu trúc lacZ, lacY, lacA.',
      B: 'gene lacI – trình tự O – trình tự P – nhóm gene cấu trúc lacZ, lacY, lacA.',
      C: 'gene lacI – trình tự P – trình tự O – nhóm gene cấu trúc lacZ, lacY, lacA.',
      D: 'trình tự P – gene lacI – trình tự O – nhóm gene cấu trúc lacZ, lacY, lacA.',
    },
    correctAnswer: 'A',
    explanation:
      'Operon Lac chỉ gồm 3 thành phần theo thứ tự: vùng khởi động (P) – vùng vận hành (O) – nhóm gene cấu trúc (lacZ, lacY, lacA). Gene điều hòa lacI nằm ngoài operon.',
  },
  {
    id: 'lac-2',
    topicId: 'operon-lac',
    originalNumber: 2,
    level: 'NB',
    question: 'Trong mô hình cấu trúc operon Lac ở vi khuẩn E. coli, vùng khởi động là nơi',
    options: {
      A: 'chứa thông tin mã hóa các amino acid trong phân tử protein cấu trúc.',
      B: 'enzyme RNA polymerase bám vào và khởi đầu phiên mã.',
      C: 'protein ức chế có thể liên kết làm ngăn cản sự phiên mã.',
      D: 'mang thông tin quy định cấu trúc protein ức chế.',
    },
    correctAnswer: 'B',
    explanation:
      'Vùng khởi động P (Promoter) là vị trí RNA polymerase bám vào để bắt đầu quá trình phiên mã nhóm gene cấu trúc.',
  },
  {
    id: 'lac-3',
    topicId: 'operon-lac',
    originalNumber: 3,
    level: 'NB',
    question: 'Trong mô hình cấu trúc operon Lac ở vi khuẩn E. coli, nơi liên kết với protein lacI là',
    options: { A: 'trình tự P.', B: 'trình tự O.', C: 'gene lacY.', D: 'gene lacA.' },
    correctAnswer: 'B',
    explanation:
      'Khi không có lactose, protein ức chế (lacI) bám vào vùng vận hành O (Operator) để chặn RNA polymerase trượt qua.',
  },
  {
    id: 'lac-4',
    topicId: 'operon-lac',
    originalNumber: 4,
    level: 'NB',
    question: 'Trong mô hình operon Lac ở E. coli, enzyme permease được tổng hợp từ',
    options: { A: 'gene lacI.', B: 'gene lacY.', C: 'gene lacZ.', D: 'gene lacA.' },
    correctAnswer: 'B',
    explanation:
      'Ghi nhớ nhanh 3 gene cấu trúc: lacZ → β-galactosidase; lacY → permease (vận chuyển lactose); lacA → transacetylase.',
  },
  {
    id: 'lac-5',
    topicId: 'operon-lac',
    originalNumber: 5,
    level: 'TH',
    question:
      'Trong cơ chế điều hòa hoạt động của operon lac ở vi khuẩn E. coli, đột biến xảy ra ở vị trí nào sau đây của operon có thể làm cho các gene lacZ, lacY, lacA phiên mã ngay cả khi môi trường không có lactose?',
    options: { A: 'Gene lacA.', B: 'Trình tự O.', C: 'Gene lacY.', D: 'Gene lacZ.' },
    correctAnswer: 'B',
    explanation:
      'Nếu vùng vận hành (O) bị đột biến khiến protein ức chế không thể bám vào thì các gene cấu trúc sẽ luôn được phiên mã dù không có lactose.',
  },

  // === 4. ĐỘT BIẾN GENE (5 câu) ===
  {
    id: 'mut-1',
    topicId: 'gene-mutation',
    originalNumber: 1,
    question: 'Đột biến gene có thể làm xuất hiện',
    options: { A: 'Các allele mới.', B: 'Các tế bào mới.', C: 'Các NST mới.', D: 'Các tính trạng mới.' },
    correctAnswer: 'A',
    explanation:
      'Đột biến gene thay đổi trình tự nucleotide trên gene, từ đó trực tiếp tạo ra các phiên bản mới của gene gọi là allele mới.',
  },
  {
    id: 'mut-2',
    topicId: 'gene-mutation',
    originalNumber: 2,
    question:
      'Nếu có một base nitrogen hiếm tham gia vào quá trình nhân đôi của một phân tử DNA thì có thể phát sinh đột biến dạng',
    options: {
      A: 'Thay thế một cặp nucleotide.',
      B: 'Thêm một cặp nucleotide.',
      C: 'Mất một cặp nucleotide.',
      D: 'Đảo một cặp nucleotide.',
    },
    correctAnswer: 'A',
    explanation:
      'Base nitrogen dạng hiếm có vị trí liên kết hydrogen bị thay đổi, gây kết cặp sai khi nhân đôi → đột biến thay thế một cặp nucleotide.',
  },
  {
    id: 'mut-3',
    topicId: 'gene-mutation',
    originalNumber: 3,
    question: 'Đột biến gene lặn sẽ biểu hiện trên kiểu hình',
    options: {
      A: 'khi ở trạng thái dị hợp tử và đồng hợp tử.',
      B: 'thành kiểu hình ngay ở thế hệ sau.',
      C: 'ngay ở cơ thể mang đột biến.',
      D: 'khi ở trạng thái đồng hợp tử.',
    },
    correctAnswer: 'D',
    explanation:
      'Allele lặn bị allele trội che lấp khi ở trạng thái dị hợp (Aa), nên chỉ biểu hiện ra kiểu hình khi ở trạng thái đồng hợp lặn (aa).',
  },
  {
    id: 'mut-4',
    topicId: 'gene-mutation',
    originalNumber: 4,
    question:
      'Dạng đột biến thay thế một cặp nucleotide nếu xảy ra trong một bộ ba giữa gene, có thể làm thay đổi',
    options: {
      A: 'toàn bộ amino acid trong chuỗi polypeptide do gene đó chỉ huy tổng hợp.',
      B: 'nhiều nhất một amino acid trong chuỗi polypeptide do gene đó chỉ huy tổng hợp.',
      C: 'ít nhất một amino acid trong chuỗi polypeptide do gene đó chỉ huy tổng hợp.',
      D: 'một số amino acid trong chuỗi polypeptide do gene đó chỉ huy tổng hợp.',
    },
    correctAnswer: 'B',
    explanation:
      'Thay thế 1 cặp nucleotide chỉ ảnh hưởng đến đúng 1 bộ ba, nên đổi nhiều nhất 1 amino acid (hoặc không đổi nhờ tính thoái hóa của mã di truyền).',
  },
  {
    id: 'mut-5',
    topicId: 'gene-mutation',
    originalNumber: 5,
    question:
      'Trong các dạng đột biến gene, dạng nào thường gây biến đổi nhiều nhất trong cấu trúc của protein tương ứng, nếu đột biến không làm xuất hiện bộ ba kết thúc?',
    options: {
      A: 'Mất một cặp nucleotide.',
      B: 'Thêm một cặp nucleotide.',
      C: 'Mất hoặc thêm một cặp nucleotide.',
      D: 'Thay thế một cặp nucleotide.',
    },
    correctAnswer: 'C',
    explanation:
      'Mất hoặc thêm 1 cặp nucleotide gây đột biến dịch khung đọc, làm thay đổi toàn bộ các bộ ba và amino acid từ vị trí đột biến đến cuối chuỗi.',
  },

  // === 5. CÔNG NGHỆ GENE (5 câu) ===
  {
    id: 'tech-1',
    topicId: 'gene-tech',
    originalNumber: 1,
    question: 'Công nghệ gene là quy trình tạo ra',
    options: {
      A: 'những cơ thể sinh vật mang gene bị biến đổi hoặc có thêm gene mới.',
      B: 'những tế bào hoặc sinh vật có gene bị biến đổi hoặc có thêm gene mới.',
      C: 'những tế bào trên cơ thể sinh vật có gene bị biến đổi hoặc có thêm gene mới.',
      D: 'những tế bào hoặc sinh vật có gene bị đột biến dạng mất một cặp nucleotide.',
    },
    correctAnswer: 'B',
    explanation:
      'Công nghệ gene bao gồm tạo ra cả những tế bào (như vi khuẩn biến đổi gene) lẫn sinh vật có gene biến đổi hoặc có thêm gene mới.',
  },
  {
    id: 'tech-2',
    topicId: 'gene-tech',
    originalNumber: 2,
    question:
      'Trong công nghệ DNA tái tổ hợp, người ta không đưa trực tiếp một gene từ tế bào cho sang tế bào nhận mà phải dùng vector vì',
    options: {
      A: 'vector có khả năng tự nhân đôi trong tế bào nhận, giúp gene nhân lên.',
      B: 'vector có thể xâm nhập dễ dàng vào tế bào nhận.',
      C: 'gene cần chuyển không chui được vào tế bào nhận.',
      D: 'gene cần chuyển không tái bản được trong tế bào nhận.',
    },
    correctAnswer: 'A',
    explanation:
      'Vector (plasmid hoặc DNA virus) có trình tự khởi đầu nhân đôi, giúp mang gene ngoại lai vào tế bào nhận và nhân bản lên nhiều bản sao.',
  },
  {
    id: 'tech-3',
    topicId: 'gene-tech',
    originalNumber: 3,
    question: 'DNA tái tổ hợp là',
    options: {
      A: 'một phân tử DNA dạng thẳng, được lắp ráp từ các đoạn DNA lấy từ các tế bào khác nhau.',
      B: 'một phân tử DNA lớn, được lắp ráp từ các đoạn DNA lấy từ các tế bào khác nhau.',
      C: 'một phân tử DNA nhỏ, được lắp ráp từ các đoạn DNA lấy từ các tế bào khác nhau.',
      D: 'một phân tử DNA nhỏ, được lắp ráp từ các đoạn RNA lấy từ các tế bào khác nhau.',
    },
    correctAnswer: 'C',
    explanation:
      'DNA tái tổ hợp là phân tử DNA nhỏ (thường là plasmid gắn thêm đoạn DNA/gene ngoại lai) được lắp ghép từ nguồn DNA khác nhau.',
  },
  {
    id: 'tech-4',
    topicId: 'gene-tech',
    originalNumber: 4,
    question:
      'Một trong những đặc điểm rất quan trọng của các chủng vi khuẩn sử dụng trong công nghệ gene là',
    options: {
      A: 'có tốc độ sinh sản nhanh.',
      B: 'dùng làm vector thể truyền.',
      C: 'có khả năng xâm nhập vào tế bào.',
      D: 'phổ biến và không có hại.',
    },
    correctAnswer: 'A',
    explanation:
      'Vi khuẩn (như E. coli) sinh sản rất nhanh, giúp nhân lên nhanh chóng cả gene cần chuyển lẫn lượng sản phẩm protein mong muốn.',
  },
  {
    id: 'tech-5',
    topicId: 'gene-tech',
    originalNumber: 5,
    question: 'Ý nghĩa của công nghệ gene trong tạo giống là gì?',
    options: {
      A: 'Giúp tạo giống vi sinh vật sản xuất các sản phẩm sinh học trên quy mô công nghiệp.',
      B: 'Giúp tạo giống cây trồng sản xuất chất bột đường, protein trị liệu, kháng thể trong thời gian ngắn.',
      C: 'Giúp tạo ra các giống vật nuôi có năng suất, chất lượng sản phẩm cao.',
      D: 'Giúp tạo giống mới sản xuất các sản phẩm phục vụ cho nhu cầu ngày càng cao của con người.',
    },
    correctAnswer: 'D',
    explanation:
      'Đáp án D tổng quát và đầy đủ nhất ý nghĩa chung của công nghệ gene ở cả vi sinh vật, thực vật và động vật.',
  },

  // === 6. THỰC HÀNH TÁCH CHIẾT DNA (4 câu) ===
  {
    id: 'ext-1',
    topicId: 'dna-extraction',
    originalNumber: 1,
    question: 'Loại enzyme được sử dụng trong quy trình tách chiết DNA từ tế bào là:',
    options: { A: 'Lipase.', B: 'Protease.', C: 'Restrictase.', D: 'DNA polymerase.' },
    correctAnswer: 'B',
    explanation:
      'Enzyme protease phân giải protein liên kết (như histone) bám quanh DNA, giúp giải phóng sợi DNA tinh sạch hơn.',
  },
  {
    id: 'ext-2',
    topicId: 'dna-extraction',
    originalNumber: 2,
    question:
      'Trong quy trình tách chiết DNA, việc nghiền mẫu vật trong cối hay máy xay nhằm mục đích',
    options: {
      A: 'phá vỡ mô để tách rời các tế bào và phá hủy thành tế bào.',
      B: 'phá vỡ mô để tách rời các tế bào và phá hủy màng tế bào.',
      C: 'phá vỡ mô để tách rời các tế bào và phá hủy màng nhân.',
      D: 'phá hủy màng tế bào và màng nhân.',
    },
    correctAnswer: 'A',
    explanation:
      'Tác động cơ học khi nghiền giúp tách rời tế bào và làm vỡ thành tế bào cứng. (Còn màng tế bào và màng nhân được phá bằng chất tẩy rửa.)',
  },
  {
    id: 'ext-3',
    topicId: 'dna-extraction',
    originalNumber: 3,
    question:
      'Trong quy trình tách chiết DNA, việc bổ sung nước ép dứa tươi vào dịch chiết xuất nhằm mục đích',
    options: {
      A: 'phân cắt các protein liên kết với DNA thành phân đoạn nhỏ.',
      B: 'tăng khả năng kết tủa DNA.',
      C: 'hòa tan các protein liên kết với DNA.',
      D: 'tách DNA ra khỏi dịch chiết xuất.',
    },
    correctAnswer: 'A',
    explanation:
      'Nước ép dứa tươi giàu enzyme bromelain (một loại protease) giúp cắt nhỏ các protein liên kết với DNA.',
  },
  {
    id: 'ext-4',
    topicId: 'dna-extraction',
    originalNumber: 4,
    question:
      'Trong quy trình tách chiết DNA, việc bổ sung ethanol vào dịch chiết xuất nhằm mục đích',
    options: {
      A: 'kết tủa và đẩy DNA lên bên trên dịch chiết.',
      B: 'phân cắt các protein liên kết với DNA thành phân đoạn nhỏ.',
      C: 'phá vỡ mô để tách rời các tế bào và phá hủy thành tế bào.',
      D: 'hòa tan và đẩy DNA lên bên trên dịch chiết.',
    },
    correctAnswer: 'A',
    explanation:
      'DNA không tan trong ethanol lạnh nên bị kết tủa thành các sợi trắng mịn và nổi lên trên bề mặt dịch chiết để dễ thu nhận.',
  },

  // === 7. CẤU TRÚC & CHỨC NĂNG CỦA NST (5 câu) ===
  {
    id: 'chr-1',
    topicId: 'chromosome-structure',
    originalNumber: 1,
    question:
      'Trong các mức cấu trúc siêu hiển vi của nhiễm sắc thể ở sinh vật nhân thực, sợi cơ bản có đường kính',
    options: { A: '30 nm.', B: '10 nm.', C: '2 nm.', D: '300 nm.' },
    correctAnswer: 'B',
    explanation:
      'Thứ tự đường kính NST: DNA (2 nm) → sợi cơ bản (10 nm) → sợi nhiễm sắc (30 nm) → vùng xếp cuộn (300 nm) → chromatid (700 nm).',
  },
  {
    id: 'chr-2',
    topicId: 'chromosome-structure',
    originalNumber: 2,
    question: 'Thành phần chủ yếu của nhiễm sắc thể ở sinh vật nhân thực gồm',
    options: {
      A: 'DNA mạch đơn và protein loại histone.',
      B: 'DNA mạch kép và protein loại histone.',
      C: 'RNA mạch đơn và protein loại histone.',
      D: 'RNA mạch kép và protein loại histone.',
    },
    correctAnswer: 'B',
    explanation:
      'NST ở sinh vật nhân thực được cấu tạo chủ yếu từ phân tử DNA mạch kép quấn quanh các protein kiềm tính loại histone.',
  },
  {
    id: 'chr-3',
    topicId: 'chromosome-structure',
    originalNumber: 3,
    question:
      'Trong các mức cấu trúc siêu hiển vi của nhiễm sắc thể điển hình ở sinh vật nhân thực, mức cấu trúc nào sau đây có đường kính 700 nm?',
    options: { A: 'Sợi cơ bản.', B: 'Sợi nhiễm sắc.', C: 'Vùng xếp cuộn.', D: 'Chromatid.' },
    correctAnswer: 'D',
    explanation:
      'Chromatid (nhiễm sắc tử chị em) là mức co xoắn cực đại ở kì giữa với đường kính khoảng 700 nm.',
  },
  {
    id: 'chr-4',
    topicId: 'chromosome-structure',
    originalNumber: 4,
    question: 'Tại kì đầu, sợi nhiễm sắc co xoắn lại dưới tác động của loại protein nào sau đây?',
    options: { A: 'Shugosin.', B: 'Cohesin.', C: 'Condensin.', D: 'Histone.' },
    correctAnswer: 'C',
    explanation:
      'Protein condensin giúp nén chặt và co xoắn sợi nhiễm sắc ở kì đầu. (Còn cohesin gắn giữ hai chromatid chị em.)',
  },
  {
    id: 'chr-5',
    topicId: 'chromosome-structure',
    originalNumber: 5,
    question:
      'Trong cấu trúc của nhiễm sắc thể, tổ hợp gồm đoạn DNA chứa khoảng 146 cặp nucleotide và 8 phân tử protein histone được gọi là cấu trúc nào sau đây?',
    options: { A: 'Nucleotide.', B: 'Mã di truyền.', C: 'Gene.', D: 'Nucleosome.' },
    correctAnswer: 'D',
    explanation:
      'Nucleosome là đơn vị cơ bản của sợi nhiễm sắc, gồm lõi 8 phân tử histone được quấn khoảng 146 cặp nucleotide (~1,75 vòng DNA).',
  },

  // === 8. HỌC THUYẾT DI TRUYỀN MENDEL & MỞ RỘNG (11 câu) ===
  {
    id: 'men-1',
    topicId: 'mendel',
    originalNumber: 1,
    question: 'Đối tượng làm bố mẹ trong nghiên cứu của Mendel là:',
    options: {
      A: 'Bố mẹ thuần chủng tương phản.',
      B: 'Bố có tính trạng trội, mẹ có tính trạng lặn hoặc ngược lại.',
      C: 'Bố mẹ dị hợp.',
      D: 'Bố mẹ có tính trạng trội.',
    },
    correctAnswer: 'A',
    explanation:
      'Mendel chọn các dòng đậu Hà Lan thuần chủng khác biệt về các cặp tính trạng tương phản để dễ kiểm soát và rút ra quy luật.',
  },
  {
    id: 'men-2',
    topicId: 'mendel',
    originalNumber: 2,
    question:
      'Cơ thể có kiểu gene Aa giảm phân luôn tạo ra 2 loại giao tử A và a với tỉ lệ bằng nhau là do:',
    options: {
      A: 'cặp allele thuộc cùng một locus trên cặp NST tương đồng.',
      B: 'allele A trội hoàn toàn so với allele a.',
      C: 'cặp NST tương đồng mang cặp allele tương ứng phân li đồng đều về các giao tử.',
      D: 'allele A trội không hoàn toàn so với allele a.',
    },
    correctAnswer: 'C',
    explanation:
      'Trong giảm phân, cặp NST tương đồng mang A và a tách nhau đi về hai cực tế bào, tạo ra 50% giao tử A : 50% giao tử a.',
  },
  {
    id: 'men-3',
    topicId: 'mendel',
    originalNumber: 3,
    question: 'Nội dung chính của quy luật phân li là:',
    options: {
      A: 'các cặp allele không hòa trộn vào nhau trong quá trình giảm phân tạo giao tử.',
      B: 'các thành viên của cặp allele phân li đồng đều về các giao tử.',
      C: 'F2 cho tỉ lệ phân li kiểu hình xấp xỉ 3 : 1.',
      D: 'F1 đồng tính còn F2 phân tính.',
    },
    correctAnswer: 'B',
    explanation:
      'Cốt lõi của quy luật phân li là mỗi tính trạng do 1 cặp allele quy định, các thành viên của cặp allele phân li đồng đều về các giao tử.',
  },
  {
    id: 'men-4',
    topicId: 'mendel',
    originalNumber: 4,
    question: 'Khi nào thì các cặp allele phân li độc lập, tổ hợp tự do?',
    options: {
      A: 'Khi các cặp allele cùng tồn tại trên một cặp NST tương đồng và sự phân li của NST diễn ra bình thường.',
      B: 'Khi các cặp allele cùng tồn tại trên một cặp NST tương đồng và có sự trao đổi đoạn tương ứng của hai chromatid khác nguồn trong cặp NST kép tương đồng.',
      C: 'Khi các cặp allele tồn tại trên các cặp NST tương đồng khác nhau và sự phân li của NST diễn ra bình thường.',
      D: 'Khi mỗi cặp allele quy định một tính trạng, các allele trội là trội hoàn toàn so với các allele lặn tương ứng.',
    },
    correctAnswer: 'C',
    explanation:
      'Điều kiện bắt buộc để phân li độc lập là mỗi cặp gene phải nằm trên một cặp NST tương đồng khác nhau và giảm phân diễn ra bình thường.',
  },
  {
    id: 'men-5',
    topicId: 'mendel',
    originalNumber: 5,
    question: 'Cơ sở tế bào học của quy luật phân li độc lập là',
    options: {
      A: 'sự phân li độc lập và tổ hợp tự do của các cặp tính trạng trong giảm phân và thụ tinh.',
      B: 'các cặp allele quy định các cặp tính trạng phân li độc lập trong quá trình giảm phân tạo giao tử và tổ hợp ngẫu nhiên trong thụ tinh.',
      C: 'sự phân li và tổ hợp của cặp NST kép trong giảm phân tạo giao tử dẫn đến phân li và tổ hợp các cặp gene.',
      D: 'mỗi cặp allele quy định một tính trạng và allele trội là trội hoàn toàn so với allele lặn.',
    },
    correctAnswer: 'B',
    explanation:
      'Các cặp allele nằm trên các cặp NST khác nhau nên phân li độc lập khi giảm phân tạo giao tử và tổ hợp ngẫu nhiên trong thụ tinh.',
  },
  {
    id: 'men-ext-2',
    topicId: 'mendel',
    originalNumber: 2,
    question:
      'Bản chất của sự tương tác giữa các allele thuộc cùng một gene hoặc giữa các gene khác nhau quy định tính trạng của sinh vật là gì?',
    options: {
      A: 'Sự tương tác trực tiếp giữa các phân tử DNA.',
      B: 'Sự tương tác giữa các sản phẩm protein của chúng theo những cách khác nhau.',
      C: 'Sự trao đổi chéo trực tiếp giữa các nhiễm sắc thể tương đồng.',
      D: 'Sự liên kết hóa học trực tiếp giữa các nucleotide.',
    },
    correctAnswer: 'B',
    explanation:
      'Các gene không trực tiếp tác động lên nhau; chúng tương tác thông qua sản phẩm protein (enzyme, sắc tố...) mà chúng tổng hợp.',
  },
  {
    id: 'men-ext-4',
    topicId: 'mendel',
    originalNumber: 4,
    question: 'Hiện tượng trội không hoàn toàn (di truyền trung gian) xảy ra khi:',
    options: {
      A: 'Allele trội lấn át hoàn toàn sự biểu hiện của allele lặn.',
      B: 'Cả hai allele khác nhau đều biểu hiện kiểu hình riêng biệt ở cá thể dị hợp.',
      C: 'Sản phẩm của allele trội không đủ để lấn át sự biểu hiện của allele kia, khiến cá thể dị hợp có kiểu hình trung gian.',
      D: 'Nhiều gene non-allele cùng góp phần quy định một tính trạng số lượng.',
    },
    correctAnswer: 'C',
    explanation:
      'Ở di truyền trung gian, cá thể dị hợp biểu hiện kiểu hình nằm giữa hai dòng đồng hợp (ví dụ đỏ × trắng → hồng).',
  },
  {
    id: 'men-ext-6',
    topicId: 'mendel',
    originalNumber: 6,
    question:
      'Ở cây hoa mõm chó (Antirrhinum majus L.), khi cho lai giữa cây hoa màu đỏ (A₁A₁) và cây hoa màu trắng (A₂A₂), thu được F₁ gồm 100% cây có hoa màu hồng. Cho hai cây hoa mõm chó F₁ (A₁A₂, hoa hồng) tự thụ phấn thu được F₂. Tỉ lệ kiểu hình thu được ở F₂ là:',
    options: {
      A: '3 hoa đỏ : 1 hoa trắng.',
      B: '1 hoa đỏ : 2 hoa hồng : 1 hoa trắng.',
      C: '9 hoa đỏ : 6 hoa hồng : 1 hoa trắng.',
      D: '100% hoa hồng.',
    },
    correctAnswer: 'B',
    explanation:
      'Phép lai A₁A₂ × A₁A₂ tạo ra 1 A₁A₁ (đỏ) : 2 A₁A₂ (hồng) : 1 A₂A₂ (trắng). Do trội không hoàn toàn nên tỉ lệ kiểu hình trùng tỉ lệ kiểu gene.',
  },
  {
    id: 'men-ext-10',
    topicId: 'mendel',
    originalNumber: 10,
    question:
      'Xét gene quy định nhóm máu ABO ở người gồm 3 allele Iᴬ, Iᴮ, Iᴼ. Số loại kiểu gene tối đa quy định hệ nhóm máu ABO trong quần thể người là:',
    options: { A: '3 kiểu gene.', B: '4 kiểu gene.', C: '6 kiểu gene.', D: '8 kiểu gene.' },
    correctAnswer: 'C',
    explanation:
      'Công thức tính nhanh số kiểu gene = n(n + 1)/2 = 3×4/2 = 6 kiểu gene (IᴬIᴬ, IᴬIᴼ, IᴮIᴮ, IᴮIᴼ, IᴬIᴮ, IᴼIᴼ).',
  },
  {
    id: 'men-ext-12',
    topicId: 'mendel',
    originalNumber: 12,
    question:
      'Ở loài ốc Physa heterostropha, màu vỏ do hai gene A và B tương tác gián tiếp qua con đường chuyển hóa như sơ đồ dưới đây. Ốc có vỏ màu nâu khi mang kiểu gene nào?',
    options: {
      A: 'Chỉ cần mang kiểu gene đồng hợp lặn aabb.',
      B: 'Mang allele trội A và allele lặn b (kiểu gene A-bb).',
      C: 'Mang đồng thời cả allele trội A và allele trội B (kiểu gene A-B-).',
      D: 'Mang allele lặn a và allele trội B (kiểu gene aaB-).',
    },
    correctAnswer: 'C',
    explanation:
      'Để tổng hợp Chất III (vỏ nâu), cần có đủ cả Enzyme A (có ít nhất 1 allele A) và Enzyme B (có ít nhất 1 allele B) → kiểu gene A-B-.',
    diagram: 'snail_pathway',
  },
  {
    id: 'men-ext-18',
    topicId: 'mendel',
    originalNumber: 18,
    question:
      'Trong phép lai AaBbDd × AaBbDd quy định màu da ở người, ở đời con thu được bao nhiêu nhóm kiểu hình khác nhau (tương ứng với số allele trội trong kiểu gene)?',
    options: { A: '3 nhóm kiểu hình.', B: '6 nhóm kiểu hình.', C: '7 nhóm kiểu hình.', D: '8 nhóm kiểu hình.' },
    correctAnswer: 'C',
    explanation:
      'Đời con có tối đa 6 allele trội (AABBDD) và tối thiểu 0 allele trội (aabbdd). Từ 0 đến 6 allele trội có tất cả 7 mức độ (7 nhóm kiểu hình).',
  },

  // === 9. DI TRUYỀN LIÊN KẾT VỚI GIỚI TÍNH (10 câu) ===
  {
    id: 'sex-1',
    topicId: 'sex-linkage',
    originalNumber: 1,
    question: 'Phát biểu nào sau đây đúng khi nói về nhiễm sắc thể (NST) giới tính ở sinh vật?',
    options: {
      A: 'NST giới tính chỉ chứa các gene quy định giới tính của cơ thể.',
      B: 'NST giới tính luôn tồn tại thành từng cặp tương đồng ở mọi loài sinh vật.',
      C: 'NST giới tính là loại NST chứa các gene quy định giới tính và các gene không quy định đặc điểm giới tính.',
      D: 'Ở tất cả các loài động vật, giới cái đều mang cặp NST giới tính XX, giới đực mang cặp XY.',
    },
    correctAnswer: 'C',
    explanation:
      'Ngoài gene quy định giới tính, NST giới tính còn mang nhiều gene quy định tính trạng thường (như máu khó đông, mù màu trên X).',
  },
  {
    id: 'sex-2',
    topicId: 'sex-linkage',
    originalNumber: 2,
    question:
      'Ở người, cặp NST giới tính XY có vùng tương đồng ở hai đầu NST được gọi là vùng PAR1 và PAR2. Vùng tương đồng này có vai trò sinh học quan trọng nào?',
    options: {
      A: 'Mang gene SRY quy định sự phát triển giới tính nam.',
      B: 'Chứa các gene bị bất hoạt hoàn toàn ở giới cái.',
      C: 'Giúp NST X và NST Y có thể tiếp hợp và trao đổi đoạn trong kì đầu của giảm phân I.',
      D: 'Quy định tính trạng di truyền thẳng từ bố cho con trai.',
    },
    correctAnswer: 'C',
    explanation:
      'Nhờ hai đầu tương đồng PAR1 và PAR2, cặp XY có thể bắt cặp (tiếp hợp) với nhau ở kì đầu I để phân li chính xác khi giảm phân.',
  },
  {
    id: 'sex-3',
    topicId: 'sex-linkage',
    originalNumber: 3,
    question: 'Ở người, gene SRY có vai trò quyết định giới tính nam nằm trên vùng nào của nhiễm sắc thể?',
    options: {
      A: 'Vùng không tương đồng của nhiễm sắc thể X.',
      B: 'Vùng không tương đồng của nhiễm sắc thể Y.',
      C: 'Vùng tương đồng PAR1 của nhiễm sắc thể X và Y.',
      D: 'Vùng tương đồng PAR2 của nhiễm sắc thể X và Y.',
    },
    correctAnswer: 'B',
    explanation:
      'Gene SRY nằm trên vai ngắn vùng không tương đồng của NST Y, khởi động sự hình thành tinh hoàn ở phôi nam.',
  },
  {
    id: 'sex-4',
    topicId: 'sex-linkage',
    originalNumber: 4,
    question:
      'Loài sinh vật nào sau đây có kiểu xác định giới tính mà giới đực mang cặp NST giới tính ZZ, giới cái mang cặp NST giới tính ZW?',
    options: {
      A: 'Ruồi giấm (Drosophila melanogaster).',
      B: 'Người và hầu hết các loài động vật có vú.',
      C: 'Loài chim, một số loài cá và một số loài côn trùng (như tằm, bướm).',
      D: 'Châu chấu, dế và một số loài côn trùng thuộc bộ Cánh thẳng.',
    },
    correctAnswer: 'C',
    explanation:
      'Cơ chế ZZ (đực) – ZW (cái) ngược với XY ở người, phổ biến ở chim, bướm, tằm và một số loài cá.',
  },
  {
    id: 'sex-8',
    topicId: 'sex-linkage',
    originalNumber: 8,
    question:
      'Nhà khoa học Thomas Hunt Morgan đã tình cờ phát hiện ra quy luật di truyền liên kết với giới tính vào năm 1910 khi tiến hành nghiên cứu trên đối tượng sinh vật nào?',
    options: {
      A: 'Đậu Hà Lan (Pisum sativum) với tính trạng màu sắc hạt.',
      B: 'Ruồi giấm (Drosophila melanogaster) với đột biến ruồi đực mắt trắng.',
      C: 'Cây ngô (Zea mays) với tính trạng màu sắc hạt ngô.',
      D: 'Loài tằm (Bombyx mori) với tính trạng màu sắc trứng tằm.',
    },
    correctAnswer: 'B',
    explanation:
      'Morgan phát hiện di truyền liên kết với giới tính từ con ruồi giấm đực mắt trắng đột biến khi lai thuận – nghịch với ruồi mắt đỏ.',
  },
  {
    id: 'sex-9',
    topicId: 'sex-linkage',
    originalNumber: 9,
    question:
      'Khi tiến hành phép lai thuận và phép lai nghịch về một tính trạng di truyền liên kết với NST giới tính X (không có allele tương ứng trên Y), kết quả thu được có đặc điểm nổi bật nào?',
    options: {
      A: 'Kết quả phép lai thuận và phép lai nghịch hoàn toàn giống nhau ở cả hai giới.',
      B: 'Phân li kiểu hình ở F1 và F2 diễn ra đồng đều ở hai giới đực và cái.',
      C: 'Kết quả phép lai thuận và phép lai nghịch khác nhau, tỉ lệ phân li kiểu hình không đồng đều giữa hai giới.',
      D: 'Tất cả con cái ở F1 đều biểu hiện kiểu hình lặn của người bố.',
    },
    correctAnswer: 'C',
    explanation:
      'Vì gene chỉ có trên X (di truyền chéo: bố truyền cho con gái, mẹ truyền cho con trai) nên lai thuận và lai nghịch cho kết quả khác nhau giữa hai giới.',
  },
  {
    id: 'sex-11',
    topicId: 'sex-linkage',
    originalNumber: 11,
    question:
      'Bệnh di truyền nào sau đây ở người do allele lặn nằm trên đoạn không tương đồng của nhiễm sắc thể giới tính X quy định?',
    options: {
      A: 'Bệnh còi xương do giảm phosphate máu.',
      B: 'Bệnh máu khó đông và bệnh mù màu đỏ – xanh lục.',
      C: 'Hội chứng Down (Trisomy 21).',
      D: 'Bệnh có túm lông trên vành tai.',
    },
    correctAnswer: 'B',
    explanation:
      'Máu khó đông và mù màu đỏ – xanh lục do gene lặn trên X. (Còi xương: gene trội trên X; túm lông tai: gene trên Y; Down: thừa NST 21.)',
  },
  {
    id: 'sex-12',
    topicId: 'sex-linkage',
    originalNumber: 12,
    question:
      'Ở người, bệnh còi xương do giảm phosphate máu do một allele trội (H) nằm trên đoạn không tương đồng của NST X quy định. Một người nam bị bệnh (XᴴY) kết hôn với người nữ bình thường (XʰXʰ). Tỉ lệ kiểu hình ở con của họ là:',
    options: {
      A: '100% con trai bị bệnh, 100% con gái bình thường.',
      B: '100% con gái bị bệnh, 100% con trai bình thường.',
      C: '50% con gái bị bệnh, 50% con trai bị bệnh.',
      D: 'Tất cả các con (nam và nữ) đều bị bệnh.',
    },
    correctAnswer: 'B',
    explanation:
      'Bố XᴴY truyền Xᴴ cho toàn bộ con gái (XᴴXʰ → 100% bị bệnh) và truyền Y cho toàn bộ con trai (XʰY → 100% bình thường).',
  },
  {
    id: 'sex-13',
    topicId: 'sex-linkage',
    originalNumber: 13,
    question:
      'Hiện tượng di truyền thẳng (bố truyền trực tiếp tính trạng cho 100% con trai) đặc trưng cho quy luật di truyền của các gene nằm ở vị trí nào?',
    options: {
      A: 'Nằm trên nhiễm sắc thể thường.',
      B: 'Nằm trên đoạn không tương đồng của nhiễm sắc thể X.',
      C: 'Nằm trên đoạn không tương đồng của nhiễm sắc thể Y.',
      D: 'Nằm trong ti thể hoặc tế bào chất của giao tử cái.',
    },
    correctAnswer: 'C',
    explanation:
      'Chỉ giới nam có NST Y và bố truyền thẳng Y cho 100% con trai, nên gene trên vùng không tương đồng của Y di truyền thẳng.',
  },
  {
    id: 'sex-16',
    topicId: 'sex-linkage',
    originalNumber: 16,
    question:
      'Trong công tác phòng trừ dịch sốt rét, các nhà khoa học đã dùng đột biến chuyển đoạn để chuyển gene kháng thuốc trừ sâu từ NST thường sang NST Y ở muỗi sốt rét nhằm mục đích gì?',
    options: {
      A: 'Tạo ra dòng muỗi cái kháng thuốc để nhân nuôi số lượng lớn.',
      B: 'Giúp muỗi đực và muỗi cái đều có khả năng kháng thuốc trừ sâu.',
      C: 'Dễ dàng chọn lọc và nhân nuôi hàng loạt muỗi đực bất dục để thả ra tự nhiên diệt quần thể muỗi.',
      D: 'Tiêu diệt hoàn toàn nhiễm sắc thể X trong tế bào trứng của muỗi cái.',
    },
    correctAnswer: 'C',
    explanation:
      'Chỉ muỗi đực mang NST Y nên khi xử lý thuốc trừ sâu, muỗi cái bị loại bỏ, dễ dàng thu chọn muỗi đực hàng loạt để làm bất dục rồi thả ra tự nhiên.',
  },

  // === 10. LIÊN KẾT GENE & HOÁN VỊ GENE (8 câu) ===
  {
    id: 'lkg-1',
    topicId: 'linkage-crossing',
    originalNumber: 1,
    level: 'NB',
    question: 'Hiện tượng di truyền liên kết gene hoàn toàn được phát hiện lần đầu tiên bởi nhà khoa học nào?',
    options: { A: 'Gregor Mendel.', B: 'Thomas Hunt Morgan.', C: 'Hugo de Vries.', D: 'Carl Correns.' },
    correctAnswer: 'B',
    explanation:
      'Thomas Hunt Morgan phát hiện liên kết gene hoàn toàn qua thí nghiệm lai hai tính trạng màu thân và chiều dài cánh ở ruồi giấm.',
  },
  {
    id: 'lkg-2',
    topicId: 'linkage-crossing',
    originalNumber: 2,
    level: 'NB',
    question:
      'Các gene nằm trên cùng một nhiễm sắc thể cùng phân ly và tổ hợp với nhau trong quá trình giảm phân và thụ tinh gọi là hiện tượng:',
    options: {
      A: 'Phân ly độc lập.',
      B: 'Tương tác gene.',
      C: 'Liên kết gene hoàn toàn.',
      D: 'Tác động đa hiệu của gene.',
    },
    correctAnswer: 'C',
    explanation:
      'Các gene cùng nằm trên một chiếc NST luôn đi cùng nhau trong giảm phân và thụ tinh gọi là liên kết gene hoàn toàn.',
  },
  {
    id: 'lkg-3',
    topicId: 'linkage-crossing',
    originalNumber: 3,
    level: 'NB',
    question: 'Cơ sở tế bào học của hiện tượng hoán vị gene là sự:',
    options: {
      A: 'Trao đổi chéo giữa các chromatid khác nguồn gốc ở kì đầu giảm phân I.',
      B: 'Trao đổi chéo giữa các chromatid cùng nguồn gốc ở kì đầu giảm phân I.',
      C: 'Phân ly không phân nhánh của các nhiễm sắc thể ở kì sau giảm phân II.',
      D: 'Nhân đôi bất thường của DNA ở kì trung gian.',
    },
    correctAnswer: 'A',
    explanation:
      'Hoán vị gene xảy ra khi hai chromatid không chị em (khác nguồn gốc) trong cặp NST kép tương đồng trao đổi đoạn ở kì đầu giảm phân I.',
  },
  {
    id: 'lkg-4',
    topicId: 'linkage-crossing',
    originalNumber: 4,
    level: 'NB',
    question: 'Nhóm gene liên kết là tập hợp các gene nằm trên',
    options: {
      A: 'Các nhiễm sắc thể khác nhau.',
      B: 'Cùng một nhiễm sắc thể.',
      C: 'Các nhiễm sắc thể giới tính X và Y.',
      D: 'Cùng một phân tử RNA nhân.',
    },
    correctAnswer: 'B',
    explanation:
      'Toàn bộ các gene cùng nằm trên một nhiễm sắc thể tạo thành một nhóm gene liên kết.',
  },
  {
    id: 'lkg-5',
    topicId: 'linkage-crossing',
    originalNumber: 5,
    level: 'NB',
    question: 'Số nhóm gene liên kết ở một loài sinh vật lưỡng bội (2n) thông thường bằng:',
    options: {
      A: 'Số nhiễm sắc thể đơn bội (n).',
      B: 'Số nhiễm sắc thể lưỡng bội (2n).',
      C: 'Số nhiễm sắc thể giới tính.',
      D: 'Một nửa số nhiễm sắc thể đơn bội (n/2).',
    },
    correctAnswer: 'A',
    explanation:
      'Hai NST trong cặp tương đồng mang các locus gene tương ứng nhau, nên số nhóm gene liên kết bằng số NST trong bộ đơn bội (n).',
  },
  {
    id: 'lkg-6',
    topicId: 'linkage-crossing',
    originalNumber: 6,
    level: 'NB',
    question:
      'Đơn vị đo khoảng cách trên bản đồ di truyền được tính bằng centimorgan (cM). 1 cM tương ứng với tần số hoán vị gene bằng:',
    options: { A: '10%.', B: '1%.', C: '0,1%.', D: '50%.' },
    correctAnswer: 'B',
    explanation:
      'Quy ước bản đồ di truyền: 1% tần số hoán vị gene (f = 1%) tương ứng khoảng cách 1 cM giữa hai gene.',
  },
  {
    id: 'lkg-7',
    topicId: 'linkage-crossing',
    originalNumber: 7,
    level: 'NB',
    question:
      'Tần số hoán vị gene giữa hai gene bất kỳ trên cùng một nhiễm sắc thể có giá trị cực đại không vượt quá:',
    options: { A: '100%.', B: '75%.', C: '50%.', D: '25%.' },
    correctAnswer: 'C',
    explanation:
      'Mỗi lần trao đổi chéo chỉ diễn ra giữa 2 trong 4 chromatid nên tối đa chỉ tạo 50% giao tử hoán vị (f ≤ 50%).',
  },
  {
    id: 'lkg-8',
    topicId: 'linkage-crossing',
    originalNumber: 8,
    level: 'TH',
    question:
      'Khi cho cá thể dị hợp 2 cặp gene AB/ab lai phân tích, nếu xảy ra hoán vị gene với tần số f = 20%, tỉ lệ giao tử hoán vị (Ab và aB) thu được ở mỗi loại là:',
    options: { A: '40%.', B: '20%.', C: '10%.', D: '5%.' },
    correctAnswer: 'C',
    explanation:
      'Tỉ lệ mỗi loại giao tử hoán vị = f / 2 = 20% / 2 = 10%. (Mỗi giao tử liên kết AB = ab = (100% − 20%) / 2 = 40%.)',
  },

  // === 11. ĐỘT BIẾN NHIỄM SẮC THỂ (7 câu) ===
  {
    id: 'cmut-3',
    topicId: 'chromosome-mutation',
    originalNumber: 3,
    question: 'Dạng đột biến cấu trúc NST nào làm giảm số lượng gene trên một nhiễm sắc thể?',
    options: { A: 'Lặp đoạn NST.', B: 'Đảo đoạn NST.', C: 'Mất đoạn NST.', D: 'Chuyển đoạn tương hỗ.' },
    correctAnswer: 'C',
    explanation:
      'Mất đoạn làm rụng mất một đoạn NST mang gene, trực tiếp làm giảm số lượng gene trên NST đó.',
  },
  {
    id: 'cmut-5',
    topicId: 'chromosome-mutation',
    originalNumber: 5,
    question:
      'Dạng đột biến cấu trúc NST nào làm thay đổi trình tự sắp xếp các gene nhưng KHÔNG làm thay đổi số lượng gene trên nhiễm sắc thể?',
    options: { A: 'Mất đoạn NST.', B: 'Đảo đoạn NST.', C: 'Lặp đoạn NST.', D: 'Chuyển đoạn hòa hợp tâm.' },
    correctAnswer: 'B',
    explanation:
      'Đảo đoạn quay ngược một đoạn NST 180°, không thêm hay mất vật chất di truyền nên số lượng gene giữ nguyên, chỉ đổi trật tự sắp xếp.',
  },
  {
    id: 'cmut-6',
    topicId: 'chromosome-mutation',
    originalNumber: 6,
    question:
      'Sự chuyển đoạn NST giữa các NST không tương đồng dẫn đến hậu quả nổi bật nào sau đây?',
    options: {
      A: 'Làm tăng kích thước của tất cả các tế bào sinh dưỡng.',
      B: 'Thay đổi nhóm gene liên kết và có thể làm giảm khả năng sinh sản của thể dị hợp chuyển đoạn.',
      C: 'Luôn làm tăng số lượng gene trên NST nhận đoạn.',
      D: 'Làm cho bộ NST luôn tăng thêm 1 chiếc.',
    },
    correctAnswer: 'B',
    explanation:
      'Chuyển gene sang NST khác cặp sẽ làm thay đổi nhóm gene liên kết và gây rối loạn tiếp hợp khi giảm phân, dễ làm giảm khả năng sinh sản.',
  },
  {
    id: 'cmut-10',
    topicId: 'chromosome-mutation',
    originalNumber: 10,
    question:
      'Trường hợp cá thể mang bộ NST giới tính XY nhưng có kiểu hình cơ thể là nữ là do nguyên nhân đột biến nào?',
    options: {
      A: 'Thừa 1 NST X tạo thể XXY.',
      B: 'Mất đoạn đầu vai ngắn của NST Y chứa gene SRY quy định nam tính.',
      C: 'Chuyển đoạn NST số 21 sang NST số 14.',
      D: 'Lặp đoạn trên vai dài của NST X.',
    },
    correctAnswer: 'B',
    explanation:
      'Nếu mất đoạn vai ngắn NST Y chứa gene SRY thì không kích hoạt phát triển tinh hoàn → dù mang XY nhưng kiểu hình vẫn là nữ.',
  },
  {
    id: 'cmut-11',
    topicId: 'chromosome-mutation',
    originalNumber: 11,
    question: 'Hiện tượng thể lệch bội là sự thay đổi số lượng NST xảy ra ở:',
    options: {
      A: 'Toàn bộ các cặp NST trong tế bào sinh dưỡng.',
      B: 'Một hoặc một số cặp NST tương đồng.',
      C: 'Duy nhất cặp NST giới tính.',
      D: 'Các tế bào giao tử đơn bội n.',
    },
    correctAnswer: 'B',
    explanation:
      'Lệch bội chỉ thêm hoặc bớt NST ở một hoặc một số cặp tương đồng (khác với đa bội xảy ra ở toàn bộ bộ NST).',
  },
  {
    id: 'cmut-12',
    topicId: 'chromosome-mutation',
    originalNumber: 12,
    question: 'Thể ba (2n + 1) được hình thành do cơ chế nào sau đây trong giảm phân?',
    options: {
      A: 'Một cặp NST không phân li tạo giao tử (n + 1), giao tử này thụ tinh với giao tử bình thường (n).',
      B: 'Toàn bộ bộ NST không phân li tạo giao tử 2n, thụ tinh với giao tử n.',
      C: 'Hai cặp NST cùng không phân li tạo giao tử (n + 2).',
      D: 'Sự mất đi một NST ở kỳ sau nguyên phân.',
    },
    correctAnswer: 'A',
    explanation:
      'Thể ba (2n + 1) tạo thành khi một giao tử thừa 1 NST (n + 1) kết hợp với giao tử bình thường (n).',
  },
  {
    id: 'cmut-19',
    topicId: 'chromosome-mutation',
    originalNumber: 19,
    question: 'Một thể ba (2n + 1) có kiểu gene Aaa giảm phân tạo ra các loại giao tử với tỉ lệ nào sau đây?',
    options: {
      A: '1 A : 2 a : 2 Aa : 1 aa.',
      B: '1 AA : 4 Aa : 1 aa.',
      C: '1 A : 1 a : 1 Aa : 1 aa.',
      D: '2 A : 1 a : 1 Aa : 2 aa.',
    },
    correctAnswer: 'A',
    explanation:
      'Mẹo quy tắc tam giác với 3 đỉnh A, a, a: 3 giao tử đơn (1 A, 2 a) và 3 giao tử kép là 3 cạnh (Aa, Aa, aa → 2 Aa, 1 aa). Kết quả: 1 A : 2 a : 2 Aa : 1 aa.',
  },

  // === 12. DI TRUYỀN HỌC NGƯỜI & DI TRUYỀN Y HỌC (7 câu) ===
  {
    id: 'hum-1',
    topicId: 'human-genetics',
    originalNumber: 1,
    question: 'Ngành khoa học nghiên cứu về sự di truyền và biến dị ở người được gọi là gì?',
    options: {
      A: 'Di truyền học tư vấn.',
      B: 'Di truyền học người.',
      C: 'Di truyền y học.',
      D: 'Sinh học tế bào người.',
    },
    correctAnswer: 'B',
    explanation:
      'Di truyền học người nghiên cứu chung về quy luật di truyền và biến dị ở người (di truyền y học chuyên sâu về các bệnh và tật di truyền).',
  },
  {
    id: 'hum-2',
    topicId: 'human-genetics',
    originalNumber: 2,
    question:
      'Phương pháp nghiên cứu di truyền nào ở người sử dụng sơ đồ dùng các biểu tượng hình học ghi lại sự di truyền của một hoặc vài tính trạng qua các thế hệ gia đình?',
    options: {
      A: 'Phương pháp nghiên cứu tế bào.',
      B: 'Phương pháp nghiên cứu phả hệ.',
      C: 'Phương pháp nghiên cứu trẻ đồng sinh.',
      D: 'Phương pháp di truyền quần thể.',
    },
    correctAnswer: 'B',
    explanation:
      'Phương pháp phả hệ dùng ký hiệu (ô vuông = nam, hình tròn = nữ...) để theo dõi sự truyền tính trạng qua nhiều thế hệ trong gia đình.',
  },
  {
    id: 'hum-3',
    topicId: 'human-genetics',
    originalNumber: 3,
    question:
      'Bệnh di truyền nào sau đây ở người do đột biến gene lặn nằm trên nhiễm sắc thể (NST) thường quy định?',
    options: {
      A: 'Bệnh mù màu.',
      B: 'Bệnh máu khó đông.',
      C: 'Bệnh bạch tạng.',
      D: 'Bệnh ung thư bạch cầu Burkitt.',
    },
    correctAnswer: 'C',
    explanation:
      'Bạch tạng do đột biến gene lặn trên NST thường làm mất sắc tố melanin. Mù màu và máu khó đông nằm trên NST X.',
  },
  {
    id: 'hum-4',
    topicId: 'human-genetics',
    originalNumber: 4,
    question:
      'Bệnh di truyền nào sau đây do gene lặn nằm trên NST giới tính X (không có allele tương ứng trên Y) quy định?',
    options: {
      A: 'Bệnh bạch tạng.',
      B: 'Tật nhiều ngón tay.',
      C: 'Bệnh mù màu đỏ – xanh lục.',
      D: 'Hội chứng Down.',
    },
    correctAnswer: 'C',
    explanation:
      'Bệnh mù màu đỏ – xanh lục do allele lặn nằm trên vùng không tương đồng của NST X quy định nên nam giới dễ mắc hơn nữ giới.',
  },
  {
    id: 'hum-5',
    topicId: 'human-genetics',
    originalNumber: 5,
    question:
      'Phương pháp nghiên cứu đặc điểm về số lượng, hình dạng, kích thước bộ NST của người bình thường và người bất thường được gọi là gì?',
    options: {
      A: 'Phương pháp nghiên cứu phả hệ.',
      B: 'Phương pháp nghiên cứu nhiễm sắc thể.',
      C: 'Phương pháp nghiên cứu di truyền phân tử.',
      D: 'Phương pháp sinh hóa y học.',
    },
    correctAnswer: 'B',
    explanation:
      'Quan sát và lập karyotype (nhiễm sắc thể đồ) dưới kính hiển vi là phương pháp nghiên cứu nhiễm sắc thể.',
  },
  {
    id: 'hum-6',
    topicId: 'human-genetics',
    originalNumber: 6,
    question:
      'Biện pháp chữa trị bệnh di truyền bằng cách thay thế gene bệnh trong tế bào của người bệnh bằng gene bình thường hoặc chỉnh sửa gene bị bệnh được gọi là gì?',
    options: { A: 'Liệu pháp tế bào.', B: 'Liệu pháp gene.', C: 'Tư vấn di truyền.', D: 'Sàng lọc trước sinh.' },
    correctAnswer: 'B',
    explanation:
      'Liệu pháp gene tác động trực tiếp vào vật chất di truyền bằng cách thay thế hoặc chỉnh sửa gene lỗi bằng gene bình thường.',
  },
  {
    id: 'hum-7',
    topicId: 'human-genetics',
    originalNumber: 7,
    question:
      'Năm 2007 và 2009, các nhà khoa học đã ứng dụng liệu pháp gene thành công trong việc điều trị căn bệnh mù màu bẩm sinh (hội chứng Leber) do đột biến gene nào quy định?',
    options: { A: 'Gene RPE65.', B: 'Gene CRISPR.', C: 'Gene Hemoglobin.', D: 'Gene Insulin.' },
    correctAnswer: 'A',
    explanation:
      'Hội chứng mù bẩm sinh Leber (LCA) bắt nguồn từ đột biến gene RPE65 ở võng mạc; đưa gene RPE65 lành vào đã giúp phục hồi thị lực.',
  },

  // === 13. DI TRUYỀN GENE NGOÀI NHÂN (6 câu) ===
  {
    id: 'enuc-5',
    topicId: 'extranuclear',
    originalNumber: 5,
    question:
      'Trong thí nghiệm của Correns, khi lấy hạt phấn của cây có cành lá xanh thụ phấn cho hoa trên cành lá khảm (vệt trắng trên nền lá xanh), kiểu hình thu được ở đời con F₁ bao gồm:',
    options: {
      A: '100% cây lá khảm.',
      B: '100% cây lá xanh.',
      C: 'Gồm 3 loại kiểu hình: cây lá xanh, cây lá trắng và cây lá khảm.',
      D: '50% cây lá xanh : 50% cây lá khảm.',
    },
    correctAnswer: 'C',
    explanation:
      'Tính trạng di truyền theo dòng mẹ. Cành lá khảm chứa cả lục lạp xanh, trắng và hỗn hợp nên tạo ra đời con có đủ 3 kiểu hình: xanh, trắng và khảm.',
  },
  {
    id: 'enuc-2',
    topicId: 'extranuclear',
    originalNumber: 2,
    question:
      'Năm 1909, nhà khoa học nào sau đây đã phát hiện ra hiện tượng di truyền ngoài nhân khi tiến hành các phép lai về màu sắc lá ở cây hoa bốn giờ (Mirabilis jalapa)?',
    options: { A: 'Carl Correns.', B: 'Gregor Mendel.', C: 'Thomas Hunt Morgan.', D: 'Hugo de Vries.' },
    correctAnswer: 'A',
    explanation:
      'Carl Correns là người đầu tiên phát hiện quy luật di truyền ngoài nhân (tế bào chất) trên cây hoa bốn giờ (năm 1909).',
  },
  {
    id: 'enuc-7',
    topicId: 'extranuclear',
    originalNumber: 7,
    question:
      'Nguyên nhân dẫn đến hiện tượng tính trạng do gene ngoài nhân quy định di truyền theo dòng mẹ là do',
    options: {
      A: 'gene trên NST của mẹ nhiều hơn của bố.',
      B: 'trứng to hơn tinh trùng.',
      C: 'khi thụ tinh, giao tử đực chỉ truyền nhân mà hầu như không truyền tế bào chất cho trứng.',
      D: 'tinh trùng của bố không có gene ngoài nhân.',
    },
    correctAnswer: 'C',
    explanation:
      'Hợp tử nhận gần như toàn bộ tế bào chất (chứa ti thể, lục lạp) từ trứng của mẹ nên đời con luôn mang kiểu hình giống mẹ.',
  },
  {
    id: 'enuc-8',
    topicId: 'extranuclear',
    originalNumber: 8,
    question: 'Để phát hiện một tính trạng do gene trong ti thể quy định, người ta dùng phương pháp',
    options: { A: 'lai phân tích.', B: 'lai thuận nghịch.', C: 'lai xa.', D: 'lai gần.' },
    correctAnswer: 'B',
    explanation:
      'Nếu kết quả lai thuận và lai nghịch khác nhau, đời con luôn biểu hiện kiểu hình giống mẹ thì gene nằm ngoài nhân (trong ti thể hoặc lục lạp).',
  },
  {
    id: 'enuc-14',
    topicId: 'extranuclear',
    originalNumber: 14,
    question:
      'Điểm khác biệt căn bản giữa hiện tượng di truyền ngoài nhân và hiện tượng di truyền liên kết với giới tính (gene trên NST X) là gì?',
    options: {
      A: 'Di truyền ngoài nhân cho kết quả lai thuận nghịch giống nhau, di truyền liên kết giới tính cho kết quả khác nhau.',
      B: 'Di truyền ngoài nhân lai thuận nghịch khác nhau nhưng tính trạng biểu hiện đồng đều ở cả hai giới; di truyền liên kết giới tính phân bố kiểu hình không đều ở hai giới.',
      C: 'Di truyền ngoài nhân chỉ xảy ra ở thực vật, di truyền liên kết giới tính chỉ xảy ra ở động vật.',
      D: 'Di truyền ngoài nhân tuân theo định luật phân li, di truyền liên kết giới tính không tuân theo định luật phân li.',
    },
    correctAnswer: 'B',
    explanation:
      'Cả hai đều có lai thuận nghịch khác nhau, nhưng di truyền ngoài nhân giống mẹ ở cả hai giới, còn liên kết X biểu hiện không đều giữa đực và cái.',
  },
  {
    id: 'enuc-16',
    topicId: 'extranuclear',
    originalNumber: 16,
    question: 'Nhận định nào sau đây KHÔNG ĐÚNG khi nói về đặc điểm của gene ngoài nhân?',
    options: {
      A: 'Kết quả phép lai phân li theo các tỉ lệ cố định 3:1 hoặc 9:3:3:1 của định luật Mendel.',
      B: 'Kết quả phép lai thuận và lai nghịch thường khác nhau.',
      C: 'Tính trạng di truyền theo dòng mẹ.',
      D: 'Gene ngoài nhân có thể bị đột biến và di truyền cho thế hệ sau qua giao tử cái.',
    },
    correctAnswer: 'A',
    explanation:
      'Các bào quan (ti thể, lục lạp) phân chia ngẫu nhiên về các tế bào con nên KHÔNG tuân theo tỉ lệ phân li 3:1 hay 9:3:3:1 của Mendel.',
  },

  // === 14. TƯƠNG TÁC GIỮA KIỂU GENE VÀ MÔI TRƯỜNG (8 câu) ===
  {
    id: 'env-1',
    topicId: 'gene-environment',
    originalNumber: 1,
    question:
      'Bản chất mối quan hệ giữa kiểu gene và môi trường trong việc quy định kiểu hình của cơ thể sinh vật là:',
    options: {
      A: 'Môi trường trực tiếp biến đổi kiểu gene thành kiểu hình tương ứng.',
      B: 'Kiểu gene cung cấp thông tin chỉ dẫn, môi trường cung cấp nguyên liệu và tín hiệu điều hòa biểu hiện gene.',
      C: 'Kiểu hình quy định sự biến đổi của kiểu gene dưới tác động của môi trường.',
      D: 'Kiểu gene và môi trường hoạt động hoàn toàn độc lập với nhau.',
    },
    correctAnswer: 'B',
    explanation:
      'Kiểu gene đóng vai trò "bản thiết kế" quy định giới hạn phản ứng; môi trường cung cấp nguyên liệu và tín hiệu để gene biểu hiện thành kiểu hình.',
  },
  {
    id: 'env-2',
    topicId: 'gene-environment',
    originalNumber: 2,
    question:
      'Hiện tượng cây phù dung (Hibiscus mutabilis) có hoa màu trắng vào buổi sáng, đến đầu giờ chiều chuyển sang màu hồng là minh họa cho hiện tượng nào sau đây?',
    options: {
      A: 'Đột biến cấu trúc nhiễm sắc thể.',
      B: 'Thường biến do điều kiện môi trường thay đổi.',
      C: 'Biến dị tổ hợp phát sinh trong sinh sản hữu tính.',
      D: 'Mức phản ứng hẹp của tính trạng chất lượng.',
    },
    correctAnswer: 'B',
    explanation:
      'Hoa đổi màu trong ngày theo nhiệt độ và ánh sáng mà không làm biến đổi kiểu gene → đó là thường biến (mềm dẻo kiểu hình).',
  },
  {
    id: 'env-3',
    topicId: 'gene-environment',
    originalNumber: 3,
    question:
      'Tập hợp các kiểu hình của cùng một kiểu gene tương ứng với các điều kiện môi trường khác nhau được gọi là gì?',
    options: {
      A: 'Thường biến di truyền.',
      B: 'Biến dị tổ hợp.',
      C: 'Mức phản ứng của kiểu gene.',
      D: 'Ưu thế lai di truyền.',
    },
    correctAnswer: 'C',
    explanation:
      'Mức phản ứng là toàn bộ các kiểu hình có thể có của cùng một kiểu gene khi sống trong các điều kiện môi trường khác nhau.',
  },
  {
    id: 'env-4',
    topicId: 'gene-environment',
    originalNumber: 4,
    question: 'Bản chất của sự di truyền tính trạng từ thế hệ bố mẹ sang thế hệ con cái là di truyền:',
    options: {
      A: 'Trực tiếp các đặc điểm kiểu hình của cơ thể bố mẹ.',
      B: 'Mức phản ứng của kiểu gene với môi trường.',
      C: 'Các tác động ngoại cảnh trực tiếp lên cơ thể.',
      D: 'Các sản phẩm protein hoàn chỉnh từ tế bào bố mẹ.',
    },
    correctAnswer: 'B',
    explanation:
      'Bố mẹ không truyền trực tiếp kiểu hình có sẵn cho con mà truyền kiểu gene, tức là truyền mức phản ứng trước môi trường.',
  },
  {
    id: 'env-5',
    topicId: 'gene-environment',
    originalNumber: 5,
    question:
      'Mục đích chính của việc tiến hành phép lai kinh tế trong chọn tạo giống vật nuôi và cây trồng là:',
    options: {
      A: 'Tạo ra dòng thuần chủng ổn định qua nhiều thế hệ liên tiếp.',
      B: 'Tạo ra con lai F1 có ưu thế lai cao để sử dụng trực tiếp vào mục đích thương phẩm.',
      C: 'Duy trì nguyên vẹn các tính trạng di truyền của giống bố mẹ ban đầu.',
      D: 'Gây đột biến nhân tạo nhằm tạo ra các thể đa bội cho năng suất cao.',
    },
    correctAnswer: 'B',
    explanation:
      'Ưu thế lai cao nhất ở đời F1 rồi giảm dần ở các đời sau, nên lai kinh tế chỉ dùng F1 để khai thác sản phẩm, không dùng làm giống.',
  },
  {
    id: 'env-6',
    topicId: 'gene-environment',
    originalNumber: 6,
    question: 'Giống lợn Landrace siêu nạc nổi tiếng thế giới được lai tạo khởi đầu từ hai giống lợn nào?',
    options: {
      A: 'Lợn địa phương Đan Mạch và lợn Large White của Anh.',
      B: 'Lợn Ỉ Việt Nam và lợn Berkshire của Anh.',
      C: 'Lợn Móng Cái và lợn Duroc của Mỹ.',
      D: 'Lợn Yorkshire và lợn Ba Xuyên.',
    },
    correctAnswer: 'A',
    explanation:
      'Giống lợn Landrace bắt nguồn từ phép lai giữa lợn địa phương Đan Mạch với lợn Large White (Đại Bạch) của Anh rồi chọn lọc lâu dài.',
  },
  {
    id: 'env-7',
    topicId: 'gene-environment',
    originalNumber: 7,
    question:
      'Giống lúa ST25 được chọn tạo khởi đầu từ dạng đột biến nào trong quần thể lúa ban đầu?',
    options: {
      A: 'Cây lúa đột biến thân màu tím, hạt dài trong giống lúa CD20.',
      B: 'Cây lúa đột biến chịu mặn trong giống lúa Đài thơm 8.',
      C: 'Cây lúa đột biến kháng sâu bệnh trong giống lúa KC06-1.',
      D: 'Cây lúa đột biến hạt tròn trong giống lúa Nếp cái hoa vàng.',
    },
    correctAnswer: 'A',
    explanation:
      'Giống lúa ST25 được khởi đầu chọn tạo từ cá thể đột biến thân màu tím, hạt dài xuất hiện trong giống lúa CD20.',
  },
  {
    id: 'env-8',
    topicId: 'gene-environment',
    originalNumber: 8,
    question:
      'Nhận định nào sau đây thể hiện đúng nhất quan điểm ứng dụng hiểu biết về mức phản ứng để nâng cao tầm vóc và sức khỏe con người?',
    options: {
      A: 'Chiều cao của con người do kiểu gene quy định 100%, các yếu tố môi trường hoàn toàn không ảnh hưởng.',
      B: 'Việc rèn luyện thể thao và dinh dưỡng có thể biến đổi kiểu gene quy định chiều cao thấp thành kiểu gene quy định chiều cao lớn.',
      C: 'Chiều cao tối đa do kiểu gene quy định, việc cung cấp chế độ dinh dưỡng, vận động và sinh hoạt phù hợp giúp phát huy tối đa giới hạn mức phản ứng của kiểu gene đó.',
      D: 'Chỉ cần điều chỉnh môi trường sống thì mọi cá thể trong quần thể đều đạt được cùng một chiều cao chuẩn như nhau.',
    },
    correctAnswer: 'C',
    explanation:
      'Kiểu gene đặt ra giới hạn tối đa; dinh dưỡng, vận động và sinh hoạt hợp lý giúp con người đạt sát giới hạn cao nhất của kiểu gene mình.',
  },

  // === 15. DI TRUYỀN QUẦN THỂ (9 câu) ===
  {
    id: 'pop-1',
    topicId: 'population-genetics',
    originalNumber: 1,
    question:
      'Tập hợp tất cả các loại allele của tất cả các gene trong mọi cá thể của một quần thể tại một thời điểm xác định được gọi là',
    options: {
      A: 'kiểu gene của quần thể.',
      B: 'vốn gene của quần thể.',
      C: 'kiểu hình của quần thể.',
      D: 'bể gene dị hợp của quần thể.',
    },
    correctAnswer: 'B',
    explanation:
      'Vốn gene là toàn bộ các loại allele của tất cả các gene có trong mọi cá thể của quần thể tại một thời điểm nhất định.',
  },
  {
    id: 'pop-2',
    topicId: 'population-genetics',
    originalNumber: 2,
    question: 'Hai đặc trưng di truyền cơ bản nhất của một quần thể sinh vật là',
    options: {
      A: 'mật độ cá thể và tỉ lệ giới tính.',
      B: 'tần số allele và tần số kiểu gene.',
      C: 'nhóm tuổi và sức sinh sản của quần thể.',
      D: 'tỉ lệ cá thể đồng hợp trội và tỉ lệ cá thể đồng hợp lặn.',
    },
    correctAnswer: 'B',
    explanation:
      'Mỗi quần thể có cấu trúc di truyền đặc trưng bởi hai chỉ số: tần số allele và tần số kiểu gene. (Mật độ, nhóm tuổi là đặc trưng sinh thái.)',
  },
  {
    id: 'pop-3',
    topicId: 'population-genetics',
    originalNumber: 3,
    question: 'Tần số allele của một gene trong quần thể được tính bằng',
    options: {
      A: 'tỉ số giữa số lượng cá thể mang allele đó trên tổng số cá thể của quần thể.',
      B: 'tỉ số giữa số lượng một allele trên tổng số các loại allele của gene đó trong quần thể.',
      C: 'tích số giữa số cá thể đồng hợp tử và số cá thể dị hợp tử trong quần thể.',
      D: 'tổng số các cá thể mang kiểu hình trội chia cho tổng số cá thể mang kiểu hình lặn.',
    },
    correctAnswer: 'B',
    explanation:
      'Tần số allele = (số bản sao của allele đó) / (tổng số tất cả các allele của gene đó trong quần thể).',
  },
  {
    id: 'pop-4',
    topicId: 'population-genetics',
    originalNumber: 4,
    question: 'Tần số kiểu gene trong quần thể được xác định bằng',
    options: {
      A: 'tỉ số giữa số lượng cá thể có cùng kiểu gene trên tổng số cá thể có trong quần thể.',
      B: 'tỉ số giữa số lượng loại allele trội trên tổng số loại allele lặn của quần thể.',
      C: 'số lượng giao tử mang allele đó sinh ra trong một thế hệ.',
      D: 'phần trăm cá thể mang kiểu hình lặn trên tổng số cá thể đồng hợp.',
    },
    correctAnswer: 'A',
    explanation:
      'Tần số kiểu gene = (số cá thể có cùng kiểu gene đó) / (tổng số cá thể của quần thể).',
  },
  {
    id: 'pop-5',
    topicId: 'population-genetics',
    originalNumber: 5,
    question:
      'Quần thể có nhiều loại allele và tần số các kiểu gene dị hợp tử cao được gọi là quần thể',
    options: {
      A: 'đồng nhất di truyền.',
      B: 'suy thoái di truyền.',
      C: 'đa dạng di truyền (hay đa hình di truyền).',
      D: 'biến động di truyền.',
    },
    correctAnswer: 'C',
    explanation:
      'Càng nhiều loại allele và càng nhiều kiểu gene dị hợp thì quần thể càng đa dạng di truyền, dễ thích nghi khi môi trường thay đổi.',
  },
  {
    id: 'pop-6',
    topicId: 'population-genetics',
    originalNumber: 6,
    question:
      'Xét một gene nằm trên NST thường gồm 2 allele A và a với tần số lần lượt là p và q (p + q = 1). Trạng thái cân bằng di truyền của quần thể ngẫu phối được mô tả bằng phương trình:',
    options: {
      A: 'p² (AA) + pq (Aa) + q² (aa) = 1.',
      B: 'p² (AA) + 2pq (Aa) + q² (aa) = 1.',
      C: 'p (AA) + 2pq (Aa) + q (aa) = 1.',
      D: 'p² (AA) + 4pq (Aa) + q² (aa) = 1.',
    },
    correctAnswer: 'B',
    explanation:
      'Theo định luật Hardy – Weinberg, quần thể ngẫu phối ở trạng thái cân bằng có cấu trúc p² AA + 2pq Aa + q² aa = 1.',
  },
  {
    id: 'pop-7',
    topicId: 'population-genetics',
    originalNumber: 7,
    question:
      'Cấu trúc di truyền của quần thể cây trồng tự thụ phấn qua nhiều thế hệ biến đổi theo hướng',
    options: {
      A: 'tần số kiểu gene dị hợp tử giảm dần, tần số kiểu gene đồng hợp tử tăng dần.',
      B: 'tần số kiểu gene dị hợp tử tăng dần, tần số kiểu gene đồng hợp tử giảm dần.',
      C: 'tần số allele trội giảm dần, tần số allele lặn tăng dần.',
      D: 'tần số allele trội tăng dần, tần số allele lặn giảm dần.',
    },
    correctAnswer: 'A',
    explanation:
      'Tự thụ phấn không đổi tần số allele, nhưng qua mỗi thế hệ tỉ lệ dị hợp tử giảm một nửa và chuyển về hai dạng đồng hợp trội, lặn.',
  },
  {
    id: 'pop-8',
    topicId: 'population-genetics',
    originalNumber: 8,
    question:
      'Trong chọn giống cây trồng và vật nuôi, việc ứng dụng giao phối cận huyết và tự thụ phấn nhằm mục đích',
    options: {
      A: 'tạo ưu thế lai trực tiếp ở thế hệ F1 mà không cần lai tạo.',
      B: 'tạo ra các dòng thuần chủng đồng hợp về các gene có lợi để làm bố mẹ trong phối giống tạo ưu thế lai.',
      C: 'làm tăng tính đa dạng di truyền của giống vật nuôi, cây trồng.',
      D: 'loại bỏ hoàn toàn các allele trội có hại ra khỏi quần thể.',
    },
    correctAnswer: 'B',
    explanation:
      'Tự thụ phấn / giao phối cận huyết giúp củng cố đặc tính quý ở trạng thái đồng hợp, tạo dòng thuần chủng phục vụ lai tạo ưu thế lai.',
  },
  {
    id: 'pop-9',
    topicId: 'population-genetics',
    originalNumber: 9,
    question:
      'Một quần thể cây ngô xuất phát (P) gồm 100% cá thể có kiểu gene Aa. Cho quần thể tự thụ phấn qua 2 thế hệ (F₂). Tần số kiểu gene Aa ở thế hệ F₂ là',
    options: { A: '0,500.', B: '0,250.', C: '0,125.', D: '0,375.' },
    correctAnswer: 'B',
    explanation:
      'Công thức tự thụ phấn: Aa(Fₙ) = (1/2)ⁿ. Với n = 2: (1/2)² = 1/4 = 0,250.',
  },

  // === 16. BÀI THỰC HÀNH (4 câu) ===
  {
    id: 'prac-1',
    topicId: 'practice-lab',
    originalNumber: 1,
    level: 'NB',
    question: 'Hình ảnh bộ nhiễm sắc thể sau đây là:',
    options: {
      A: 'Thể một nhiễm.',
      B: 'Thể khuyết nhiễm.',
      C: 'Thể ba nhiễm.',
      D: 'Thể bốn nhiễm.',
    },
    correctAnswer: 'A',
    explanation:
      'Bộ NST bị mất 1 chiếc ở cặp giới tính (chỉ còn 1 chiếc X duy nhất, ký hiệu 2n − 1) → đây là thể một nhiễm (hội chứng Turner XO).',
    diagram: 'karyotype_xo',
  },
  {
    id: 'prac-2',
    topicId: 'practice-lab',
    originalNumber: 2,
    level: 'NB',
    question:
      'Cho các bước của một quy trình:\n1. Trồng những cây này trong những điều kiện môi trường khác nhau.\n2. Điểm khác biệt rõ rệt về kiểu hình giữa các cây ở hai lô là những đặc điểm thường biến.\n3. Tạo ra các cây có cùng kiểu gene.\n4. So sánh kiểu hình của các cây có cùng kiểu gene trồng trong các lô đối chứng và lô thực nghiệm.\nĐể chứng minh thường biến ở cây trồng, trình tự đúng là:',
    options: {
      A: '1 → 2 → 3 → 4.',
      B: '3 → 1 → 4 → 2.',
      C: '1 → 3 → 2 → 4.',
      D: '3 → 2 → 1 → 4.',
    },
    correctAnswer: 'B',
    explanation:
      'Trình tự khoa học: tạo cây đồng nhất kiểu gene (3) → trồng ở môi trường khác nhau (1) → so sánh kiểu hình (4) → kết luận thường biến (2).',
  },
  {
    id: 'prac-3',
    topicId: 'practice-lab',
    originalNumber: 3,
    level: 'TH',
    question: 'Hiện tượng nào sau đây không phải là thường biến?',
    options: {
      A: 'Hoa phù dung (Hibiscus mutabilis) trên cùng một cây buổi sáng có hoa màu trắng, buổi chiều chuyển sang màu hồng.',
      B: 'Trên cây hoa giấy màu đỏ xuất hiện cành hoa màu trắng.',
      C: 'Những người sinh đôi cùng trứng có cùng kiểu gene, sống ở môi trường khác nhau cũng có nhiều đặc điểm khác nhau.',
      D: 'Số lượng mắt đơn cấu thành mắt kép ở ruồi giấm thay đổi tùy thuộc vào nhiệt độ môi trường.',
    },
    correctAnswer: 'B',
    explanation:
      'Xuất hiện cành hoa trắng trên cây hoa giấy đỏ là do đột biến sinh dưỡng (biến đổi kiểu gene cục bộ), không phải thường biến do môi trường.',
  },
  {
    id: 'prac-4',
    topicId: 'practice-lab',
    originalNumber: 4,
    level: 'TH',
    question: 'Sự mềm dẻo kiểu hình (thường biến) có vai trò',
    options: {
      A: 'tạo nguồn nguyên liệu thứ cấp cho tiến hóa.',
      B: 'giúp sinh vật hình thành đặc điểm thích nghi.',
      C: 'giúp sinh vật thích nghi với sự thay đổi của môi trường.',
      D: 'tạo nguồn nguyên liệu sơ cấp cho tiến hóa.',
    },
    correctAnswer: 'C',
    explanation:
      'Thường biến không di truyền nên không tạo nguyên liệu tiến hóa; vai trò của nó là giúp cá thể thích nghi linh hoạt trước sự thay đổi của môi trường.',
  },
];

export const QUESTION_MAP: Record<string, Question> = Object.fromEntries(
  QUESTIONS.map((q) => [q.id, q])
);
