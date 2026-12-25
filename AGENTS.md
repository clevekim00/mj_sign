# Project analysis entrypoint

프로젝트 구조나 코드 관계를 분석할 때 전체 저장소를 무작정 읽지 않는다.

1. 먼저 `python3 scripts/project_analysis_harness.py context --changed`를 실행한다.
2. 특정 기능을 분석한다면 변경분 대신 관련 경로를 넘긴다.
   예: `python3 scripts/project_analysis_harness.py context sign/backend/bridge sample/backend/model_server`
3. 출력된 `FILE_INDEX.md`에서 관련 파일을 선택한 후 그 파일과 직접 연결된
   스키마·설정·테스트만 읽는다.
4. 파일을 추가·삭제·변경한 작업의 마지막에는 다음을 실행한다.
   `python3 scripts/project_analysis_harness.py refresh`
5. `python3 scripts/project_analysis_harness.py check`가 통과해야 인덱스가 코드와
   동기화된 것으로 본다.

`FILE_INDEX.md`는 생성 파일이다. 역할 설명이 부족하면 원본 파일의 module
docstring/Javadoc/상단 주석을 개선한 후 인덱스를 다시 생성한다.

## 프로젝트의 목적

mj_sign의 핵심은 수어 인식 모델을 서빙하고, 웹과 앱이 같은 API로
수어를 텍스트 후보로 받을 수 있게 하는 것이다. 입력창은 모델을 사용하는
샘플이다. Astra의 순독 능력은 수어 인식 가능성을 시험하게 된 계기이며
순독은 이 프로젝트의 기능 범위에 포함하지 않는다. 자체 모델을 불러와
추론하는 방식과 외부 모델 API를 호출하는 방식을 구분한다.

## 프로젝트를 시작한 이유

음성으로 입력할 수 있는 곳이라면 수어로도 입력할 수 있어야 공정하다는
생각에서 시작한 프로젝트다. 음성만 지원하는 서비스에서 수어를 쓰는 농인이
배제될 때 느낄 수 있는 슬픔과 분노를 생각하며, 일상에서 자신의 언어로
참여할 기회를 조금이라도 넓히고자 한다.

음성 명령으로 할 수 있는 일이 늘어날수록 농인과 수어 사용자도 같은 일을
자신의 언어로 할 수 있어야 공평하다. 명령을 내리고, 결과를 확인하고,
실수를 고치거나 취소하는 과정까지 음성에 의존하지 않고 끝낼 수 있는지 살핀다.

기능을 설계할 때는 수어 사용자가 직접 입력하고 결과를 확인·수정하며
음성 출력 여부를 선택할 수 있는지 살핀다. 문서와 홍보 문구에는 이 취지를
담고, 개발자의 동기와 수어 사용자 본인의 경험을 구분해 표현한다.
