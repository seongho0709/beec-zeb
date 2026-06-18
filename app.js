/* ===========================
   app.js — 업무 매뉴얼 뷰어
   fetch() 없이 데이터 내장 버전
   file:/// 환경에서 바로 실행 가능
   =========================== */

/* ===========================
   내장 데이터 (data.json 대체)
   =========================== */
const DATA = [
  {
    "id": 1,
    "category": "건축물에너지효율등급",
    "title": "예비인증",
    "content": "<h2>건축물에너지 효율등급 예비인증</h2><p>테스트용 작성중</p><h3>1. 기본 원칙</h3><ul><li>문서는 한글(HWP) 또는 MS Word 형식을 사용한다.</li><li>글꼴은 본문 기준 맑은고딕 10pt를 원칙으로 한다.</li><li>여백은 상하 25mm, 좌우 30mm를 기본으로 한다.</li></ul><h3>2. 제목 형식</h3><p>제목은 문서의 목적이 명확히 드러나도록 작성하며, 부제가 필요한 경우 콜론(:)으로 구분한다.</p><h3>3. 본문 구성</h3><p>본문은 목적, 배경, 내용, 조치사항 순서로 구성한다. 각 항목은 번호와 함께 작성하며, 하위 항목은 가나다 또는 영문자를 사용한다.</p><h3>4. 날짜 표기</h3><p>날짜는 YYYY.MM.DD 형식을 사용한다. 예: 2024.01.15</p>",
    "attachments": [
      {
        "name": "문서작성_양식.docx",
        "path": "files/doc_template.docx"
      },
      {
        "name": "작성규칙_안내.pdf",
        "path": "files/doc_rules.pdf"
      }
    ],
    "tags": []
  },
  {
    "id": 2,
    "category": "업무기준",
    "title": "결재 작성 방법",
    "content": "<h2>결재 작성 방법</h2><p>결재 문서는 전자결재 시스템을 통해 처리하며, 아래 절차를 따른다.</p><h3>1. 결재 흐름</h3><p>기안자 → 팀장 → 부서장 → 최종 결재권자 순으로 진행한다.</p><h3>2. 전자결재 작성 시 유의사항</h3><ul><li>문서 분류를 정확히 선택한다.</li><li>수신자와 참조자를 구분하여 입력한다.</li><li>긴급 문서의 경우 긴급 표시를 반드시 체크한다.</li></ul><h3>3. 결재 기간 기준</h3><p>일반 문서는 3영업일 이내, 긴급 문서는 당일 처리를 원칙으로 한다.</p><h3>4. 반려 시 처리</h3><p>결재가 반려된 경우, 반려 사유를 확인하고 해당 사항을 수정한 후 재기안한다. 재기안 시 수정 내역을 본문에 명시한다.</p>",
    "attachments": [
      {
        "name": "전자결재_매뉴얼.pdf",
        "path": "files/approval_manual.pdf"
      },
      {
        "name": "결재양식_서식.xlsx",
        "path": "files/approval_form.xlsx"
      }
    ]
  },
  {
    "id": 3,
    "category": "업무기준",
    "title": "이메일 사용 지침",
    "content": "<h2>이메일 사용 지침</h2><p>업무용 이메일은 회사 도메인 계정만 사용하며, 아래 규정을 준수한다.</p><h3>1. 제목 작성</h3><p>제목에는 업무 구분 태그를 포함한다. 예: [보고] 1분기 실적 현황, [요청] 자료 제출 협조</p><h3>2. 수신자 구분</h3><ul><li><strong>받는사람(To):</strong> 직접 조치가 필요한 담당자</li><li><strong>참조(CC):</strong> 내용을 공유할 관련자</li><li><strong>숨은참조(BCC):</strong> 필요 시 상위 관리자</li></ul><h3>3. 첨부파일</h3><p>첨부파일이 10MB를 초과하는 경우 사내 파일 서버 링크를 본문에 포함한다.</p><h3>4. 외부 발송 주의사항</h3><p>회사 기밀 정보는 외부 메일로 발송 금지. 불가피한 경우 보안 메일 시스템을 사용하고 팀장 승인을 받는다.</p>",
    "attachments": []
  },
  {
    "id": 4,
    "category": "인사규정",
    "title": "연차 신청 절차",
    "content": "<h2>연차 신청 절차</h2><p>연차는 사전 신청을 원칙으로 하며, 전자결재 시스템을 통해 처리한다.</p><h3>1. 신청 기한</h3><ul><li>1일 이상: 최소 3일 전 신청</li><li>5일 이상 연속 사용: 최소 2주 전 신청</li><li>긴급 사유 시: 당일 신청 가능 (팀장 유선 보고 필수)</li></ul><h3>2. 신청 방법</h3><p>HR 시스템 접속 → 근태관리 → 연차신청 메뉴에서 작성 후 팀장 결재 요청.</p><h3>3. 잔여 연차 확인</h3><p>HR 시스템 메인 화면 또는 마이페이지에서 실시간 확인 가능하다.</p><h3>4. 연차 이월 및 소멸</h3><p>당해 연도 미사용 연차는 익년 1월 31일 자로 소멸한다. 단, 회사 사정으로 사용하지 못한 경우 팀장과 협의 후 이월 신청이 가능하다.</p>",
    "attachments": [
      {
        "name": "연차신청서_양식.xlsx",
        "path": "files/leave_form.xlsx"
      }
    ]
  },
  {
    "id": 5,
    "category": "인사규정",
    "title": "재택근무 운영 기준",
    "content": "<h2>재택근무 운영 기준</h2><p>재택근무는 업무 효율성과 직원 복지를 균형 있게 고려하여 운영한다.</p><h3>1. 대상 및 기준</h3><p>정규직 직원 중 수습 기간(3개월)이 완료된 자에 한해 주 최대 2일 재택근무가 가능하다.</p><h3>2. 신청 절차</h3><ul><li>전주 금요일 오후 6시까지 다음 주 재택 일정을 신청한다.</li><li>팀장 승인 후 확정된다.</li><li>팀 내 재택 인원은 동시에 50% 미만이어야 한다.</li></ul><h3>3. 재택근무 중 준수사항</h3><p>코어타임(10:00~16:00) 내 메신저 및 화상회의 즉시 응대 필수. 오전 9시 30분까지 팀 채널에 업무 시작 보고를 한다.</p><h3>4. 재택 취소 사유</h3><p>팀 긴급 회의, 외부 방문객 응대, 특정 장비 필요 업무 발생 시 팀장이 재택을 취소할 수 있다.</p>",
    "attachments": [
      {
        "name": "재택근무_신청서.docx",
        "path": "files/remote_apply.docx"
      },
      {
        "name": "재택근무_운영지침.pdf",
        "path": "files/remote_guide.pdf"
      }
    ]
  },
  {
    "id": 6,
    "category": "인사규정",
    "title": "출퇴근 및 근태 관리",
    "content": "<h2>출퇴근 및 근태 관리</h2><p>근태는 HR 시스템과 출입 카드 기록을 기준으로 관리한다.</p><h3>1. 근무 시간</h3><p>기본 근무 시간은 09:00~18:00 (점심 1시간 포함)이며, 유연근무제 선택 시 팀장과 협의하여 설정한다.</p><h3>3. 지각·조퇴 처리</h3><ul><li>지각: 정시 출근 시각 이후 도착. 연 3회 초과 시 인사 기록 반영.</li><li>조퇴: 팀장 승인 후 가능. 반일 연차 처리가 원칙.</li></ul><h3>4. 초과 근무</h3><p>야간(18:00 이후) 또는 주말 근무 시 사전에 팀장 승인을 받고 HR 시스템에 초과 근무를 신청한다. 승인 없는 초과 근무는 수당 지급 대상에서 제외될 수 있다.</p>",
    "attachments": []
  },
  {
    "id": 7,
    "category": "IT·보안",
    "title": "사내 시스템 계정 관리",
    "content": "<h2>사내 시스템 계정 관리</h2><p>사내 시스템 계정은 개인 단위로 발급되며, 공유는 엄격히 금지한다.</p><h3>1. 계정 발급</h3><p>신규 입사자는 IT팀에 계정 발급 신청서를 제출한다. 발급 소요 기간은 영업일 기준 1~2일이다.</p><h3>2. 비밀번호 정책</h3><ul><li>최소 8자 이상, 영문·숫자·특수문자 조합 필수</li><li>90일마다 의무 변경</li><li>이전 5개 비밀번호 재사용 금지</li></ul><h3>3. 퇴직 시 처리</h3><p>퇴직 당일 모든 계정이 자동 비활성화된다. 필요한 인수인계 자료는 퇴직 3일 전까지 완료한다.</p><h3>4. 이상 접근 신고</h3><p>계정 탈취 또는 비정상 접근이 의심될 경우 즉시 IT팀(내선 1234)에 신고하고 비밀번호를 변경한다.</p>",
    "attachments": [
      {
        "name": "계정신청서.xlsx",
        "path": "files/account_request.xlsx"
      },
      {
        "name": "IT보안_정책서.pdf",
        "path": "files/it_security.pdf"
      },
      {
        "name": "시스템별_권한표.xlsx",
        "path": "files/permission_table.xlsx"
      }
    ]
  },
  {
    "id": 8,
    "category": "IT·보안",
    "title": "개인정보 보호 지침",
    "content": "<h2>개인정보 보호 지침</h2><p>개인정보보호법에 따라 고객 및 임직원 개인정보를 안전하게 관리한다.</p><h3>1. 수집·처리 원칙</h3><p>업무 목적에 필요한 최소한의 정보만 수집한다. 수집 시 반드시 동의를 받아야 한다.</p><h3>2. 보관 기한</h3><ul><li>고객 정보: 계약 종료 후 5년</li><li>임직원 정보: 퇴직 후 3년</li><li>로그 데이터: 1년</li></ul><h3>3. 처리 제한</h3><p>개인정보는 수집 목적 이외의 용도로 활용할 수 없다. 외부 제공 시 개인정보보호 담당자 승인 필수.</p><h3>4. 위반 시 조치</h3><p>개인정보 유출 또는 오남용 발생 시 즉시 개인정보보호 담당자에게 보고하고, 피해 최소화 조치를 취한다. 위반 사항은 사안에 따라 징계 및 법적 처리 대상이 된다.</p>",
    "attachments": [
      {
        "name": "개인정보처리방침.pdf",
        "path": "files/privacy_policy.pdf"
      },
      {
        "name": "동의서_양식.docx",
        "path": "files/consent_form.docx"
      }
    ]
  },
  {
    "id": 9,
    "category": "고객 응대",
    "title": "전화 응대 매뉴얼",
    "content": "<h2>전화 응대 매뉴얼</h2><p>전화 응대는 회사의 첫인상을 결정하는 중요한 업무다. 아래 기준을 숙지하고 실천한다.</p><h3>1. 수신 응대</h3><p>전화는 3회 이내에 받는 것을 원칙으로 한다. 인사말: <em>\"안녕하세요, [부서명] [이름]입니다.\"</em></p><h3>2. 통화 중 유의사항</h3><ul><li>고객 이름은 통화 중 2~3회 호칭한다.</li><li>보류 시 반드시 양해를 구한다. (\"잠시만 기다려 주시겠습니까?\")</li><li>3분 이상 대기 시 중간에 진행 상황을 안내한다.</li></ul><h3>3. 불만 고객 응대</h3><p>고객의 불만을 먼저 경청하고, 공감을 표현한다. 해결 방안을 제시하기 전에 충분히 이야기를 들은 후 대응 방안을 안내한다. 해결이 어려운 경우 팀장에게 인계한다.</p><h3>4. 부재 시 처리</h3><p>담당자 부재 시 메모를 남기고 30분 이내 회신이 이루어질 수 있도록 담당자에게 전달한다.</p>",
    "attachments": [
      {
        "name": "전화응대_스크립트.pdf",
        "path": "files/call_script.pdf"
      }
    ]
  },
  {
    "id": 10,
    "category": "고객 응대",
    "title": "민원 처리 절차",
    "content": "<h2>민원 처리 절차</h2><p>고객 민원은 신속하고 공정하게 처리하여 신뢰를 유지한다.</p><h3>1. 민원 접수</h3><p>전화·이메일·방문·온라인 채널로 접수된 민원은 당일 CRM 시스템에 등록한다.</p><h3>2. 처리 기한</h3><ul><li>일반 민원: 접수 후 3영업일 이내 회신</li><li>복잡 민원 (조사 필요): 최대 10영업일, 중간 안내 필수</li><li>법적 민원: 법무팀과 즉시 협의</li></ul><h3>3. 처리 과정</h3><p>민원 내용 확인 → 관련 부서 협의 → 처리 방안 결정 → 고객 회신 → 결과 기록 순으로 진행한다.</p><h3>4. 재발 방지</h3><p>동일 유형의 민원이 월 3건 이상 발생한 경우, 원인 분석 보고서를 작성하고 팀장에게 보고한다. 개선 방안은 1개월 이내 시행한다.</p>",
    "attachments": [
      {
        "name": "민원처리_흐름도.pdf",
        "path": "files/complaint_flow.pdf"
      },
      {
        "name": "CRM_입력가이드.pptx",
        "path": "files/crm_guide.pptx"
      },
      {
        "name": "민원통계_양식.xlsx",
        "path": "files/complaint_stats.xlsx"
      }
    ]
  }
];

