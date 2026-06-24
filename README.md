# AI Onboarding Navigator

AI 기반 신입 온보딩 업무 안내 시스템 프로토타입

## Project Summary

AI Onboarding Navigator는 신입 구성원의 정보 탐색 비용을 줄이기 위해 문서, 담당자, 업무 프로세스, 예상 처리 시간, 다음 액션을 대화형으로 연결하는 정적 웹 프로토타입입니다.

단순 FAQ가 아니라 반복 문의를 조직의 운영 개선 데이터로 전환하는 구조를 목표로 설계했습니다. 실제 사내 도구처럼 질문 신뢰도, SLA, 근거 소스, 문서 공백 후보를 함께 보여줍니다.

## Repository

추천 저장소명:

```text
ai-onboarding-navigator
```

한 줄 설명:

```text
AI 기반 신입 온보딩 업무 안내 시스템 프로토타입
```

## Problem

신입 구성원은 입사 초기 다음 문제를 반복적으로 겪습니다.

- 필요한 문서 위치를 모른다.
- 담당 부서나 담당자를 찾기 어렵다.
- 휴가, 비용, 프로젝트 투입 같은 업무 프로세스를 바로 실행하기 어렵다.

이 문제는 개인의 적응 속도만 늦추는 것이 아니라 기존 구성원의 반복 응대 비용과 조직의 운영 비효율로 확장됩니다.

## Solution

챗봇 형태의 온보딩 내비게이터를 통해 질문을 입력하면 아래 정보를 구조화해서 제공합니다.

- 담당부서
- 문서 위치
- 실행 가이드
- 관련 정책
- 예상 처리 시간
- 답변 신뢰도
- 근거 소스
- 다음 액션

예시 질문:

```text
휴가 신청 어떻게 하나요?
```

예시 답변:

- 담당부서: People & Culture Team
- 문서 위치: Notion > HR Guide > 휴가/근태 정책
- 실행 가이드: 근태 시스템에서 휴가 유형 선택 후 승인 요청
- 관련 정책: 반차/반반차 사용 가능, 긴급 휴가는 사후 승인 가능

## Core Features

- 자연어 질문 기반 온보딩 검색
- 질문 유형별 담당부서, 문서, 정책 라우팅
- 업무 실행을 위한 다음 액션 추천
- SLA, 신뢰도, 근거 문서가 포함된 현실적인 답변 구조
- 문서 공백 후보를 자동으로 쌓는 Improvement Queue
- GitHub Pages에 바로 배포 가능한 정적 웹 구조

## Tech Stack Plan

현재 버전은 빌드 과정 없이 실행되는 정적 프로토타입입니다. 실제 제품으로 확장할 경우 사내 지식 소스와 업무 시스템을 연결하는 구조를 가정합니다.

- Frontend: HTML, CSS, JavaScript
- AI Expansion: Gemini API 또는 OpenAI API
- Database: Firebase Firestore
- Knowledge Source: Notion, Confluence, Google Drive
- Retrieval: Vector DB 기반 RAG
- Analytics: Firebase Analytics 또는 BigQuery

## Security

현재 저장소에는 실제 API 키, 토큰, 비밀번호, Firebase 서비스 계정 파일이 포함되어 있지 않습니다.

이 프로토타입은 로컬 mock data만 사용합니다. 향후 실제 API를 연결할 경우 `.env` 파일에 키를 보관하고 GitHub에는 올리지 마세요. `.gitignore`와 `.env.example` 파일을 함께 제공해 실수로 민감정보가 커밋되지 않도록 했습니다.

## UX Strategy

이 프로젝트의 핵심은 챗봇 제작 자체가 아니라 조직 내 흩어진 지식을 신입 구성원이 바로 사용할 수 있는 실행형 정보 구조로 바꾸는 것입니다.

UX 설계 기준:

- 질문 진입 장벽을 낮춘다.
- 답변을 실행 가능한 단위로 구조화한다.
- 문서, 담당자, 정책을 한 번에 연결한다.
- 반복 문의를 운영 개선 데이터로 전환한다.
- 불확실한 답변은 문서 공백 후보로 남긴다.
- 신입에게는 실행 경로를, 운영팀에게는 개선 신호를 제공한다.

## Portfolio Positioning

포트폴리오 설명 문구:

> 신입 구성원의 정보 탐색 비용을 줄이기 위해 문서·담당자·업무 프로세스를 대화형으로 연결하는 AI 온보딩 내비게이터를 설계했습니다. 단순 FAQ가 아니라 반복 문의를 조직의 운영 개선 데이터로 전환하는 구조를 목표로 했습니다.

면접에서 강조할 수 있는 포인트:

- AI를 기능으로 붙이는 수준이 아니라 업무 프로세스에 내재화하는 관점
- 신입 온보딩 문제를 정보 구조와 운영 거버넌스 문제로 재정의
- UX 기획, AI 활용, 데이터 기반 운영 개선을 연결한 프로젝트
- 대기업 AX/AI Transformation 조직에서 확장 가능한 업무 자동화 사례

## How to Run

브라우저에서 `index.html` 파일을 열면 바로 실행됩니다.

```bash
open index.html
```

Windows PowerShell에서는 다음처럼 실행할 수 있습니다.

```powershell
start .\index.html
```

## GitHub Upload Guide

GitHub 연결 없이 로컬에서 먼저 완성한 뒤, 나중에 저장소를 만들어 업로드할 수 있습니다.

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/ai-onboarding-navigator.git
git push -u origin main
```

Codex web에서 GitHub 저장소를 연결하면 저장소 작업, 코드 수정, Pull Request 생성 흐름으로 확장할 수 있습니다.

## Future Roadmap

- Gemini API 또는 OpenAI API 연동
- Firebase Firestore 질문 로그 저장
- Notion API 기반 문서 검색
- Vector DB 기반 RAG 검색
- FAQ 자동 생성 관리자 화면 추가
- 질문 분석 대시보드 추가
