# DC Footer Gap Fix

디시인사이드 페이지에서 Footer 아래에 발생하는 불필요한 여백을 제거하는 Tampermonkey 사용자 스크립트입니다.

## 문제 원인

디시인사이드 리프레셔(Refresher) 확장의 **컴팩트 모드(Compact Mode)** 적용 시 `.stickyunit_rail` 요소가 레이아웃에 영향을 주어 Footer 아래에 불필요한 빈 공간이 발생합니다.

## 해결 방법

`.stickyunit_rail` 요소를 강제로 숨겨 불필요한 여백이 발생하지 않도록 처리합니다.

- `.stickyunit_rail` 요소에 `display: none` 적용
- 높이 관련 속성을 0으로 설정
- 동적으로 추가되는 요소에도 동일한 설정 적용
- `MutationObserver`를 이용해 DOM 변경 감지 및 대응

## 적용 대상

- URL: `https://gall.dcinside.com/*`
- 실행 시점: `document-idle`

## 설치 방법

1. 브라우저에 [Tampermonkey](https://www.tampermonkey.net/)를 설치합니다.
2. [스크립트 설치](https://raw.githubusercontent.com/junsarakill/jk-fix-dc-footer-gap/main/JKDFG.user.js) 링크를 클릭합니다.
3. Tampermonkey 설치 화면에서 스크립트를 추가합니다.