/* ===========================
   앱 본체
   =========================== */
const App = (() => {

  /* ── 상태 ── */
  let state = {
    data:           [],
    categories:     [],
    activeCategory: null,
    activeDocId:    null,
    searchQuery:    '',
  };

  /* ── 검색 디바운스 타이머 ── */
  let searchTimer = null;

  /* ── DOM 참조 ── */
  const $ = id => document.getElementById(id);

  const els = {
    categoryNav:       $('category-nav'),
    docListSection:    $('doc-list-section'),
    docListLabel:      $('doc-list-label'),
    docList:           $('doc-list'),
    welcomeView:       $('welcome-view'),
    welcomeStats:      $('welcome-stats'),
    categoryView:      $('category-view'),
    categoryViewTitle: $('category-view-title'),
    categoryViewCount: $('category-view-count'),
    categoryDocGrid:   $('category-doc-grid'),
    docView:           $('doc-view'),
    docCategoryTag:    $('doc-category-tag'),
    docTitle:          $('doc-title'),
    docIdLabel:        $('doc-id-label'),
    docContent:        $('doc-content'),
    breadcrumb:        $('breadcrumb'),
    breadcrumbCat:     $('breadcrumb-category'),
    breadcrumbSep2:    $('breadcrumb-sep2'),
    breadcrumbTitle:   $('breadcrumb-title'),
    docCountBadge:     $('doc-count-badge'),
    mobileMenuBtn:     $('mobile-menu-btn'),
    sidebar:           $('sidebar'),
    sidebarOverlay:    $('sidebar-overlay'),
    mainContent:       $('main-content'),
    // 검색
    searchInput:       $('search-input'),
    searchClearBtn:    $('search-clear-btn'),
    searchView:        $('search-view'),
    searchViewQuery:   $('search-view-query'),
    searchViewCount:   $('search-view-count'),
    searchResultList:  $('search-result-list'),
    searchEmpty:       $('search-empty'),
    searchEmptyTitle:  $('search-empty-title'),
    // 첨부파일
    docAttachments:      $('doc-attachments'),
    docAttachmentsCount: $('doc-attachments-count'),
    docAttachmentsList:  $('doc-attachments-list'),
    // 최근 본 문서
    recentBtn:      $('recent-btn'),
    recentBtnBadge: $('recent-btn-badge'),
    recentPanel:    $('recent-panel'),
    recentList:     $('recent-list'),
    recentEmpty:    $('recent-empty'),
    recentClearBtn: $('recent-clear-btn'),
    // 즐겨찾기
    favSection: $('fav-section'),
    favList:    $('fav-list'),
    favStarBtn: $('fav-star-btn'),
    // 공유 링크
    shareBtn:   $('share-btn'),
    shareToast: $('share-toast'),
    // 다크모드 토글
    themeToggleBtn: $('theme-toggle-btn'),
  };

  /* ===========================
     초기화 — fetch 완전 제거
     =========================== */
  function init() {
    /* data.json 대신 내장 상수로 즉시 초기화 */
    state.data       = DATA.slice();   // 항상 최신 DATA 배열 복사
    state.categories = [...new Set(state.data.map(d => d.category))];

    renderCategoryNav();
    renderFavSidebar();

    /* 최초 1회만 이벤트 바인딩 */
    if (!App._bound) {
      bindMobileMenu();
      bindSearch();
      bindRecent();
      bindFav();
      bindShare();
      bindTheme();
      App._bound = true;
    }

    els.docCountBadge.textContent = `문서 ${state.data.length}건`;

    /* 재렌더 모드에서는 URL 파라미터 재처리 없이 현재 뷰만 갱신 */
    if (App._isRerender) {
      /* 현재 열린 문서가 있으면 재렌더, 없으면 카테고리 또는 환영 화면 */
      if (state.activeDocId) {
        const doc = state.data.find(d => d.id === state.activeDocId);
        if (doc) { renderDocView(doc); return; }
      }
      if (state.activeCategory) {
        const stillExists = state.data.some(d => d.category === state.activeCategory);
        if (stillExists) { renderCategoryView(state.activeCategory); return; }
      }
      renderWelcome();
      return;
    }

    /* URL 파라미터로 문서 직접 열기 */
    const docId = getUrlDocId();
    if (docId) {
      const doc = state.data.find(d => d.id === docId);
      if (doc) {
        selectCategory(doc.category);
        selectDoc(docId);
        return;
      }
    }
    renderWelcome();
  }

  /* ===========================
     카테고리
     =========================== */
  function renderCategoryNav() {
    els.categoryNav.innerHTML = '';
    state.categories.forEach(cat => {
      const count = state.data.filter(d => d.category === cat).length;
      const btn   = document.createElement('button');
      btn.className = 'category-btn';
      btn.setAttribute('aria-label', `${cat} (${count}건)`);
      btn.innerHTML = `
        <span class="category-btn-name">${escHtml(cat)}</span>
        <span class="category-btn-count">${count}</span>
      `;
      btn.addEventListener('click', () => selectCategory(cat));
      els.categoryNav.appendChild(btn);
    });
  }

  function selectCategory(cat) {
    state.activeCategory = cat;
    state.activeDocId    = null;

    clearUrlDocId();

    els.categoryNav.querySelectorAll('.category-btn').forEach(btn => {
      btn.classList.toggle('active',
        btn.querySelector('.category-btn-name').textContent === cat);
    });

    renderSidebarDocList(cat);
    renderCategoryView(cat);
    updateBreadcrumb(cat, null);
    closeMobileSidebar();
  }

  /* ===========================
     사이드바 문서 목록
     =========================== */
  function renderSidebarDocList(cat) {
    const docs = state.data.filter(d => d.category === cat);
    els.docListLabel.textContent = cat;
    els.docList.innerHTML = '';

    docs.forEach(doc => {
      const li  = document.createElement('li');
      const btn = document.createElement('button');
      btn.className       = 'doc-list-item';
      btn.textContent     = doc.title;
      btn.dataset.docId   = doc.id;
      btn.addEventListener('click', () => selectDoc(doc.id));
      li.appendChild(btn);
      els.docList.appendChild(li);
    });

    els.docListSection.style.display = 'block';
  }

  /* ===========================
     중앙 카테고리 카드 그리드
     =========================== */
  function renderCategoryView(cat) {
    const docs = state.data.filter(d => d.category === cat);
    els.categoryViewTitle.textContent = cat;
    els.categoryViewCount.textContent = `총 ${docs.length}개의 문서`;
    els.categoryDocGrid.innerHTML = '';

    docs.forEach(doc => {
      const li = document.createElement('li');
      li.innerHTML = `
        <div class="category-doc-card" tabindex="0" role="button"
             aria-label="${escHtml(doc.title)} 문서 열기">
          <div class="category-doc-card-icon">📄</div>
          <div class="category-doc-card-body">
            <div class="category-doc-card-title">${escHtml(doc.title)}</div>
            <div class="category-doc-card-id">문서 #${doc.id}</div>
          </div>
        </div>
      `;
      const card = li.querySelector('.category-doc-card');
      card.addEventListener('click',   ()  => selectDoc(doc.id));
      card.addEventListener('keydown', e   => {
        if (e.key === 'Enter' || e.key === ' ') selectDoc(doc.id);
      });
      els.categoryDocGrid.appendChild(li);
    });

    showView('category');
  }

  /* ===========================
     문서 선택 / 렌더링
     =========================== */
  function selectDoc(docId) {
    const doc = state.data.find(d => d.id === docId);
    if (!doc) return;

    state.activeDocId = docId;

    els.docList.querySelectorAll('.doc-list-item').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.docId) === docId);
    });

    syncFavActiveState();
    renderDocView(doc);
    recentPush(doc);
    updateBreadcrumb(doc.category, doc.title);
    closeMobileSidebar();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderDocView(doc) {
    els.docCategoryTag.textContent = doc.category;
    els.docTitle.textContent       = doc.title;
    els.docIdLabel.textContent     = `# DOC-${String(doc.id).padStart(3, '0')}`;
    els.docContent.innerHTML       = doc.content;

    renderAttachments(doc.attachments);
    syncStarBtn(doc.id);
    setUrlDocId(doc.id);
    showView('doc');
  }

  /* ===========================
     첨부파일
     =========================== */
  function renderAttachments(attachments) {
    const list = attachments && attachments.length > 0 ? attachments : [];

    if (list.length === 0) {
      els.docAttachments.style.display = 'none';
      return;
    }

    els.docAttachments.style.display = '';
    els.docAttachmentsCount.textContent = list.length;
    els.docAttachmentsList.innerHTML = '';

    list.forEach(file => {
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      const li  = document.createElement('li');
      li.innerHTML = `
        <a class="doc-attachment-item"
           href="${escHtml(file.path)}"
           download="${escHtml(file.name)}"
           title="${escHtml(file.name)} 다운로드">
          <span class="doc-attachment-filetype doc-attachment-filetype--${getExtClass(ext)}"
                aria-hidden="true">${ext.toUpperCase()}</span>
          <span class="doc-attachment-name">${escHtml(file.name)}</span>
          <span class="doc-attachment-dl" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v8M4 6l3 3 3-3M2 11h10"
                    stroke="currentColor" stroke-width="1.4"
                    stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
        </a>
      `;
      els.docAttachmentsList.appendChild(li);
    });
  }

  function getExtClass(ext) {
    const map = {
      pdf: 'pdf', xlsx: 'xlsx', xls: 'xls',
      pptx: 'pptx', ppt: 'ppt', zip: 'zip',
      docx: 'docx', doc: 'doc',
    };
    return map[ext] || 'etc';
  }

  /* ===========================
     환영 화면
     =========================== */
  function renderWelcome() {
    els.welcomeStats.innerHTML = `
      <div class="welcome-stat-item">
        <span class="welcome-stat-num">${state.categories.length}</span>
        <span class="welcome-stat-label">카테고리</span>
      </div>
      <div class="welcome-stat-item">
        <span class="welcome-stat-num">${state.data.length}</span>
        <span class="welcome-stat-label">전체 문서</span>
      </div>
    `;
    showView('welcome');
  }

  /* ===========================
     뷰 전환
     =========================== */
  function showView(viewName) {
    els.welcomeView.style.display  = 'none';
    els.categoryView.style.display = 'none';
    els.docView.style.display      = 'none';
    els.searchView.style.display   = 'none';

    const targetMap = {
      welcome:  els.welcomeView,
      category: els.categoryView,
      doc:      els.docView,
      search:   els.searchView,
    };

    const target = targetMap[viewName];
    if (!target) return;

    target.style.display = '';
    target.classList.remove('fade-in');
    void target.offsetWidth;
    target.classList.add('fade-in');
  }

  /* ===========================
     빵 부스러기
     =========================== */
  function updateBreadcrumb(cat, title) {
    if (!cat) {
      els.breadcrumb.style.display = 'none';
      return;
    }
    els.breadcrumb.style.display  = 'flex';
    els.breadcrumbCat.textContent = cat;

    if (title) {
      els.breadcrumbSep2.style.display  = '';
      els.breadcrumbTitle.style.display = '';
      els.breadcrumbTitle.textContent   = title;
    } else {
      els.breadcrumbSep2.style.display  = 'none';
      els.breadcrumbTitle.style.display = 'none';
    }
  }

  /* ===========================
     XSS 방지
     =========================== */
  function escHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /* ===========================
     모바일 사이드바
     =========================== */
  function bindMobileMenu() {
    els.mobileMenuBtn.addEventListener('click', toggleMobileSidebar);
    els.sidebarOverlay.addEventListener('click', closeMobileSidebar);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeMobileSidebar();
    });
  }

  function toggleMobileSidebar() {
    els.sidebar.classList.contains('is-open')
      ? closeMobileSidebar()
      : openMobileSidebar();
  }

  function openMobileSidebar() {
    els.sidebar.classList.add('is-open');
    els.sidebarOverlay.classList.add('is-visible');
    els.mobileMenuBtn.setAttribute('aria-label', '메뉴 닫기');
    document.body.style.overflow = 'hidden';
  }

  function closeMobileSidebar() {
    els.sidebar.classList.remove('is-open');
    els.sidebarOverlay.classList.remove('is-visible');
    els.mobileMenuBtn.setAttribute('aria-label', '메뉴 열기');
    document.body.style.overflow = '';
  }

  /* ===========================
     검색
     =========================== */
  function bindSearch() {
    els.searchInput.addEventListener('input', () => {
      const q = els.searchInput.value;
      els.searchClearBtn.style.display = q.length > 0 ? 'flex' : 'none';
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => handleSearch(q), 80);
    });

    els.searchClearBtn.addEventListener('click', () => {
      els.searchInput.value = '';
      els.searchClearBtn.style.display = 'none';
      els.searchInput.focus();
      clearSearch();
    });

    els.searchInput.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        els.searchInput.value = '';
        els.searchClearBtn.style.display = 'none';
        clearSearch();
        els.searchInput.blur();
      }
    });
  }

  function handleSearch(raw) {
    const q = raw.trim();
    state.searchQuery = q;
    if (q === '') { clearSearch(); return; }

    const tmpDiv = document.createElement('div');

    const results = state.data.map(doc => {
      tmpDiv.innerHTML = doc.content;
      const plainContent  = tmpDiv.textContent || '';
      const lq            = q.toLowerCase();
      const matchTitle    = doc.title.toLowerCase().includes(lq);
      const matchContent  = plainContent.toLowerCase().includes(lq);
      const matchCategory = doc.category.toLowerCase().includes(lq);

      if (!matchTitle && !matchContent && !matchCategory) return null;

      let snippet = '';
      if (matchContent) {
        const idx   = plainContent.toLowerCase().indexOf(lq);
        const start = Math.max(0, idx - 40);
        const end   = Math.min(plainContent.length, idx + q.length + 60);
        snippet = (start > 0 ? '…' : '') +
                  plainContent.slice(start, end) +
                  (end < plainContent.length ? '…' : '');
      } else {
        snippet = plainContent.slice(0, 100) + (plainContent.length > 100 ? '…' : '');
      }

      return { doc, matchTitle, matchContent, matchCategory, snippet };
    }).filter(Boolean);

    renderSearchResults(q, results);
  }

  function renderSearchResults(q, results) {
    els.categoryNav.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));

    els.searchViewQuery.textContent = `"${q}"`;
    els.searchViewCount.textContent = results.length > 0
      ? `총 ${results.length}건의 문서를 찾았습니다.` : '';

    els.searchResultList.innerHTML = '';

    if (results.length === 0) {
      els.searchEmpty.style.display    = '';
      els.searchEmptyTitle.textContent = `"${q}"에 해당하는 문서가 없습니다.`;
    } else {
      els.searchEmpty.style.display = 'none';

      results.forEach(({ doc, matchTitle, matchContent, matchCategory, snippet }) => {
        const li     = document.createElement('li');
        const badges = [
          matchTitle    ? '<span class="search-match-badge search-match-badge--title">제목</span>'        : '',
          matchContent  ? '<span class="search-match-badge search-match-badge--content">내용</span>'      : '',
          matchCategory ? '<span class="search-match-badge search-match-badge--category">카테고리</span>' : '',
        ].join('');

        li.innerHTML = `
          <div class="search-result-item" tabindex="0" role="button"
               aria-label="${escHtml(doc.title)} 문서 열기">
            <div class="search-result-meta">
              <span class="search-result-category">${highlight(doc.category, q)}</span>
              <span class="search-result-doc-id"># DOC-${String(doc.id).padStart(3,'0')}</span>
            </div>
            <div class="search-result-title">${highlight(doc.title, q)}</div>
            <div class="search-result-snippet">${highlight(escHtml(snippet), q)}</div>
            <div class="search-match-badges">${badges}</div>
          </div>
        `;

        const card = li.querySelector('.search-result-item');
        card.addEventListener('click',   ()  => openDocFromSearch(doc.id));
        card.addEventListener('keydown', e   => {
          if (e.key === 'Enter' || e.key === ' ') openDocFromSearch(doc.id);
        });
        els.searchResultList.appendChild(li);
      });
    }

    updateBreadcrumb(null, null);
    showView('search');
  }

  function openDocFromSearch(docId) {
    const doc = state.data.find(d => d.id === docId);
    if (!doc) return;
    selectCategory(doc.category);
    selectDoc(docId);
  }

  function clearSearch() {
    state.searchQuery = '';
    if (state.activeDocId) {
      const doc = state.data.find(d => d.id === state.activeDocId);
      if (doc) { renderDocView(doc); updateBreadcrumb(doc.category, doc.title); return; }
    }
    if (state.activeCategory) {
      renderCategoryView(state.activeCategory);
      updateBreadcrumb(state.activeCategory, null);
      return;
    }
    renderWelcome();
    updateBreadcrumb(null, null);
  }

  function highlight(text, q) {
    if (!q) return text;
    const safeQ = escHtml(q).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return text.replace(new RegExp(`(${safeQ})`, 'gi'), '<mark>$1</mark>');
  }

  /* ===========================
     공유 링크
     =========================== */
  function getUrlDocId() {
    try {
      const params = new URLSearchParams(window.location.search);
      const id     = parseInt(params.get('doc'), 10);
      return isNaN(id) ? null : id;
    } catch { return null; }
  }

  function setUrlDocId(docId) {
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('doc', docId);
      window.history.replaceState(null, '', url.toString());
    } catch {}
  }

  function clearUrlDocId() {
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('doc');
      window.history.replaceState(null, '', url.toString());
    } catch {}
  }

  let shareTimer = null;

  function bindShare() {
    els.shareBtn.addEventListener('click', async () => {
      const url = window.location.href;
      try {
        await navigator.clipboard.writeText(url);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = url;
        ta.style.cssText = 'position:fixed;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      els.shareBtn.classList.add('copied');
      clearTimeout(shareTimer);
      shareTimer = setTimeout(() => els.shareBtn.classList.remove('copied'), 1800);
    });
  }

  /* ===========================
     즐겨찾기
     =========================== */
  const FAV_KEY = 'manual_favorites';
  const FAV_MAX = 20;

  function favLoad() {
    try { return JSON.parse(localStorage.getItem(FAV_KEY) || '[]'); }
    catch { return []; }
  }

  function favSave(list) {
    try { localStorage.setItem(FAV_KEY, JSON.stringify(list)); } catch {}
  }

  function favHas(docId) {
    return favLoad().some(f => f.id === docId);
  }

  function favAdd(doc) {
    let list = favLoad();
    if (list.some(f => f.id === doc.id)) return;
    if (list.length >= FAV_MAX) {
      alert(`즐겨찾기는 최대 ${FAV_MAX}개까지 저장할 수 있습니다.`);
      return;
    }
    list.push({ id: doc.id, title: doc.title, category: doc.category, addedAt: Date.now() });
    favSave(list);
    renderFavSidebar();
  }

  function favRemove(docId) {
    favSave(favLoad().filter(f => f.id !== docId));
    renderFavSidebar();
    if (state.activeDocId === docId) syncStarBtn(docId);
  }

  function favToggle(doc) {
    favHas(doc.id) ? favRemove(doc.id) : favAdd(doc);
    syncStarBtn(doc.id);
    els.favStarBtn.classList.remove('pop');
    void els.favStarBtn.offsetWidth;
    els.favStarBtn.classList.add('pop');
  }

  function syncStarBtn(docId) {
    const isFav = favHas(docId);
    els.favStarBtn.classList.toggle('is-fav', isFav);
    els.favStarBtn.setAttribute('aria-label', isFav ? '즐겨찾기 해제' : '즐겨찾기에 추가');
    els.favStarBtn.title = isFav ? '즐겨찾기 해제' : '즐겨찾기';
  }

  function renderFavSidebar() {
    const list = favLoad();
    els.favList.innerHTML = '';

    if (list.length === 0) {
      els.favSection.style.display = 'none';
      return;
    }

    els.favSection.style.display = '';

    list.forEach(item => {
      const li = document.createElement('li');
      li.className = 'fav-item';

      const docBtn = document.createElement('button');
      docBtn.className      = 'fav-item-btn';
      docBtn.dataset.docId  = item.id;
      if (state.activeDocId === item.id) docBtn.classList.add('active');
      docBtn.innerHTML = `<span class="fav-item-title">${escHtml(item.title)}</span>`;
      docBtn.addEventListener('click', () => {
        selectCategory(item.category);
        selectDoc(item.id);
      });

      const removeBtn = document.createElement('button');
      removeBtn.className = 'fav-item-remove';
      removeBtn.setAttribute('aria-label', `${escHtml(item.title)} 즐겨찾기 해제`);
      removeBtn.title       = '즐겨찾기 해제';
      removeBtn.textContent = '✕';
      removeBtn.addEventListener('click', e => {
        e.stopPropagation();
        favRemove(item.id);
      });

      li.appendChild(docBtn);
      li.appendChild(removeBtn);
      els.favList.appendChild(li);
    });

    syncFavActiveState();
  }

  function syncFavActiveState() {
    els.favList.querySelectorAll('.fav-item-btn').forEach(btn => {
      btn.classList.toggle('active', Number(btn.dataset.docId) === state.activeDocId);
    });
  }

  function bindFav() {
    els.favStarBtn.addEventListener('click', () => {
      const doc = state.data.find(d => d.id === state.activeDocId);
      if (doc) favToggle(doc);
    });
  }

  /* ===========================
     최근 본 문서
     =========================== */
  const RECENT_KEY = 'manual_recent_docs';
  const RECENT_MAX = 10;

  function recentLoad() {
    try { return JSON.parse(localStorage.getItem(RECENT_KEY) || '[]'); }
    catch { return []; }
  }

  function recentSave(list) {
    try { localStorage.setItem(RECENT_KEY, JSON.stringify(list)); } catch {}
  }

  function recentPush(doc) {
    let list = recentLoad().filter(r => r.id !== doc.id);
    list.unshift({ id: doc.id, title: doc.title, category: doc.category, viewedAt: Date.now() });
    if (list.length > RECENT_MAX) list = list.slice(0, RECENT_MAX);
    recentSave(list);
    syncRecentBadge(list);
  }

  function recentRemove(docId) {
    const list = recentLoad().filter(r => r.id !== docId);
    recentSave(list);
    renderRecentList(list);
    syncRecentBadge(list);
  }

  function recentClearAll() {
    recentSave([]);
    renderRecentList([]);
    syncRecentBadge([]);
  }

  function syncRecentBadge(list) {
    if (list.length > 0) {
      els.recentBtnBadge.textContent     = list.length;
      els.recentBtnBadge.style.display   = 'inline-flex';
    } else {
      els.recentBtnBadge.style.display   = 'none';
    }
  }

  function timeAgo(ts) {
    const diff = Math.floor((Date.now() - ts) / 1000);
    if (diff < 60)        return '방금 전';
    if (diff < 3600)      return `${Math.floor(diff / 60)}분 전`;
    if (diff < 86400)     return `${Math.floor(diff / 3600)}시간 전`;
    if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}일 전`;
    const d = new Date(ts);
    return `${d.getMonth() + 1}/${d.getDate()}`;
  }

  function renderRecentList(list) {
    els.recentList.innerHTML = '';

    if (list.length === 0) {
      els.recentList.style.display  = 'none';
      els.recentEmpty.style.display = '';
      return;
    }

    els.recentEmpty.style.display = 'none';
    els.recentList.style.display  = '';

    list.forEach((item, idx) => {
      const li = document.createElement('li');
      li.className = 'recent-list-item';
      li.setAttribute('role', 'menuitem');
      li.innerHTML = `
        <span class="recent-item-index">${idx + 1}</span>
        <span class="recent-item-body">
          <span class="recent-item-title">${escHtml(item.title)}</span>
          <span class="recent-item-meta">
            <span class="recent-item-category">${escHtml(item.category)}</span>
            <span class="recent-item-time">${timeAgo(item.viewedAt)}</span>
          </span>
        </span>
        <button class="recent-item-remove" data-id="${item.id}"
                title="목록에서 삭제"
                aria-label="${escHtml(item.title)} 목록에서 삭제">✕</button>
      `;

      li.addEventListener('click', e => {
        if (e.target.closest('.recent-item-remove')) return;
        closeRecentPanel();
        openDocFromRecent(item.id);
      });

      li.querySelector('.recent-item-remove').addEventListener('click', e => {
        e.stopPropagation();
        recentRemove(item.id);
      });

      els.recentList.appendChild(li);
    });
  }

  function openDocFromRecent(docId) {
    const doc = state.data.find(d => d.id === docId);
    if (!doc) return;
    selectCategory(doc.category);
    selectDoc(docId);
  }

  function openRecentPanel() {
    renderRecentList(recentLoad());
    els.recentPanel.style.display = '';
    els.recentBtn.classList.add('is-open');
    els.recentBtn.setAttribute('aria-expanded', 'true');
  }

  function closeRecentPanel() {
    els.recentPanel.style.display = 'none';
    els.recentBtn.classList.remove('is-open');
    els.recentBtn.setAttribute('aria-expanded', 'false');
  }

  function toggleRecentPanel() {
    els.recentPanel.style.display !== 'none'
      ? closeRecentPanel()
      : openRecentPanel();
  }

  function bindRecent() {
    syncRecentBadge(recentLoad());

    els.recentBtn.addEventListener('click', e => {
      e.stopPropagation();
      toggleRecentPanel();
    });

    els.recentClearBtn.addEventListener('click', e => {
      e.stopPropagation();
      recentClearAll();
    });

    document.addEventListener('click', e => {
      if (!els.recentBtn.contains(e.target) && !els.recentPanel.contains(e.target)) {
        closeRecentPanel();
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') closeRecentPanel();
    });
  }

  /* ===========================
     다크모드
     =========================== */
  const THEME_KEY   = 'manual_theme';
  const THEME_LIGHT = 'light';
  const THEME_DARK  = 'dark';

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') || THEME_LIGHT;
  }

  function applyTheme(theme, animate) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(THEME_KEY, theme);

    const isDark = theme === THEME_DARK;
    els.themeToggleBtn.setAttribute('aria-label',
      isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
    els.themeToggleBtn.title = isDark ? '라이트 모드' : '다크 모드';

    if (animate) {
      els.themeToggleBtn.classList.remove('spinning');
      void els.themeToggleBtn.offsetWidth;
      els.themeToggleBtn.classList.add('spinning');
      setTimeout(() => els.themeToggleBtn.classList.remove('spinning'), 350);
    }
  }

  function toggleTheme() {
    applyTheme(getTheme() === THEME_DARK ? THEME_LIGHT : THEME_DARK, true);
  }

  function watchSystemTheme() {
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
      if (localStorage.getItem(THEME_KEY)) return;
      applyTheme(e.matches ? THEME_DARK : THEME_LIGHT, false);
    });
  }

  function bindTheme() {
    applyTheme(getTheme(), false);
    els.themeToggleBtn.addEventListener('click', toggleTheme);
    watchSystemTheme();
  }

  /* ── 공개 API ── */
  return { init };

})();

/* ── 앱 실행 ── */
document.addEventListener('DOMContentLoaded', App.init);


/* =============================================
   관리자 모듈 (Admin)
   — 기존 App 모듈과 완전히 분리
   — state.data 를 직접 교체하여 뷰 갱신
   ============================================= */
const Admin = (() => {

  /* ── 비밀번호 상수 (여기서 변경) ── */
  const ADMIN_PASSWORD = 'admin1234';
  const ADMIN_PW_KEY   = 'manual_admin_pw';   // localStorage 저장 키

  /* ── 세션 (탭 닫으면 사라짐) ── */
  let isAuthed = false;

  /* ── 메모리 DATA (원본 DATA 를 복사해 편집) ── */
  let memData = [];

  /* ── 확인 모달 콜백 ── */
  let confirmCallback = null;

  /* ── DOM ── */
  const $ = id => document.getElementById(id);

  /* ── 현재 비밀번호 가져오기 ── */
  function getPassword() {
    return localStorage.getItem(ADMIN_PW_KEY) || ADMIN_PASSWORD;
  }

  /* =====================
     초기화
     ==================== */
  function init() {
    memData = JSON.parse(JSON.stringify(DATA)); // 깊은 복사

    bindOpenBtn();
    bindPwModal();
    bindPanel();
    bindTabs();
    bindDocTab();
    bindCatTab();
    bindIOTab();
    bindEditModal();
    bindConfirmModal();
  }

  /* =====================
     헬퍼
     ==================== */
  function escHtml(str) {
    const d = document.createElement('div');
    d.textContent = String(str || '');
    return d.innerHTML;
  }

  function toast(msg, type = '') {
    const wrap = $('adm-toast-wrap');
    const el   = document.createElement('div');
    el.className = `adm-toast${type ? ' adm-toast-' + type : ''}`;
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.classList.add('adm-toast-out');
      setTimeout(() => el.remove(), 220);
    }, 2600);
  }

  /* state.data 를 memData 로 교체 후 전체 앱 뷰 갱신 */
  function syncAppData() {
    // App 내부 state 를 직접 접근할 수 없으므로
    // DATA 상수 레퍼런스를 통해 App 이 재초기화 되도록 처리
    // → 가장 안전한 방법: App 의 공개 API refreshData() 호출
    // App 이 refreshData 를 노출하지 않으므로
    // 전역 DATA 를 교체한 뒤 App.refresh() 를 호출
    // 여기서는 별도 공개 함수 App.reloadData 를 App 에 주입
    if (typeof App._refresh === 'function') {
      App._refresh(memData);
    }
  }

  /* =====================
     열기 버튼
     ==================== */
  function bindOpenBtn() {
    $('adm-open-btn').addEventListener('click', () => {
      if (isAuthed) openPanel();
      else openPwModal();
    });
  }

  /* =====================
     비밀번호 모달
     ==================== */
  function openPwModal() {
    $('adm-pw-modal').style.display = 'flex';
    $('adm-pw-error').style.display = 'none';
    $('adm-pw-input').value = '';
    setTimeout(() => $('adm-pw-input').focus(), 60);
  }

  function closePwModal() {
    $('adm-pw-modal').style.display = 'none';
  }

  function bindPwModal() {
    $('adm-pw-cancel').addEventListener('click', closePwModal);
    $('adm-pw-confirm').addEventListener('click', tryLogin);
    $('adm-pw-input').addEventListener('keydown', e => {
      if (e.key === 'Enter') tryLogin();
      if (e.key === 'Escape') closePwModal();
    });
  }

  function tryLogin() {
    const val = $('adm-pw-input').value;
    if (val === getPassword()) {
      isAuthed = true;
      closePwModal();
      openPanel();
    } else {
      $('adm-pw-error').style.display = 'block';
      $('adm-pw-input').value = '';
      $('adm-pw-input').focus();
    }
  }

  /* =====================
     슬라이드 패널
     ==================== */
  function openPanel() {
    $('adm-panel').classList.add('open');
    $('adm-overlay').classList.add('visible');
    renderDocList();
  }

  function closePanel() {
    $('adm-panel').classList.remove('open');
    $('adm-overlay').classList.remove('visible');
  }

  function bindPanel() {
    $('adm-panel-close').addEventListener('click', closePanel);
    $('adm-overlay').addEventListener('click', closePanel);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && $('adm-panel').classList.contains('open') &&
          $('adm-edit-modal').style.display === 'none' &&
          $('adm-confirm-modal').style.display === 'none') {
        closePanel();
      }
    });
  }

  /* =====================
     탭 전환
     ==================== */
  function bindTabs() {
    document.querySelectorAll('.adm-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.adm-tab').forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        const name = tab.dataset.tab;
        $('adm-tab-docs').style.display = name === 'docs' ? '' : 'none';
        $('adm-tab-cats').style.display = name === 'cats' ? '' : 'none';
        $('adm-tab-io').style.display   = name === 'io'   ? '' : 'none';
        if (name === 'docs') renderDocList();
        if (name === 'cats') renderCatList();
      });
    });
  }

  /* =====================
     문서 탭
     ==================== */
  function bindDocTab() {
    $('adm-doc-new-btn').addEventListener('click', () => openEditModal(null));

    $('adm-filter-cat').addEventListener('change', renderDocList);
  }

  function getCategories() {
    return [...new Set(memData.map(d => d.category))];
  }

  function refreshFilterSelect() {
    const sel  = $('adm-filter-cat');
    const prev = sel.value;
    sel.innerHTML = '<option value="">전체 카테고리</option>';
    getCategories().forEach(c => {
      const o = document.createElement('option');
      o.value = o.textContent = c;
      sel.appendChild(o);
    });
    sel.value = prev;
  }

  function renderDocList() {
    refreshFilterSelect();
    const catFilter = $('adm-filter-cat').value;
    const list = catFilter
      ? memData.filter(d => d.category === catFilter)
      : memData;

    const ul = $('adm-doc-list');
    ul.innerHTML = '';

    if (list.length === 0) {
      ul.innerHTML = `<li style="text-align:center;padding:24px;color:var(--color-text-muted);font-size:13px;">문서가 없습니다.</li>`;
      return;
    }

    list.forEach(doc => {
      const li = document.createElement('li');
      li.className = 'adm-doc-item';
      const attachCount = (doc.attachments || []).length;
      const tags = (doc.tags || []).join(', ');
      li.innerHTML = `
        <div class="adm-doc-item-body">
          <div class="adm-doc-item-title">${escHtml(doc.title)}</div>
          <div class="adm-doc-item-meta">
            ${escHtml(doc.category)}
            ${tags ? `· ${escHtml(tags)}` : ''}
            ${attachCount ? `· 첨부 ${attachCount}` : ''}
          </div>
        </div>
        <div class="adm-doc-item-actions">
          <button class="adm-btn adm-btn-ghost adm-btn-sm" data-edit="${doc.id}">수정</button>
          <button class="adm-btn adm-btn-danger adm-btn-sm" data-del="${doc.id}">삭제</button>
        </div>
      `;
      li.querySelector(`[data-edit="${doc.id}"]`).addEventListener('click', () => openEditModal(doc.id));
      li.querySelector(`[data-del="${doc.id}"]`).addEventListener('click', () => confirmDeleteDoc(doc.id));
      ul.appendChild(li);
    });
  }

  /* ── 문서 삭제 ── */
  function confirmDeleteDoc(docId) {
    const doc = memData.find(d => d.id === docId);
    if (!doc) return;
    $('adm-confirm-title').textContent = '문서 삭제';
    $('adm-confirm-body').innerHTML =
      `<strong>"${escHtml(doc.title)}"</strong> 문서를 삭제합니다.<br>이 작업은 내보내기 전까지 메모리에서만 적용됩니다.`;
    confirmCallback = () => {
      memData = memData.filter(d => d.id !== docId);
      syncAppData();
      renderDocList();
      toast('문서를 삭제했습니다.', 'success');
    };
    $('adm-confirm-modal').style.display = 'flex';
  }

  /* =====================
     편집 모달
     ==================== */
  function openEditModal(docId) {
    const isNew = docId === null;
    $('adm-edit-modal-title').textContent = isNew ? '새 문서 작성' : '문서 수정';
    $('adm-edit-id').value = isNew ? '' : docId;

    // 카테고리 셀렉트 갱신
    const catSel = $('adm-edit-cat-sel');
    catSel.innerHTML = '<option value="">카테고리 선택</option>';
    getCategories().forEach(c => {
      const o = document.createElement('option');
      o.value = o.textContent = c;
      catSel.appendChild(o);
    });

    if (isNew) {
      catSel.value = '';
      $('adm-edit-cat-new').value  = '';
      $('adm-edit-title').value    = '';
      $('adm-edit-tags').value     = '';
      $('adm-edit-content').value  = '';
      $('adm-edit-attach-list').innerHTML = '';
    } else {
      const doc = memData.find(d => d.id === docId);
      if (!doc) return;
      catSel.value                = doc.category;
      $('adm-edit-cat-new').value = '';
      $('adm-edit-title').value   = doc.title;
      $('adm-edit-tags').value    = (doc.tags || []).join(', ');
      $('adm-edit-content').value = doc.content;
      renderAttachRows(doc.attachments || []);
    }

    $('adm-edit-modal').style.display = 'flex';
    setTimeout(() => $('adm-edit-title').focus(), 60);
  }

  function renderAttachRows(attachments) {
    const wrap = $('adm-edit-attach-list');
    wrap.innerHTML = '';
    attachments.forEach(a => addAttachRow(a.name, a.path));
  }

  function addAttachRow(name = '', path = '') {
    const row = document.createElement('div');
    row.className = 'adm-attach-row';
    row.innerHTML = `
      <input type="text" class="adm-input att-name" placeholder="파일명 (예: 양식.xlsx)" value="${escHtml(name)}" />
      <input type="text" class="adm-input att-path" placeholder="경로 (예: files/form.xlsx)" value="${escHtml(path)}" />
      <button class="adm-btn adm-btn-danger adm-btn-sm att-remove">✕</button>
    `;
    row.querySelector('.att-remove').addEventListener('click', () => row.remove());
    $('adm-edit-attach-list').appendChild(row);
  }

  function closeEditModal() {
    $('adm-edit-modal').style.display = 'none';
  }

  function saveDoc() {
    const rawCat = $('adm-edit-cat-new').value.trim() || $('adm-edit-cat-sel').value.trim();
    const title  = $('adm-edit-title').value.trim();
    const tagsRaw = $('adm-edit-tags').value.trim();
    const content = $('adm-edit-content').value.trim();
    const idVal   = $('adm-edit-id').value;

    if (!rawCat)  { toast('카테고리를 입력하거나 선택하세요.', 'warn'); return; }
    if (!title)   { toast('제목을 입력하세요.', 'warn'); return; }
    if (!content) { toast('본문을 입력하세요.', 'warn'); return; }

    const tags = tagsRaw ? tagsRaw.split(',').map(t => t.trim()).filter(Boolean) : [];

    const attachments = [];
    $('adm-edit-attach-list').querySelectorAll('.adm-attach-row').forEach(row => {
      const n = row.querySelector('.att-name').value.trim();
      const p = row.querySelector('.att-path').value.trim();
      if (n && p) attachments.push({ name: n, path: p });
    });

    if (!idVal) {
      // 새 문서
      const newId = memData.length > 0 ? Math.max(...memData.map(d => d.id)) + 1 : 1;
      memData.push({ id: newId, category: rawCat, title, tags, content, attachments });
      toast('문서를 작성했습니다.', 'success');
    } else {
      const idx = memData.findIndex(d => d.id === Number(idVal));
      if (idx !== -1) {
        memData[idx] = { ...memData[idx], category: rawCat, title, tags, content, attachments };
      }
      toast('문서를 수정했습니다.', 'success');
    }

    syncAppData();
    closeEditModal();
    renderDocList();
  }

  function bindEditModal() {
    $('adm-edit-close').addEventListener('click', closeEditModal);
    $('adm-edit-cancel').addEventListener('click', closeEditModal);
    $('adm-edit-save').addEventListener('click', saveDoc);
    $('adm-edit-attach-add').addEventListener('click', () => addAttachRow());
  }

  /* =====================
     카테고리 탭
     ==================== */
  function renderCatList() {
    // 이름 변경 셀렉트 갱신
    const renameSel = $('adm-cat-rename-sel');
    renameSel.innerHTML = '<option value="">카테고리 선택</option>';
    getCategories().forEach(c => {
      const o = document.createElement('option');
      o.value = o.textContent = c;
      renameSel.appendChild(o);
    });

    const ul = $('adm-cat-list');
    ul.innerHTML = '';
    const cats = getCategories();

    if (cats.length === 0) {
      ul.innerHTML = `<li style="text-align:center;padding:20px;color:var(--color-text-muted);font-size:13px;">카테고리가 없습니다.</li>`;
      return;
    }

    cats.forEach(cat => {
      const count = memData.filter(d => d.category === cat).length;
      const li = document.createElement('li');
      li.className = 'adm-cat-item';
      li.innerHTML = `
        <div class="adm-cat-item-left">
          <span class="adm-cat-item-name">${escHtml(cat)}</span>
          <span class="adm-cat-item-count">${count}건</span>
        </div>
        <button class="adm-btn adm-btn-danger adm-btn-sm" data-delcat="${escHtml(cat)}">삭제</button>
      `;
      li.querySelector(`[data-delcat]`).addEventListener('click', () => confirmDeleteCat(cat, count));
      ul.appendChild(li);
    });
  }

  function confirmDeleteCat(cat, count) {
    $('adm-confirm-title').textContent = '카테고리 삭제';
    $('adm-confirm-body').innerHTML =
      `<strong>"${escHtml(cat)}"</strong> 카테고리를 삭제합니다.` +
      (count > 0 ? `<br>소속된 <strong>${count}개 문서도 함께 삭제</strong>됩니다.` : '');
    confirmCallback = () => {
      memData = memData.filter(d => d.category !== cat);
      syncAppData();
      renderCatList();
      toast(`"${cat}" 카테고리를 삭제했습니다.`, 'success');
    };
    $('adm-confirm-modal').style.display = 'flex';
  }

  function bindCatTab() {
    $('adm-cat-add-btn').addEventListener('click', () => {
      const name = $('adm-cat-new-input').value.trim();
      if (!name) { toast('카테고리 이름을 입력하세요.', 'warn'); return; }
      if (getCategories().includes(name)) { toast('이미 존재하는 카테고리입니다.', 'warn'); return; }
      // 빈 placeholder 문서를 추가하지 않고 안내
      toast(`"${name}"은 새 문서 작성 시 카테고리 입력란에 직접 입력하면 자동 추가됩니다.`, '');
      $('adm-cat-new-input').value = '';
    });

    $('adm-cat-rename-btn').addEventListener('click', () => {
      const oldCat = $('adm-cat-rename-sel').value;
      const newCat = $('adm-cat-rename-input').value.trim();
      if (!oldCat) { toast('변경할 카테고리를 선택하세요.', 'warn'); return; }
      if (!newCat) { toast('새 이름을 입력하세요.', 'warn'); return; }
      if (oldCat === newCat) { toast('같은 이름입니다.', 'warn'); return; }
      memData = memData.map(d => d.category === oldCat ? { ...d, category: newCat } : d);
      syncAppData();
      renderCatList();
      $('adm-cat-rename-input').value = '';
      toast(`"${oldCat}" → "${newCat}"으로 변경했습니다.`, 'success');
    });
  }

  /* =====================
     확인 모달
     ==================== */
  function bindConfirmModal() {
    $('adm-confirm-cancel').addEventListener('click', () => {
      $('adm-confirm-modal').style.display = 'none';
      confirmCallback = null;
    });
    $('adm-confirm-ok').addEventListener('click', () => {
      $('adm-confirm-modal').style.display = 'none';
      if (confirmCallback) { confirmCallback(); confirmCallback = null; }
    });
  }

  /* =====================
     내보내기 / 가져오기 탭
     ==================== */
  function bindIOTab() {
    // 내보내기
    $('adm-export-btn').addEventListener('click', () => {
      const json = JSON.stringify(memData, null, 2);
      const code = `/* data-export.js\n   생성일시: ${new Date().toLocaleString('ko-KR')}\n   이 파일의 내용을 app.js 내 const DATA = [...] 부분에 붙여넣으세요.\n*/\n\nconst DATA = ${json};\n`;
      const blob = new Blob([code], { type: 'text/javascript' });
      const url  = URL.createObjectURL(blob);
      const a    = document.createElement('a');
      a.href     = url;
      a.download = 'data-export.js';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast('data-export.js를 다운로드했습니다.', 'success');
    });

    // 가져오기
    $('adm-import-btn').addEventListener('click', () => {
      const raw = $('adm-import-input').value.trim();
      if (!raw) { toast('JSON을 입력하세요.', 'warn'); return; }
      try {
        const parsed = JSON.parse(raw);
        if (!Array.isArray(parsed)) throw new Error('배열이어야 합니다.');
        memData = parsed;
        syncAppData();
        renderDocList();
        $('adm-import-input').value = '';
        toast(`${memData.length}개 문서를 가져왔습니다.`, 'success');
      } catch (e) {
        toast(`JSON 파싱 오류: ${e.message}`, 'danger');
      }
    });

    // 비밀번호 변경
    $('adm-pw-change-btn').addEventListener('click', () => {
      const newPw = $('adm-new-pw-input').value.trim();
      if (!newPw) { toast('새 비밀번호를 입력하세요.', 'warn'); return; }
      if (newPw.length < 4) { toast('비밀번호는 4자 이상이어야 합니다.', 'warn'); return; }
      localStorage.setItem(ADMIN_PW_KEY, newPw);
      $('adm-new-pw-input').value = '';
      toast('비밀번호가 변경되었습니다.', 'success');
    });
  }

  /* ── 공개 API ── */
  return { init };

})();


/* =============================================
   App 에 _refresh 훅 주입
   — Admin 이 memData 를 바꿀 때 App 의
     state.data 와 categories 를 교체하고
     현재 뷰를 갱신한다.
   ============================================= */
(function injectRefresh() {
  /* App 내부 state 는 클로저로 감춰져 있으므로
     App.init() 실행 후 state 를 외부로 노출하는
     대신, App 이 사용하는 DOM 을 통해 뷰를 재렌더.
     가장 간단하고 안전한 방법:
     App.init 을 다시 호출하되 URL 복원 없이. */
  App._refresh = function(newData) {
    /* 1. 전역 DATA 참조를 업데이트 */
    // DATA 는 const 이므로 직접 수정 불가 → 래퍼 배열 교체 방식
    // 대신 App 을 부분 재초기화하는 공개 함수를 사용
    // → 아래 _refreshInternal 이 DOMContentLoaded 후 App 에 주입됨
  };
})();

/* App 이 DOMContentLoaded 후 실행되므로
   Admin init 도 같은 이벤트에서 실행한다. */
document.addEventListener('DOMContentLoaded', () => {
  Admin.init();

  /* App 내부 state 갱신 훅:
     App 을 IIFE 로 재실행하는 대신,
     App 이 사용하는 내부 함수들을 App 스스로
     _refresh 를 통해 노출하도록 아래 방식으로 처리. */
  App._refresh = function(newData) {
    // DATA 전역을 직접 교체 (const 이지만 배열 내용은 변경 가능)
    DATA.length = 0;
    newData.forEach(d => DATA.push(d));

    // App 을 부분 재초기화 (URL 파라미터 재처리 없이)
    App._rerender();
  };

  App._rerender = function() {
    // App 내부의 renderCategoryNav, renderWelcome 을 다시 실행하기 위해
    // App.init 을 재호출 — URL 파라미터 처리는 중복 방지용 guard 로 스킵
    App._isRerender = true;
    App.init();
    App._isRerender = false;
  };
});
