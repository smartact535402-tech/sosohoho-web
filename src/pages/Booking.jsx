import { useState } from 'react';
import { palacesData } from '../data/palacesData';
import { alleywaysData } from '../data/alleywaysCourses';
import { tombsCoursesData } from '../data/tombsCourses';
import CourseExplorer from '../components/CourseExplorer';
import './Booking.css';

const LANGUAGE_OPTIONS = [
  { id: 'ko', label: '한국어', native: '한국어', flag: '🇰🇷', desc: '한국어 전문 문화해설' },
  { id: 'en', label: '영어', native: 'English', flag: '🇺🇸', desc: 'English Tour Guide' },
  { id: 'zh', label: '중국어', native: '中文', flag: '🇨🇳', desc: '中文 专业文化导览' },
  { id: 'ja', label: '일본어', native: '日本語', flag: '🇯🇵', desc: '日本語 専門ガイドツアー' }
];

const UI_TEXT = {
  ko: {
    pageTitle: '해설 & 체험 신청',
    pageSubtitle: '한국어, 영어, 중국어, 일본어 전문 해설사와 함께 걷는 호젓하고 깊이 있는 문화유산 투어',
    bannerTitle: '다국어 맞춤 해설 & 신청 화면 언어 선택',
    bannerDesc: '원하시는 언어 버튼을 누르면 신청 화면과 해설 희망 언어가 함께 선택됩니다. (한국어 · English · 中文 · 日本語)',
    langRowLabel: '해설 언어 바로 선택:',
    durationLabel: '소요시간',
    feeLabel: '요금',
    selectedBtn: '선택됨 ✓',
    selectBtn: '프로그램 선택',
    coursePreviewSuffix: '추천 관람 코스',
    coursePreviewSub: '번호를 클릭해 예약하실 투어의 주요 지점 사진과 상세 해설을 미리 확인해 보세요',
    formTitle: '📝 해설 예약신청서 작성',
    selectedProgramLabel: '선택한 프로그램',
    langFieldTitle: '해설 희망 언어 선택',
    required: '필수',
    selectedPrefix: '선택됨',
    langCheck: '선택됨 ✓',
    langGuide: '한국어, 영어(English), 중국어(中文), 일본어(日本語) 전담 문화유산 전문 해설사가 배치되어 알기 쉽고 풍부한 이야기를 들려드립니다.',
    nameLabel: '예약자 성함',
    namePlaceholder: '홍길동',
    phoneLabel: '연락처',
    phonePlaceholder: '010-1234-5678',
    dateLabel: '희망 날짜',
    timeLabel: '희망 시간',
    guestsLabel: '참여 인원',
    langSelectLabel: '해설 언어 빠른 선택 (드롭다운)',
    messageLabel: '요청사항 (선택)',
    messagePlaceholder: '해설 진행 시 참고할 사항(외국인 동행자 유무, 희망 언어별 특별 요청 등)이 있다면 적어주세요.',
    submitBtn: '해설 예약 신청하기',
    successTitle: '🎉 해설 예약 신청이 완료되었습니다!',
    successDesc: '선택하신 언어의 전문 해설사가 배정되며, 기재하신 연락처로 상세 안내 문자가 발송됩니다.',
    ticketProgram: '프로그램',
    ticketLang: '해설 언어',
    ticketGuests: '참여 인원',
    ticketDateTime: '날짜 및 시간',
    ticketFee: '요금',
    ticketName: '예약자명',
    ticketStatus: '진행 상태',
    myBookingsTitle: '내 예약 내역',
    emptyBookings: '신청된 체험 예약이 없습니다. 상단 프로그램 중 원하는 코스와 해설 언어(한국어·영어·중국어·일본어)를 선택해 신청해 보세요!',
    receiptLang: '해설 언어',
    receiptDate: '일시',
    receiptGuests: '인원',
    receiptName: '예약자',
    receiptMsg: '요청사항',
    receiptApplied: '신청일',
    cancelBtn: '예약 취소',
    cancelConfirm: '예약을 취소하시겠습니까?',
    guestUnit: '명',
    guestGroup: '5명 이상 (단체)',
    times: [
      { value: '10:00', label: '오전 10:00' },
      { value: '14:00', label: '오후 02:00' },
      { value: '16:00', label: '오후 04:00' },
      { value: '18:30', label: '저녁 06:30 (야간)' },
      { value: '19:30', label: '저녁 07:30 (야간)' },
    ],
  },
  en: {
    pageTitle: 'Guided Tour & Experience Booking',
    pageSubtitle: 'Explore Korean palaces, royal tombs, and historic alleys with certified Korean, English, Chinese & Japanese guides',
    bannerTitle: 'Select Your Preferred Language',
    bannerDesc: 'Click a language below to switch this booking page and set your tour guide language automatically.',
    langRowLabel: 'Select Guide Language:',
    durationLabel: 'Duration',
    feeLabel: 'Fee',
    selectedBtn: 'Selected ✓',
    selectBtn: 'Select Program',
    coursePreviewSuffix: 'Recommended Route',
    coursePreviewSub: 'Click any step number below to preview photos and detailed highlights of this tour',
    formTitle: '📝 Tour Reservation Form',
    selectedProgramLabel: 'Selected Program',
    langFieldTitle: 'Choose Tour Guide Language',
    required: 'Required',
    selectedPrefix: 'Selected',
    langCheck: 'Selected ✓',
    langGuide: 'Dedicated heritage guides fluent in Korean, English, Chinese (中文), and Japanese (日本語) will accompany your tour.',
    nameLabel: 'Full Name',
    namePlaceholder: 'Jane Doe',
    phoneLabel: 'Phone / WhatsApp',
    phonePlaceholder: '+82-10-1234-5678',
    dateLabel: 'Preferred Date',
    timeLabel: 'Preferred Time',
    guestsLabel: 'Number of Guests',
    langSelectLabel: 'Guide Language (Dropdown)',
    messageLabel: 'Special Requests (Optional)',
    messagePlaceholder: 'Let us know any special requests, accessibility needs, or preferred meeting notes.',
    submitBtn: 'Submit Tour Reservation',
    successTitle: '🎉 Your tour reservation is confirmed!',
    successDesc: 'A certified guide in your chosen language will be assigned and confirmation details will be sent shortly.',
    ticketProgram: 'Program',
    ticketLang: 'Guide Language',
    ticketGuests: 'Guests',
    ticketDateTime: 'Date & Time',
    ticketFee: 'Fee',
    ticketName: 'Guest Name',
    ticketStatus: 'Status',
    myBookingsTitle: 'My Reservations',
    emptyBookings: 'No reservations yet. Choose a program and your preferred language (English, Chinese, Japanese, Korean) above!',
    receiptLang: 'Language',
    receiptDate: 'Date/Time',
    receiptGuests: 'Guests',
    receiptName: 'Name',
    receiptMsg: 'Request',
    receiptApplied: 'Booked on',
    cancelBtn: 'Cancel Booking',
    cancelConfirm: 'Are you sure you want to cancel this reservation?',
    guestUnit: ' guest(s)',
    guestGroup: '5+ guests (Group)',
    times: [
      { value: '10:00', label: '10:00 AM' },
      { value: '14:00', label: '02:00 PM' },
      { value: '16:00', label: '04:00 PM' },
      { value: '18:30', label: '06:30 PM (Evening)' },
      { value: '19:30', label: '07:30 PM (Night)' },
    ],
  },
  zh: {
    pageTitle: '文化遗产讲解与体验预约',
    pageSubtitle: '提供韩语、英语、中文、日语专业文化讲解员，带您深度漫步韩国古宫、王陵与胡同',
    bannerTitle: '多语言专业讲解与页面语言选择',
    bannerDesc: '点击下方语言按钮即可切换预约界面语言，并自动选择对应的讲解语言。',
    langRowLabel: '快速选择讲解语言:',
    durationLabel: '所需时间',
    feeLabel: '费用',
    selectedBtn: '已选择 ✓',
    selectBtn: '选择此项目',
    coursePreviewSuffix: '推荐游览路线',
    coursePreviewSub: '点击下方编号即可预览各景点的实景照片与详细讲解内容',
    formTitle: '📝 填写讲解预约申请表',
    selectedProgramLabel: '已选项目',
    langFieldTitle: '选择讲解语言',
    required: '必选',
    selectedPrefix: '已选',
    langCheck: '已选 ✓',
    langGuide: '我们将为您安排精通韩语、英语(English)、中文、日语(日本語)的专业文化遗产讲解员。',
    nameLabel: '预约人姓名',
    namePlaceholder: '请输入姓名',
    phoneLabel: '联系电话',
    phonePlaceholder: '+82-10-1234-5678',
    dateLabel: '预约日期',
    timeLabel: '预约时间',
    guestsLabel: '参加人数',
    langSelectLabel: '讲解语言快速选择 (下拉菜单)',
    messageLabel: '备注需求 (选填)',
    messagePlaceholder: '如有同行人员说明或特殊游览需求，请在此填写。',
    submitBtn: '提交讲解预约申请',
    successTitle: '🎉 讲解预约申请已提交成功！',
    successDesc: '我们将为您安排所选语言的专业讲解员，并通过您填写的联系方式发送确认信息。',
    ticketProgram: '预约项目',
    ticketLang: '讲解语言',
    ticketGuests: '参加人数',
    ticketDateTime: '日期与时间',
    ticketFee: '费用',
    ticketName: '预约人',
    ticketStatus: '状态',
    myBookingsTitle: '我的预约记录',
    emptyBookings: '暂无预约记录。请在上方选择您喜欢的路线与讲解语言（中文·英语·日语·韩语）进行预约！',
    receiptLang: '讲解语言',
    receiptDate: '时间',
    receiptGuests: '人数',
    receiptName: '预约人',
    receiptMsg: '备注',
    receiptApplied: '申请日期',
    cancelBtn: '取消预约',
    cancelConfirm: '确定要取消此预约吗？',
    guestUnit: '人',
    guestGroup: '5人以上 (团体)',
    times: [
      { value: '10:00', label: '上午 10:00' },
      { value: '14:00', label: '下午 14:00' },
      { value: '16:00', label: '下午 16:00' },
      { value: '18:30', label: '傍晚 18:30 (夜游)' },
      { value: '19:30', label: '晚上 19:30 (夜游)' },
    ],
  },
  ja: {
    pageTitle: '解説ツアー・体験お申し込み',
    pageSubtitle: '韓国語・英語・中国語・日本語の専門ガイドと巡る、静かで奥深い韓国文化遺産ツアー',
    bannerTitle: '多言語ガイド＆表示言語の選択',
    bannerDesc: '下の言語ボタンをクリックすると、画面表示と希望ガイド言語が同時に切り替わります。',
    langRowLabel: 'ガイド言語を選択:',
    durationLabel: '所要時間',
    feeLabel: '料金',
    selectedBtn: '選択中 ✓',
    selectBtn: 'コースを選択',
    coursePreviewSuffix: 'おすすめ観覧コース',
    coursePreviewSub: '下の番号をクリックすると各スポットの写真と詳しい解説をプレビューできます',
    formTitle: '📝 ガイドツアー予約フォーム',
    selectedProgramLabel: '選択中のプログラム',
    langFieldTitle: '希望ガイド言語を選択',
    required: '必須',
    selectedPrefix: '選択中',
    langCheck: '選択中 ✓',
    langGuide: '韓国語・英語(English)・中国語(中文)・日本語の専任文化遺産ガイドが分かりやすくご案内いたします。',
    nameLabel: 'お名前',
    namePlaceholder: '山田 太郎',
    phoneLabel: 'ご連絡先',
    phonePlaceholder: '+82-10-1234-5678',
    dateLabel: 'ご希望日',
    timeLabel: 'ご希望時間',
    guestsLabel: '参加人数',
    langSelectLabel: '希望ガイド言語（プルダウン）',
    messageLabel: 'ご要望・備考（任意）',
    messagePlaceholder: 'ご同行者様やご案内に関するご要望がありましたらご記入ください。',
    submitBtn: 'ガイドツアーを申し込む',
    successTitle: '🎉 ガイドツアーのお申し込みが完了しました！',
    successDesc: 'ご希望言語の専門ガイドを手配し、ご連絡先へ詳細をご案内いたします。',
    ticketProgram: 'プログラム',
    ticketLang: 'ガイド言語',
    ticketGuests: '参加人数',
    ticketDateTime: '日時',
    ticketFee: '料金',
    ticketName: 'お名前',
    ticketStatus: 'ステータス',
    myBookingsTitle: '予約履歴',
    emptyBookings: 'まだ予約がありません。上のプログラムからご希望のコースと言語（日本語・英語・中国語・韓国語）を選んでお申し込みください。',
    receiptLang: 'ガイド言語',
    receiptDate: '日時',
    receiptGuests: '人数',
    receiptName: '予約者',
    receiptMsg: 'ご要望',
    receiptApplied: '申込日',
    cancelBtn: '予約をキャンセル',
    cancelConfirm: '予約をキャンセルしてもよろしいですか？',
    guestUnit: '名',
    guestGroup: '5名以上 (団体)',
    times: [
      { value: '10:00', label: '午前 10:00' },
      { value: '14:00', label: '午後 14:00' },
      { value: '16:00', label: '午後 16:00' },
      { value: '18:30', label: '夕方 18:30 (夜間)' },
      { value: '19:30', label: '夜 19:30 (夜間)' },
    ],
  },
};

