/* =====================================================================
   Swissport AirScope · 2026년 12월호 「2026 항공보안 연간 결산 특집」 (issue.js)
   원본: 12월호 요약 보고서 (확인일 2026.12.18, 링크 검수 2026.12.18)
   지난 호 헤드라인: 3~11월호 최종 HTML
   ===================================================================== */
window.AIRSCOPE_ISSUE = {
  meta: {
    year: 2026,
    monthLabel: "12월호",
    badge: "2026 DEC",
    pageTitle: "Swissport AirScope - 2026년 12월호 연간 결산 특집",
    reportName: "2026 항공보안 연간 결산",
    logo: "spkLogoNEW.jpg",
    accent: "rose",                       // 이달의 톤 컬러
    publisher: "스위스포트코리아 총무보안팀",
    // 오디오가 준비되면: { src: "1.m4a", title: "12월호 연간 결산 요약" }  (null이면 플레이어 숨김)
    audio: null
  },

  hero: {
    eyebrow: "연간 결산 특집 · 3~11월호 재조명 · 12월 신규 이슈",
    titleLines: [
      ["장비는 ", { hl: "진화했고", color: "sky" }, ","],
      ["마지막 확인은 여전히 ", { hl: "우리 손에", color: "orange" }]
    ],
    summary: "2026년 항공보안 사고 대부분은 장비보다 **사람의 확인 한 번**이 빠진 곳에서 났습니다. 4월 김해공항 실탄 반입부터 12월 OR탐보공항 서류 미확인 출국까지 같은 패턴이 이어졌습니다.",
    keywords: ["위해물품 미적발", "출입통제·신원확인", "드론 대응", "장애 시 수동 절차", "One Standard"],
    flowLabel: "Threat → Tech → Last Check",
    flow: [
      { title: "위협 진화", lines: ["드론 · GPS 전파 교란", "시스템 장애 · 정보 유출"], tag: "하늘과 전산으로 확장", color: "orange" },
      { title: "장비 진화", lines: ["AI X-ray · 3D CT", "생체인식 · 원격 검색"], tag: "그래도 틈은 남는다", color: "sky" },
      { title: "마지막 확인", lines: ["대조 · 출입 통제", "이상 징후 즉시 보고"], tag: "사람이 지킨다", color: "emerald" }
    ],
    kpis: [
      { label: "검색대 미적발 통과", value: "73건", count: { end: 73, suffix: "건" }, note: "반입금지 물품 · 2021~2026.9 · 10월호", color: "rose" },
      { label: "미 전역 이륙 중단", value: "4시간 25분", note: "11.13 관제 통신 장애 · 11월호", color: "sky" },
      { label: "불법 드론 통제 반경", value: "9.3km", count: { end: 9.3, decimals: 1, suffix: "km" }, note: "공항 관제권 기준 · 8월호", color: "amber" },
      { label: "통합 대한항공 출범", value: "12.17", note: "항공기 약 230대 · 임직원 약 2만 8,100명", color: "emerald" }
    ]
  },

  /* 연간 결산 특집 시그니처 인터랙션: 월별 타임라인 */
  archive: {
    eyebrow: "2026 Year in Review",
    title: "2026 항공보안 연표: 1월부터 12월까지",
    subtitle: "달을 눌러 그달의 메인 보안 이슈와 교훈을 확인하세요. 1·2월은 사보 발간 전 주요 뉴스입니다.",
    months: [
      { label: "1월", tag: "보조배터리", color: "amber", type: "사보 발간 전",
        headline: "기내 보조배터리 충전 전면 금지",
        points: ["한진그룹 5개 항공사 1.26부터 시행(100Wh 이하·1인 5개, 단자 절연)", "제주항공·이스타·에어프레미아 동참"],
        security: "1~8월 전국 보안검색에서 **보조배터리 26만 7,983건**이 적발됐습니다(한국NGO신문 9.27).",
        lesson: "리튬배터리 같은 **위험물 안내·확인**도 카운터 업무의 일부입니다.",
        links: [
          { label: "경인방송 1.26", media: "경인방송", date: "2026.01.26", title: "2026년 1월 26일 항공리포트 (한진그룹 5개사 기내 보조배터리 충전 금지)", url: "https://news.ifm.kr/news/articleView.html?idxno=463186" },
          { label: "경인방송 1.30", media: "경인방송", date: "2026.01.30", title: "2026년 1월 30일 항공리포트 (제주항공·이스타·에어프레미아 동참)", url: "https://news.ifm.kr/news/articleView.html?idxno=463613" },
          { label: "한국NGO신문", media: "한국NGO신문", date: "2026.09.27", title: "공항서 하루 1천건 넘게 적발…보조배터리 안전관리 '비상'", url: "https://www.ngonews.kr/news/articleView.html?idxno=239285" }
        ] },
      { label: "2월", tag: "드론 공습", color: "rose", type: "사보 발간 전",
        headline: "드론이 공항을 멈추고, 직접 공격하다",
        points: ["미 FAA, 드론 이유로 엘파소 공역 폐쇄 발표 후 수시간 만에 철회(2.10~11)", "베트남 다낭공항 제한공역 드론 3대 침범, 49편 지연·회항(2.17·22)"],
        security: "이란 보복 공격으로 쿠웨이트·두바이·아부다비·바레인 **공항이 드론에 피격**됐습니다(2.28). 쿠웨이트공항 1터미널이 맞아 9명이 다쳤고, 두바이공항에서도 직원 4명이 다쳤습니다.",
        lesson: "공항 직원도 직접 피해자가 될 수 있습니다. **대피·비상연락 체계**를 평소에 익혀 둡니다.",
        links: [
          { label: "NPR 엘파소", media: "NPR (OPB 전재)", date: "2026.02.11", title: "The airspace around El Paso is open again. Why it closed is in dispute", url: "https://www.opb.org/article/2026/02/11/the-airspace-around-el-paso-is-open-again-why-did-it-close/" },
          { label: "Dan Tri 다낭", media: "Dan Tri", date: "2026.02.23", title: "Three drones breach restricted airspace in Danang, disrupting 49 flights", url: "https://dtinews.dantri.com.vn/vietnam-today/three-drones-breach-restricted-airspace-in-danang-disrupting-49-flights-20260223113814189.htm" },
          { label: "Argus 걸프", media: "Argus Media", date: "2026.03.01", title: "Airports in UAE, Kuwait, Bahrain targeted by drones", url: "https://www.argusmedia.com/en/news-and-insights/latest-market-news/2794522-airports-in-uae-kuwait-bahrain-targeted-by-drones" }
        ] },
      { label: "3월", tag: "원격 검색", color: "sky", type: "데이터 리포트",
        headline: "불확실성 속의 전략적 대응",
        points: ["인천공항, 세계 최초 미국행 환승 수하물 원격 보안검색", "JAL 개인정보 사고로 본 조업 시스템 취약점"],
        security: "검색이 **디지털로 바뀌며** 현장 단말기와 계정이 새 보안 대상이 됐습니다.",
        lesson: "수속·조업 시스템도 같습니다. **단말기 로그아웃과 계정 비공유**가 보안의 일부입니다.",
        url: "https://spk-airscope.github.io/2026_03/index.html" },
      { label: "4월", tag: "김해 실탄", color: "rose", type: "섹션형 리포트",
        headline: "안전한 보안 체계와 지속 가능한 운영의 시작",
        points: ["제3차 항공보안 기본계획: 2027년까지 보안사고 50% 감축", "GISS 마라케시 선언 'No Country Left Behind'"],
        security: "김해공항 **실탄 기내 반입**(4.22 보도)으로 보안검색 실패가 드러났습니다.",
        lesson: "보안은 한 관문에 맡기는 것이 아니라 **수속·조업까지 이어지는 사슬**입니다.",
        url: "https://spk-airscope.github.io/2026_04/index.html" },
      { label: "5월", tag: "전환기 공백", color: "amber", type: "공식 보고서",
        headline: "항공산업 불확실성 확대 속 공공-민간 협력 강화",
        points: ["스키폴 보안 아웃소싱 전환 실패(5.18)", "미국 TSA 'Gold+' 발표"],
        security: "인천공항 **9cm 과도 기내 반입**(5.17)과 스키폴 인력 마비가 겹쳤습니다.",
        lesson: "조직·인력이 바뀌는 전환기에는 **다중 확인과 사전 시범 운영**이 필수입니다.",
        url: "https://spk-airscope.github.io/2026_05/index.html" },
      { label: "6월", tag: "무단침입", color: "orange", type: "교육 교안",
        headline: "공항 보안 이슈 확산... 지상조업 현장의 생존 해법은?",
        points: ["전국 14개 공항 모자·마스크 제거 신원대조", "인천공항 스마트패스 생체 보안"],
        security: "인천 1터미널 **고장 난 도어락 틈**으로 보호구역 무단침입이 발생했습니다.",
        lesson: "사소한 설비 불량도 침입 경로입니다. **발견 즉시 보고**합니다.",
        url: "https://spk-airscope.github.io/2026_06/index.html" },
      { label: "7월", tag: "GPS 교란", color: "violet", type: "거시+안보",
        headline: "글로벌 항공 안보의 신 패러다임",
        points: ["2026 항공보안주간(7.8~10) AI X-ray·드론 탐지 레이더 실증", "미국 SAFER SKIES 법안 발효"],
        security: "**GPS 스푸핑** 등 전파 교란이 새 위협으로 떠올랐습니다.",
        lesson: "위협이 **하늘(드론·전파)**로 확장됐습니다. 장비 이상 신호도 공유합니다.",
        url: "https://spk-airscope.github.io/2026_07/index.html" },
      { label: "8월", tag: "드론 훈련", color: "teal", type: "현장 실무형",
        headline: "메가 캐리어 출범과 K-항공보안 혁신",
        points: ["대한항공·아시아나 합병 최종 가결(8.12)", "불법 드론 통제 반경: 공항 관제권 9.3km"],
        security: "인천공항 **드론 테러 합동훈련**(8.19)으로 대응 체계를 점검했습니다.",
        lesson: "드론 대응은 **탐지 → 보고 → 통제**로 이어지는 팀플레이입니다.",
        url: "https://spk-airscope.github.io/2026_08/index.html" },
      { label: "9월", tag: "9·11 25주기", color: "rose", type: "특별호",
        headline: "9·11 테러 25주기, 작은 확인이 항공보안의 시작입니다",
        points: ["4개 항공편이 남긴 보안의 과제", "작은 위해물품이 보여준 보안의 허점"],
        security: "이상징후는 있었지만 **다음 단계로 연결되지 않았습니다.**",
        lesson: "이상징후는 발견보다 **연결(보고·전달)**이 중요합니다.",
        url: "https://spk-airscope.github.io/2026_09/index.html" },
      { label: "10월", tag: "미적발 73건", color: "rose", type: "심층 경보",
        headline: "지정학적 군사 타격 현실화와 공급망 안보·제도 개혁",
        points: ["지방공항 소형 X-ray 91.6% 중국산", "국토교통부 공항안전관리단 신설"],
        security: "국정감사에서 반입금지 물품 **검색대 미적발 통과 73건**이 지적됐습니다.",
        lesson: "검색대를 통과했다고 안전한 것은 아닙니다. **수하물·화물 취급 중** 이상 물품은 즉시 보고합니다.",
        url: "https://spk-airscope.github.io/2026_10/index.html" },
      { label: "11월", tag: "시스템 마비", color: "sky", type: "인포그래픽",
        headline: "멈춘 하늘길 4시간 25분, 흔들리지 않는 현장 Manual 업무 역량",
        points: ["청주공항 3D CT X-ray 도입(11.23)", "ICAO 항공안전평가 대비 합동 수검"],
        security: "관제 통신 장애로 **미 전역 이륙이 4시간 25분** 멈췄습니다(11.13).",
        lesson: "시스템이 멈추면 **수동 절차**가 보안을 지킵니다.",
        url: "https://spk-airscope.github.io/2026_11/index.html" },
      { label: "12월", tag: "이번 호", color: "emerald", type: "연간 결산 특집",
        headline: "장비는 진화했고, 마지막 확인은 여전히 우리 손에",
        points: ["OR탐보 서류 미확인 출국 · 라르나카 드론 · 바르셀로나 보안요원 파업", "ICAO 평가 수검 완료, 통합 대한항공 출범(12.17)"],
        security: "16세가 **여러 지점의 서류 확인 없이** 해외행 항공기에 탔습니다(OR탐보 12.5).",
        lesson: "올해의 결론은 하나입니다. **확인하고, 통제하고, 보고합니다.**" }
    ]
  },

  /* 올해의 5대 항공보안 테마 + 12월 신규 이슈 */
  categories: [
    { id: "field", label: "현장 보안" },
    { id: "threat", label: "새 위협" },
    { id: "standard", label: "제도·통합" }
  ],

  cards: [
    {
      category: "field", tag: "Theme 1 · 위해물품·위험물", date: "1·4·5·10월", color: "rose",
      title: "위해물품·위험물: 검색대가 끝이 아니다",
      blocks: [
        { type: "timeline", items: [
          { date: "1월", title: "기내 보조배터리 충전 금지", desc: "한진그룹 5개사 1.26 시행", color: "amber" },
          { date: "4월", title: "김해공항 실탄 기내 반입", desc: "4.22 보도", color: "rose" },
          { date: "5월", title: "인천공항 9cm 과도 반입", desc: "5.17", color: "amber" },
          { date: "10월", title: "검색대 미적발 통과 73건", desc: "국정감사 지적", color: "orange" }
        ] }
      ],
      impact: "체크인에서 **보조배터리·위험물 안내와 위탁수하물 문진**을 빠짐없이 합니다. 적재 중 수상한 물품·손상·누액은 손대지 말고 즉시 보고합니다.",
      links: [
        { label: "4월호", media: "AirScope", date: "2026.04", title: "안전한 보안 체계와 지속 가능한 운영의 시작", url: "https://spk-airscope.github.io/2026_04/index.html" },
        { label: "5월호", media: "AirScope", date: "2026.05", title: "항공산업 불확실성 확대 속 공공-민간 협력 강화", url: "https://spk-airscope.github.io/2026_05/index.html" },
        { label: "10월호", media: "AirScope", date: "2026.10", title: "지정학적 군사 타격 현실화와 공급망 안보·제도 개혁", url: "https://spk-airscope.github.io/2026_10/index.html" }
      ]
    },
    {
      category: "field", tag: "Theme 2 · 출입·신원", date: "6월 → 12월", color: "orange",
      title: "출입통제·신원확인: 한 번 빠지면 모두 뚫린다",
      blocks: [
        { type: "list", items: [
          { label: "6월 인천 1터미널", text: "고장 도어락 틈으로 보호구역 무단침입", color: "orange" },
          { label: "6월 전국 14개 공항", text: "모자·마스크 제거 후 신원대조 시행", color: "sky" },
          { label: "12월 OR탐보(남아공)", text: "16세가 **서류 확인 없이** 홍콩행 탑승(12.5), 검색요원 직무정지", color: "rose" },
          { label: "12월 TSA 승무원 CMAP", text: "얼굴 사진 대조 출입 112개 공항 전환 완료, 2027.1.1부터 인당 연 $19", color: "indigo" }
        ] }
      ],
      impact: "체크인·탑승구에서 **여권·탑승권·얼굴 대조**를 생략하지 않습니다. 램프·화물터미널 출입문 닫힘을 확인하고 출입증 미착용자는 즉시 확인·보고합니다.",
      links: [
        { label: "IOL", media: "IOL", date: "2026.12.10", title: "OR Tambo security under investigation after 16-year-old boards Hong Kong flight without document checks", url: "https://iol.co.za/news/crime-and-courts/2026-12-10-or-tambo-security-under-investigation-after-16-year-old-boards-hong-kong-flight-without-document-checks/" },
        { label: "AFA", media: "미국 승무원노조(AFA-CWA)", date: "2026.12.11", title: "CMAP Transition Complete", url: "https://www.afacwa.org/cmap-transition-complete/" },
        { label: "TSA", media: "미 교통보안청(TSA)", date: "공식 안내", title: "TSA Crewmember Access Point™", url: "https://www.tsa.gov/for-industry/crewmember-access-point" }
      ]
    },
    {
      category: "threat", tag: "Theme 3 · 드론·전파", date: "2·7·8·12월", color: "violet",
      title: "드론·전파 위협: 하늘로 넓어진 보안",
      blocks: [
        { type: "list", items: [
          { label: "2월 걸프·다낭", text: "걸프 공항 드론 피격(2.28), 다낭 드론 침범으로 49편 차질", color: "rose" },
          { label: "7월", text: "GPS 스푸핑 등 전파 교란 위협 대두", color: "violet" },
          { label: "8월", text: "인천공항 드론테러 합동훈련(8.19), 관제권 9.3km 통제", color: "teal" },
          { label: "12월 라르나카(키프로스)", text: "의심 드론으로 이착륙 약 15분 중단, 6편 지연(12.8)", color: "amber" }
        ] }
      ],
      impact: "램프에서 드론을 보면 **위치·시각·방향**을 보고하고, 지시가 있을 때까지 항공기 주변에서 대기합니다.",
      links: [
        { label: "Cyprus Mail", media: "Cyprus Mail", date: "2026.12.08", title: "Larnaca airport flights briefly suspended over suspected drone sighting", url: "https://cyprus-mail.com/2026/12/08/larnaca-airport-flights-briefly-suspended-over-suspected-drone-sighting" }
      ]
    },
    {
      category: "threat", tag: "Theme 4 · 시스템 장애", date: "5·11·12월", color: "sky",
      title: "시스템 장애: 멈추면 수동 절차가 지킨다",
      blocks: [
        { type: "list", items: [
          { label: "5월 스키폴", text: "보안 아웃소싱 전환 실패로 운영 마비(5.18)", color: "amber" },
          { label: "11월 미국 전역", text: "관제 통신 장애로 이륙 4시간 25분 중단(11.13)", color: "sky" },
          { label: "12월 바르셀로나", text: "보안요원 약 600명 파업(12.4~), 합의 불발 시 12.21~1.7 성탄·연말 파업 예고", color: "violet" }
        ] }
      ],
      impact: "DCS 장애 때는 **수기 체크인·탑승권 대조, 수하물 태그-승객 일치(배그 매칭), 로드시트 수기 검증**으로 전환합니다. 분기마다 훈련합니다.",
      links: [
        { label: "EFE", media: "EFE (Infobae 전재)", date: "2026.12.04", title: "Los vigilantes de seguridad de El Prat inician una huelga a las puertas del puente", url: "https://www.infobae.com/espana/agencias/2026/12/04/los-vigilantes-de-seguridad-de-el-prat-inician-una-huelga-a-las-puertas-del-puente/" },
        { label: "Metrópoli", media: "Metrópoli Abierta", date: "2026.12.05", title: "Estas son las fechas clave de la huelga en el aeropuerto de Barcelona: los días en los que habrá más colas en El Prat esta Navidad", url: "https://metropoliabierta.elespanol.com/gran-barcelona/20261205/fechas-clave-huelga-aeropuerto-barcelona-dias-colas-prat-navidad-trt/1003742818219_0.html" }
      ]
    },
    {
      category: "threat", tag: "12월 · 정보 유출", date: "12.6~12.16", color: "amber",
      title: "공항 3곳 해킹 피해, 직원 사칭 주의",
      blocks: [
        { type: "timeline", items: [
          { date: "12.6", title: "싱가포르 창이공항", desc: "여객 170만 명 여권정보", color: "orange" },
          { date: "12.10", title: "인천공항보안(주)", desc: "위탁 ERP 랜섬웨어 · 임직원 정보 유출 가능성", color: "rose" },
          { date: "12.16", title: "스페인 Aena", desc: "주차예약 고객 정보", color: "amber" }
        ] }
      ],
      impact: "유출 정보는 **'보안팀' 사칭 문자**로 돌아옵니다. 개인정보 요청에는 회신하지 말고 공식 번호로 확인합니다.",
      links: [
        { label: "Reuters", media: "Reuters (Insurance Journal 전재)", date: "2026.12.10", title: "Singapore's Changi Airport Investigates Breach of 1.7 Million Passengers' Data", url: "https://www.insurancejournal.com/news/international/2026/12/10/895314.htm" },
        { label: "서울신문", media: "서울신문", date: "2026.12.15", title: "공항 보안도 뚫렸나…인천공항 보안 자회사 랜섬웨어 감염", url: "https://www.seoul.co.kr/news/society/2026/12/15/20261215500236" },
        { label: "Euro Weekly", media: "Euro Weekly News", date: "2026.12.16", title: "Cyberattack hits Spain's airport operator as personal data is stolen", url: "https://euroweeklynews.com/2026/12/16/cyberattack-hits-spains-airport-operator-as-personal-data-is-stolen" }
      ]
    },
    {
      category: "standard", tag: "Theme 5 · One Standard", date: "4·8·10·12월", color: "emerald",
      title: "One Standard: 하나의 기준으로 모인 한 해",
      blocks: [
        { type: "timeline", items: [
          { date: "4월", title: "제3차 항공보안 기본계획", desc: "2027년까지 보안사고 50% 감축", color: "emerald" },
          { date: "8월", title: "대한항공·아시아나 합병 가결", desc: "8.12", color: "sky" },
          { date: "10월", title: "공항안전관리단 신설", desc: "국토교통부", color: "teal" },
          { date: "12월", title: "ICAO 평가 · 통합 대한항공", desc: "12.2~15 수검(결과 미발표) · 12.17 출범", color: "amber" }
        ] }
      ],
      impact: "**고객 항공사별** 보안·조업 지침 변경을 숙지하고 교육·점검 기록을 항상 최신으로 유지합니다.",
      links: [
        { label: "CEO스코어데일리", media: "CEO스코어데일리", date: "2026.12.17", title: "6년 1개월 대장정 마침표…통합 대한항공, 230대로 날아오른다", url: "https://ceoscoredaily.com/page/view/2026121616542032055" },
        { label: "Herald", media: "헤럴드경제", date: "2026.11.13", title: "ICAO 항공안전평가(USOAP) 대비 범정부 대응", url: "https://mbiz.heraldcorp.com/article/10935897" },
        { label: "노컷뉴스", media: "CBS노컷뉴스", date: "2026.11.26", title: "참사 뒤, 18년 만의 국제 항공안전 평가…AI로 답할까", url: "https://www.nocutnews.co.kr/news/6612796" }
      ]
    }
  ],

  field: {
    title: "2027 현장 다짐: 직무별 체크리스트",
    checks: [
      { title: "체크인·탑승구", text: "혼잡해도 여권·탑승권·얼굴 대조 생략 금지", color: "orange", ref: "테마 2 · OR탐보(12월)" },
      { title: "체크인", text: "보조배터리·위험물 안내와 위탁수하물 문진(직접 싼 짐인지, 맡은 물건은 없는지)", color: "amber", ref: "테마 1 · 보조배터리(1월)" },
      { title: "램프·수하물", text: "탑재 전 수하물 태그-탑승객 일치 확인, 미탑승객 수하물 하기", color: "sky", ref: "테마 4 · 미 이륙 중단(11월)" },
      { title: "램프·화물", text: "수상한 물품·드론은 직접 대응하지 말고 즉시 보고", color: "indigo", ref: "테마 1·3 · 드론 훈련(8월)" },
      { title: "전 직원 · 출입", text: "출입증 대여 금지, 고장 출입문·도어락·항공기 주변 미확인 인원 즉시 신고", color: "rose", ref: "테마 2 · 무단침입(6월)" },
      { title: "전 직원 · 지침", text: "고객 항공사별 변경 지침과 교육 이수 기록 최신 유지", color: "emerald", ref: "테마 5 · 통합 대한항공(12월)" }
    ],
    discussion: {
      question: "체크인 중 승객이 \"보조배터리는 부친 가방에 넣었어요\"라고 한다면 어떻게 해야 할까요?",
      answer: "보조배터리는 위탁 금지입니다. 꺼내서 기내에 휴대하도록 안내하고, 가방이 이미 넘어갔다면 회수한 뒤 고객 항공사 절차에 따라 보고합니다.",
      principles: [
        { title: "안내", text: "비대면 수속이 늘수록 카운터의 보조배터리·위험물 안내가 중요", color: "orange" },
        { title: "회수", text: "이미 위탁됐다면 수하물을 회수해 승객이 직접 꺼내도록 조치", color: "sky" },
        { title: "보고", text: "고객 항공사 절차에 따라 보고하고 기록 (1~8월 적발 26만 건+)", color: "emerald" }
      ]
    }
  },

  explore: [
    { q: "내 담당이 아닌 보호구역 출입문이 제대로 닫히지 않는다면?",
      a: "**담당과 상관없이 즉시** 보안팀·시설 부서에 신고합니다. 6월 인천 1터미널 무단침입도 고장 난 도어락 하나에서 시작됐습니다." },
    { q: "9·11 당시 카운터 직원이 수상한 승객을 알아챘는데도 왜 막지 못했을까요?",
      a: "이상징후가 **다음 단계로 전달되지 않았기** 때문입니다. 혼자 판단하지 말고 반드시 보고해야 다음 사람이 막을 수 있습니다." }
  ]
};
