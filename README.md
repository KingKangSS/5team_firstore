# 앞서가게 (ApseoGage)

소상공인을 위한 AI 기반 매장 관리 모바일 웹앱입니다.

## 주요 페이지

| 경로 | 설명 |
|------|------|
| `/` | 온보딩 (랜딩 페이지) |
| `/morning` | 홈 — 오늘의 AI 브리핑, 날씨, 로컬 이슈 |
| `/main` | 트렌드 — AI Insight, 트렌드 메뉴, SNS 미리보기, 마케팅 스튜디오 |
| `/ingredients` | 식자재 — 식자재 동향 브리핑, 가격 추이, AI 리포트 |
| `/sales` | 매출 — 통합 매출 요약, 현금 흐름 예측 |

## 기술 스택

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion (motion/react)
- **Icons**: Lucide React
- **Font**: Noto Sans KR
- **Language**: TypeScript

## 실행 환경

- **Node.js**: 20.x 이상 필수 (Node 18 이하 지원 안 됨)
- **npm**: 10.x 이상

## 설치 및 실행

```bash
# 저장소 클론
git clone [저장소 주소]
cd onboarding-next

# 의존성 설치
npm install

# 개발 서버 실행
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000) 접속

## 프로덕션 빌드

```bash
npm run build
npm run start
```

외부 기기(모바일)에서 접속 시:

```bash
npm run build
npm run start -- --port 3000 --hostname 0.0.0.0
```

이후 같은 네트워크에서 `http://[내 IP]:3000` 으로 접속하거나,
Cloudflare 터널을 사용할 경우:

```bash
cloudflared tunnel --url http://localhost:3000
```

## Python 백엔드 (app 환경)

`requirements.txt` 참고. conda 환경 기준:

```bash
conda create -n app python=3.10
conda activate app
pip install -r requirements.txt
```