const PROGRAMS = [
  {
    id: 1,
    name: '경복궁 야간 해설 투어',
    names: {
      ko: '경복궁 야간 해설 투어',
      en: 'Gyeongbokgung Palace Guided Tour',
      zh: '景福宫专业讲解游',
      ja: '景福宮 解説ガイドツアー',
    },
    desc: '조선 왕조의 법궁으로 가장 웅장한 경복궁에서 은은한 달빛과 함께 근정전, 경회루의 아름다움을 거닐며 궁궐 야경의 백미를 감상합니다.',
    descs: {
      ko: '조선 왕조의 법궁으로 가장 웅장한 경복궁에서 은은한 달빛과 함께 근정전, 경회루의 아름다움을 거닐며 궁궐 야경의 백미를 감상합니다.',
      en: 'Walk through the grandest Joseon royal palace—Geunjeongjeon Hall and Gyeonghoeru Pavilion—with rich historical storytelling.',
      zh: '漫步朝鲜王朝最宏伟的正宫景福宫，深入探访勤政殿、庆会楼与香远亭的历史故事与建筑美学。',
      ja: '朝鮮王朝最大の法宮・景福宮を巡り、勤政殿や慶会楼の壮麗な建築美と王室の歴史を深く味わいます。',
    },
    duration: '2시간',
    fee: '20,000원',
    image: '/palace_gyeongbokgung.jpg',
    languages: ['한국어', '영어', '중국어', '일본어']
  },
  {
    id: 2,
    name: '창덕궁 전각 & 낙선재 해설 투어',
    names: {
      ko: '창덕궁 전각 & 낙선재 해설 투어',
      en: 'Changdeokgung Halls & Nakseonjae Tour',
      zh: '昌德宫殿阁与乐善斋讲解游',
      ja: '昌徳宮 殿閣＆楽善斎 解説ツアー',
    },
    desc: '유네스코 세계문화유산인 창덕궁의 돈화문과 인정전에서 시작해 왕세자의 배움터 성정각과 단아한 한옥 공간 낙선재까지 거닐며 궁궐의 깊은 역사와 건축미를 만납니다.',
    descs: {
      ko: '유네스코 세계문화유산인 창덕궁의 돈화문과 인정전에서 시작해 왕세자의 배움터 성정각과 단아한 한옥 공간 낙선재까지 거닐며 궁궐의 깊은 역사와 건축미를 만납니다.',
      en: 'Explore UNESCO-listed Changdeokgung Palace from Donhwamun Gate and Injeongjeon Hall through the Crown Prince’s Seongjeonggak to the serene Nakseonjae complex.',
      zh: '走进联合国教科文组织世界文化遗产昌德宫，从敦化门、仁政殿出发，途经东宫诚正阁，最后漫步素雅幽静的乐善斋，感受朝鲜宫廷建筑之美。',
      ja: 'ユネスコ世界遺産・昌徳宮の敦化門・仁政殿から、王世子の学び舎・誠正閣を経て、気品あふれる韓屋・楽善斎までを巡る解説ツアーです。',
    },
    duration: '1시간 40분',
    fee: '25,000원',
    image: '/palace_changdeokgung.jpg',
    languages: ['한국어', '영어', '중국어', '일본어']
  },
  {
    id: 3,
    name: '덕수궁 돌담길 & 야간 투어',
    names: {
      ko: '덕수궁 돌담길 & 야간 투어',
      en: 'Deoksugung Stone Wall & Night Tour',
      zh: '德寿宫石墙路与夜游讲解',
      ja: '徳寿宮トルダムギル＆夜間ツアー',
    },
    desc: '전통 목조건축과 서양식 석조전이 조화롭게 어우러진 덕수궁을 은은한 야간 조명 아래 거닐며 파란만장한 대한제국 시기의 역사를 듣습니다.',
    descs: {
      ko: '전통 목조건축과 서양식 석조전이 조화롭게 어우러진 덕수궁을 은은한 야간 조명 아래 거닐며 파란만장한 대한제국 시기의 역사를 듣습니다.',
      en: 'Experience the unique blend of traditional wooden halls and Western neoclassical Seokjojeon under warm evening lights.',
      zh: '在柔美灯光下欣赏传统木构殿阁与西洋石造殿交融的德寿宫，聆听大韩帝国时期的近代风云故事。',
      ja: '伝統木造建築と西洋式石造殿が調和する徳寿宮を散策しながら、激動の大韓帝国の歴史を紐解きます。',
    },
    duration: '1시간 30분',
    fee: '15,000원',
    image: '/palace_deoksugung.jpg',
    languages: ['한국어', '영어', '중국어', '일본어']
  },
  {
    id: 4,
    name: '창경궁 대온실 & 춘당지 투어',
    names: {
      ko: '창경궁 대온실 & 춘당지 투어',
      en: 'Changgyeonggung Greenhouse & Pond Tour',
      zh: '昌庆宫大温室与春塘池游览',
      ja: '昌慶宮・大温室＆春塘池ツアー',
    },
    desc: '왕실 가족의 정겨운 생활 공간이었던 창경궁의 춘당지 연못을 돌며, 한국 최초의 서양식 식물원인 대온실의 고풍스러운 야경을 감상합니다.',
    descs: {
      ko: '왕실 가족의 정겨운 생활 공간이었던 창경궁의 춘당지 연못을 돌며, 한국 최초의 서양식 식물원인 대온실의 고풍스러운 야경을 감상합니다.',
      en: 'Stroll around picturesque Chundangji Pond and visit Korea’s first Western-style glass greenhouse inside Changgyeonggung.',
      zh: '漫步充满王室生活气息的昌庆宫与春塘池，探访韩国首座西洋式玻璃温室大温室。',
      ja: '王室家族の温かな暮らしが息づく昌慶宮で、春塘池の散策と韓国初の西洋式ガラス温室・大温室を鑑賞します。',
    },
    duration: '1시간 30분',
    fee: '15,000원',
    image: '/palace_changgyeonggung.jpg',
    languages: ['한국어', '영어', '중국어', '일본어']
  },
  {
    id: 5,
    name: '북촌 한옥마을 골목길 산책',
    names: {
      ko: '북촌 한옥마을 골목길 산책',
      en: 'Bukchon Hanok Village Alley Walk',
      zh: '北村韩屋村胡同漫步',
      ja: '北村韓屋村・路地裏散策',
    },
    desc: '도심의 빌딩 숲을 벗어나 구불구불 이어지는 북촌 한옥마을 골목길 사이로 나지막한 돌담과 기와지붕이 주는 옛 골목의 여유를 만끽합니다.',
    descs: {
      ko: '도심의 빌딩 숲을 벗어나 구불구불 이어지는 북촌 한옥마을 골목길 사이로 나지막한 돌담과 기와지붕이 주는 옛 골목의 여유를 만끽합니다.',
      en: 'Wander through timeless tiled-roof alleys of Bukchon Hanok Village, traditional craft workshops, and Samcheong-dong.',
      zh: '远离都市喧嚣，穿梭在青瓦石墙绵延的北村韩屋村小巷、传统工坊与三清洞咖啡街。',
      ja: '瓦屋根と石垣が連なる北村韓屋村の風情ある路地や伝統工房、三清洞カフェ通りをゆったり歩きます。',
    },
    duration: '2시간',
    fee: '10,000원',
    image: '/alleyway_bukchon.jpg',
    languages: ['한국어', '영어', '중국어', '일본어']
  },
  {
    id: 6,
    name: '서촌 마을 골목길 산책',
    names: {
      ko: '서촌 마을 골목길 산책',
      en: 'Seochon Historic Village Walk',
      zh: '西村文艺胡同漫步',
      ja: '西村（ソチョン）アート＆路地散策',
    },
    desc: '경복궁 서쪽 서촌 골목 구석구석 숨어있는 작은 갤러리, 유서 깊은 예술인들의 흔적, 그리고 대오서점 같은 다정한 시간의 숨결을 걷습니다.',
    descs: {
      ko: '경복궁 서쪽 서촌 골목 구석구석 숨어있는 작은 갤러리, 유서 깊은 예술인들의 흔적, 그리고 대오서점 같은 다정한 시간의 숨결을 걷습니다.',
      en: 'Explore Tongin Market, Suseongdong Valley, Park No-soo Art Museum, and Seoul’s oldest bookstore in charming Seochon.',
      zh: '探访景福宫西侧充满艺术气息的西村胡同，打卡通仁市场、水声洞溪谷、朴鲁寿美术馆与大悟书店。',
      ja: '景福宮の西側に広がる西村で、通仁市場・水声洞渓谷・朴魯寿美術館・大悟書店など文化と芸術の息吹を巡ります。',
    },
    duration: '2시간',
    fee: '10,000원',
    image: '/alleyway_seochon.jpg',
    languages: ['한국어', '영어', '중국어', '일본어']
  },
  {
    id: 7,
    name: '정동길 근대 역사 산책',
    names: {
      ko: '정동길 근대 역사 산책',
      en: 'Jeongdong Modern History Walk',
      zh: '贞洞路近代历史漫步',
      ja: '貞洞キル 近代歴史散策',
    },
    desc: '붉은 벽돌의 정동제일교회와 이국적인 옛 근대 건축물들이 숨 쉬는 낭만 가득한 정동길 산책로를 걸어봅니다.',
    descs: {
      ko: '붉은 벽돌의 정동제일교회와 이국적인 옛 근대 건축물들이 숨 쉬는 낭만 가득한 정동길 산책로를 걸어봅니다.',
      en: 'Walk the romantic ginkgo-lined Jeongdong-gil past red-brick churches, Seoul Museum of Art, and historic Jungmyeongjeon.',
      zh: '沿浪漫的德寿宫石墙路走进贞洞，探访红砖贞洞第一教会、首尔市立美术馆与重明殿。',
      ja: '赤レンガの貞洞第一教会やソウル市立美術館、重明殿など、ロマンあふれる近代建築の通りを歩きます。',
    },
    duration: '1시간 30분',
    fee: '무료',
    image: '/alleyway_jeongdong.jpg',
    languages: ['한국어', '영어', '중국어', '일본어']
  },
  {
    id: 8,
    name: '조선 왕릉 & 종묘 해설 투어',
    names: {
      ko: '조선 왕릉 & 종묘 해설 투어',
      en: 'Jongmyo Shrine & Royal Tombs Tour',
      zh: '宗庙与朝鲜王陵世界遗产游',
      ja: '宗廟＆朝鮮王陵 解説ツアー',
    },
    desc: '유네스코 세계문화유산인 종묘의 웅장한 정전과 자연 속에 조영된 아늑한 왕릉의 숲길을 걸으며 조선의 혼과 역사를 배우는 코스입니다.',
    descs: {
      ko: '유네스코 세계문화유산인 종묘의 웅장한 정전과 자연 속에 조영된 아늑한 왕릉의 숲길을 걸으며 조선의 혼과 역사를 배우는 코스입니다.',
      en: 'Walk the solemn architectural halls of UNESCO World Heritage Jongmyo Shrine and tranquil pine-forested Royal Tombs.',
      zh: '深度探访联合国世界遗产宗庙庄严的正殿与朝鲜王陵松林步道，感受朝鲜王室礼制与自然美学。',
      ja: 'ユネスコ世界遺産・宗廟の荘厳な正殿と、豊かな森に抱かれた朝鮮王陵を巡り、朝鮮王朝の精神文化に触れます。',
    },
    duration: '2시간 30분',
    fee: '15,000원',
    image: '/joseon_tomb_banner.jpg',
    languages: ['한국어', '영어', '중국어', '일본어']
  }
];

const getProgramCourse = (programId) => {
  switch (Number(programId)) {
    case 1: {
      const p = palacesData.find((item) => item.id === 1);
      return { steps: p.route, fallbackImage: p.image, totalDuration: p.totalDuration };
    }
    case 2: {
      const p = palacesData.find((item) => item.id === 2);
      return { steps: p.route, fallbackImage: p.image, totalDuration: p.totalDuration };
    }
    case 3: {
      const p = palacesData.find((item) => item.id === 3);
      return { steps: p.route, fallbackImage: p.image, totalDuration: p.totalDuration };
    }
    case 4: {
      const p = palacesData.find((item) => item.id === 4);
      return { steps: p.route, fallbackImage: p.image, totalDuration: p.totalDuration };
    }
    case 5: {
      const a = alleywaysData.find((item) => item.id === 'bukchon');
      return { steps: a.steps, fallbackImage: a.image, totalDuration: a.totalDuration };
    }
    case 6: {
      const a = alleywaysData.find((item) => item.id === 'seochon');
      return { steps: a.steps, fallbackImage: a.image, totalDuration: a.totalDuration };
    }
    case 7: {
      const a = alleywaysData.find((item) => item.id === 'jeongdong');
      return { steps: a.steps, fallbackImage: a.image, totalDuration: a.totalDuration };
    }
    case 8:
    default: {
      const t = tombsCoursesData.find((item) => item.id === 'jongmyo');
      return { steps: t.steps, fallbackImage: t.fallbackImage, totalDuration: t.totalDuration };
    }
  }
};

const getLanguageMeta = (lang) => {
  switch (lang) {
    case '영어':
      return { flag: '🇺🇸', label: '영어', native: 'English', code: 'en' };
    case '중국어':
      return { flag: '🇨🇳', label: '중국어', native: '中文', code: 'zh' };
    case '일본어':
      return { flag: '🇯🇵', label: '일본어', native: '日本語', code: 'ja' };
    default:
      return { flag: '🇰🇷', label: '한국어', native: '한국어', code: 'ko' };
  }
};

const Booking = () => {
  const [bookings, setBookings] = useState(() => {
    try {
      const saved = localStorage.getItem('sosohoho_bookings');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [uiLang, setUiLang] = useState('ko');
  const [selectedProgram, setSelectedProgram] = useState(PROGRAMS[0].id);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    language: '한국어',
    date: '',
    time: '18:30',
    guests: '1',
    message: ''
  });
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [lastBooking, setLastBooking] = useState(null);

  const t = UI_TEXT[uiLang] || UI_TEXT.ko;

  // Top switcher updates BOTH page UI language and form commentary language
  const handleUiAndTourLanguageSwitch = (langObj) => {
    setUiLang(langObj.id);
    setFormData((prev) => ({
      ...prev,
      language: langObj.label,
    }));
  };

  // Selecting a program (optionally with a specific language chip clicked on the card)
  const selectProgramHandler = (programId, langLabel = null) => {
    setSelectedProgram(programId);
    if (langLabel) {
      const matched = LANGUAGE_OPTIONS.find((l) => l.label === langLabel);
      setFormData((prev) => ({ ...prev, language: langLabel }));
      if (matched) setUiLang(matched.id);
    }
    const formElement = document.getElementById('booking-form-section');
    if (formElement) {
      formElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLanguageSelect = (langLabel) => {
    setFormData((prev) => ({
      ...prev,
      language: langLabel
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const program = PROGRAMS.find((p) => p.id === Number(selectedProgram));
    const newBooking = {
      id: Date.now().toString(),
      programName: program.name,
      programFee: program.fee,
      language: formData.language || '한국어',
      status: '대기중',
      ...formData,
      bookingDate: new Date().toLocaleDateString()
    };

    const updatedBookings = [newBooking, ...bookings];
    setBookings(updatedBookings);
    localStorage.setItem('sosohoho_bookings', JSON.stringify(updatedBookings));

    setLastBooking(newBooking);
    setSubmitSuccess(true);

    // Keep selected commentary language after submit for convenience
    setFormData((prev) => ({
      name: '',
      phone: '',
      language: prev.language,
      date: '',
      time: '18:30',
      guests: '1',
      message: ''
    }));

    setTimeout(() => {
      setSubmitSuccess(false);
    }, 8000);
  };

  const handleCancelBooking = (bookingId) => {
    if (window.confirm(t.cancelConfirm)) {
      const updated = bookings.filter((b) => b.id !== bookingId);
      setBookings(updated);
      localStorage.setItem('sosohoho_bookings', JSON.stringify(updated));
    }
  };

  const activeProgram = PROGRAMS.find((p) => p.id === Number(selectedProgram)) || PROGRAMS[0];
  const activeCourse = getProgramCourse(activeProgram.id);

  return (
    <section className="section" style={{ backgroundColor: 'var(--color-ivory)' }}>
      <div className="container">
        <h2 className="section-title">{t.pageTitle}</h2>
        <p className="section-subtitle">{t.pageSubtitle}</p>

        {/* 다국어 전환 & 해설 언어 빠른 선택 바 */}
        <div className="language-support-banner card animate-fade-in">
          <div className="support-banner-icon">🌐</div>
          <div className="support-banner-content">
            <h4>{t.bannerTitle}</h4>
            <p>{t.bannerDesc}</p>
          </div>
          <div className="support-banner-chips" role="group" aria-label="언어 선택">
            {LANGUAGE_OPTIONS.map((lang) => {
              const isSelected = uiLang === lang.id;
              return (
                <button
                  key={lang.id}
                  type="button"
                  className={`banner-lang-chip banner-lang-btn ${isSelected ? 'active' : ''}`}
                  onClick={() => handleUiAndTourLanguageSwitch(lang)}
                  aria-pressed={isSelected}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.native}</span>
                  {lang.id !== 'ko' && <span className="banner-lang-kr">({lang.label})</span>}
                </button>
              );
            })}
          </div>
        </div>

        {/* 프로그램 소개 그리드 */}
        <div className="booking-programs-grid">
          {PROGRAMS.map((program) => (
            <div key={program.id} className={`booking-program-card ${selectedProgram === program.id ? 'active' : ''}`}>
              <div className="program-img-wrapper">
                <img src={program.image} alt={program.names[uiLang] || program.name} />
                <span className="program-badge-fee">{program.fee}</span>
              </div>
              <div className="program-details">
                <h3 className="program-title">{program.names[uiLang] || program.name}</h3>
                <p className="program-desc">{program.descs[uiLang] || program.desc}</p>

                {/* 클릭 가능한 다국어 해설 선택 버튼 */}
                <div className="program-languages-row">
                  <span className="lang-tag-label">{t.langRowLabel}</span>
                  <div className="lang-tag-chips">
                    {LANGUAGE_OPTIONS.map((lang) => {
                      const isChipActive =
                        selectedProgram === program.id && formData.language === lang.label;
                      return (
                        <button
                          key={lang.id}
                          type="button"
                          className={`lang-chip lang-chip-btn ${isChipActive ? 'active' : ''}`}
                          onClick={() => selectProgramHandler(program.id, lang.label)}
                        >
                          {lang.flag} {lang.native}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="program-meta">
                  <span>⏱ {t.durationLabel}: {program.duration}</span>
                  <span>💳 {t.feeLabel}: {program.fee}</span>
                </div>
                <button
                  type="button"
                  className={`btn ${selectedProgram === program.id ? 'btn-accent' : 'btn-outline'}`}
                  onClick={() => selectProgramHandler(program.id)}
                >
                  {selectedProgram === program.id ? t.selectedBtn : t.selectBtn}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 선택한 프로그램의 추천 관람 코스 미리보기 */}
        <div className="booking-course-preview card">
          <CourseExplorer
            variant="standard"
            title={`${activeProgram.names[uiLang] || activeProgram.name} · ${t.coursePreviewSuffix}`}
            subtitle={t.coursePreviewSub}
            steps={activeCourse.steps}
            fallbackImage={activeCourse.fallbackImage}
            totalDuration={activeCourse.totalDuration}
            courseKey={`booking-${activeProgram.id}`}
            defaultOpen={true}
          />
        </div>

        {/* 예약 폼 섹션 */}
        <div id="booking-form-section" className="booking-form-wrapper card">
          <div className="form-header">
            <h3>{t.formTitle}</h3>
            <p>
              {t.selectedProgramLabel}:{' '}
              <span className="highlight-program-name">
                {activeProgram.names[uiLang] || activeProgram.name}
              </span>
            </p>
          </div>

          <form onSubmit={handleSubmit} className="booking-form">
            {/* 해설 희망 언어 선택 섹션 (한국어 · 영어 · 중국어 · 일본어) */}
            <div className="form-group lang-selection-group">
              <div className="lang-header">
                <label className="lang-header-label">
                  <span className="lang-icon">🌐</span>
                  <span>{t.langFieldTitle}</span>
                  <span className="required-tag">{t.required}</span>
                </label>
                <span className="lang-current-badge">
                  {t.selectedPrefix}: {getLanguageMeta(formData.language).flag} {getLanguageMeta(formData.language).label} ({getLanguageMeta(formData.language).native})
                </span>
              </div>

              <div className="language-selector-grid">
                {LANGUAGE_OPTIONS.map((lang) => {
                  const isSelected = formData.language === lang.label;
                  return (
                    <button
                      key={lang.id}
                      type="button"
                      className={`lang-option-card ${isSelected ? 'active' : ''}`}
                      onClick={() => handleLanguageSelect(lang.label)}
                      aria-pressed={isSelected}
                    >
                      <div className="lang-option-top">
                        <span className="lang-flag">{lang.flag}</span>
                        <span className="lang-name">{lang.label}</span>
                        {isSelected && <span className="lang-check-pill">{t.langCheck}</span>}
                      </div>
                      <div className="lang-option-sub">
                        <span className="lang-native-title">{lang.native}</span>
                        <span className="lang-desc">{lang.desc}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="lang-guide-banner">
                <span className="guide-icon">💡</span>
                <span>{t.langGuide}</span>
              </div>
            </div>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="name">{t.nameLabel}</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  placeholder={t.namePlaceholder}
                  value={formData.name}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone">{t.phoneLabel}</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  placeholder={t.phonePlaceholder}
                  value={formData.phone}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="date">{t.dateLabel}</label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  required
                  value={formData.date}
                  onChange={handleInputChange}
                />
              </div>

              <div className="form-group">
                <label htmlFor="time">{t.timeLabel}</label>
                <select
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleInputChange}
                >
                  {t.times.map((slot) => (
                    <option key={slot.value} value={slot.value}>
                      {slot.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="guests">{t.guestsLabel}</label>
                <select
                  id="guests"
                  name="guests"
                  value={formData.guests}
                  onChange={handleInputChange}
                >
                  <option value="1">1{t.guestUnit}</option>
                  <option value="2">2{t.guestUnit}</option>
                  <option value="3">3{t.guestUnit}</option>
                  <option value="4">4{t.guestUnit}</option>
                  <option value="5">{t.guestGroup}</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="language-select">{t.langSelectLabel}</label>
                <select
                  id="language-select"
                  name="language"
                  value={formData.language}
                  onChange={handleInputChange}
                >
                  {LANGUAGE_OPTIONS.map((lang) => (
                    <option key={lang.id} value={lang.label}>
                      {lang.flag} {lang.label} ({lang.native})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-group msg-group">
              <label htmlFor="message">{t.messageLabel}</label>
              <textarea
                id="message"
                name="message"
                placeholder={t.messagePlaceholder}
                value={formData.message}
                onChange={handleInputChange}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-block">{t.submitBtn}</button>
          </form>
        </div>

        {/* 예약 성공 알림 및 티켓 */}
        {submitSuccess && lastBooking && (
          <div className="booking-success-alert card animate-pop-in">
            <div className="alert-content">
              <h4>{t.successTitle}</h4>
              <p>{t.successDesc}</p>
              <div className="success-ticket">
                <div className="ticket-header">sosohoho TOUR TICKET</div>
                <div className="ticket-body">
                  <div className="ticket-field">
                    <span className="label">{t.ticketProgram}</span>
                    <span className="value">{lastBooking.programName}</span>
                  </div>
                  <div className="ticket-row">
                    <div className="ticket-field">
                      <span className="label">{t.ticketLang}</span>
                      <span className="value text-accent">
                        {getLanguageMeta(lastBooking.language).flag} {lastBooking.language} ({getLanguageMeta(lastBooking.language).native})
                      </span>
                    </div>
                    <div className="ticket-field">
                      <span className="label">{t.ticketGuests}</span>
                      <span className="value">{lastBooking.guests}{t.guestUnit}</span>
                    </div>
                  </div>
                  <div className="ticket-row">
                    <div className="ticket-field">
                      <span className="label">{t.ticketDateTime}</span>
                      <span className="value">{lastBooking.date} / {lastBooking.time}</span>
                    </div>
                    <div className="ticket-field">
                      <span className="label">{t.ticketFee}</span>
                      <span className="value text-accent">{lastBooking.programFee}</span>
                    </div>
                  </div>
                  <div className="ticket-row">
                    <div className="ticket-field">
                      <span className="label">{t.ticketName}</span>
                      <span className="value">{lastBooking.name} ({lastBooking.phone})</span>
                    </div>
                    <div className="ticket-field">
                      <span className="label">{t.ticketStatus}</span>
                      <span className="value">{lastBooking.status || '대기중'}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 신청 내역 목록 */}
        <div className="my-bookings-section">
          <h3 className="section-sub-title">{t.myBookingsTitle} ({bookings.length})</h3>
          {bookings.length === 0 ? (
            <div className="empty-bookings-box card">
              <p>{t.emptyBookings}</p>
            </div>
          ) : (
            <div className="bookings-list">
              {bookings.map((booking) => {
                const langInfo = getLanguageMeta(booking.language);
                return (
                  <div key={booking.id} className="booking-receipt-card card animate-fade-in">
                    <div className={`receipt-status-badge ${
                      booking.status === '승인됨' ? 'approved' :
                      booking.status === '취소됨' ? 'cancelled' : 'pending'
                    }`}>
                      {booking.status || '대기중'}
                    </div>
                    <h4 className="receipt-program-title">{booking.programName}</h4>
                    <div className="receipt-details">
                      <div className="receipt-lang-highlight">
                        <strong>{t.receiptLang}:</strong>
                        <span className={`receipt-lang-badge lang-${langInfo.code}`}>
                          {langInfo.flag} {booking.language || '한국어'} ({langInfo.native})
                        </span>
                      </div>
                      <div>
                        <strong>{t.receiptDate}:</strong> {booking.date} / {booking.time}
                      </div>
                      <div>
                        <strong>{t.receiptGuests}:</strong> {booking.guests}{t.guestUnit}
                      </div>
                      <div>
                        <strong>{t.receiptName}:</strong> {booking.name} ({booking.phone})
                      </div>
                      {booking.message && (
                        <div className="receipt-msg">
                          <strong>{t.receiptMsg}:</strong> "{booking.message}"
                        </div>
                      )}
                    </div>
                    <div className="receipt-footer">
                      <span className="receipt-date">{t.receiptApplied}: {booking.bookingDate}</span>
                      <button
                        type="button"
                        className="btn-cancel"
                        onClick={() => handleCancelBooking(booking.id)}
                      >
                        {t.cancelBtn}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Booking;
