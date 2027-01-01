/* 자동 생성 파일 — 원본은 data/articles.json (build_site_data.py로 생성) */
window.WODAP_DATA = {
 "meta": {
  "siteName": "웨이트 오답노트",
  "tagline": "헬스장 상식을 논문으로 채점하고, 다음 세트 행동으로 번역합니다.",
  "updated": "2027-01-01",
  "channel": {
   "name": "웨이트 오답노트",
   "handle": "@weight_odabnote",
   "youtube": "https://www.youtube.com/@weight_odabnote",
   "instagram": "https://www.instagram.com/weight_odabnote/"
  },
  "disclaimer": "이 사이트의 모든 글은 운동과학 정보 전달 목적이며, 의학적 진단·처방·치료를 대체하지 않습니다. 통증·부상·질환이 있으면 의사·물리치료사 등 전문가와 상의하세요."
 },
 "categories": [
  {
   "id": "all",
   "label": "전체"
  },
  {
   "id": "hypertrophy",
   "label": "근비대"
  },
  {
   "id": "nutrition",
   "label": "영양·보충제"
  },
  {
   "id": "recovery",
   "label": "회복·스트레칭"
  },
  {
   "id": "technique",
   "label": "훈련법·자세"
  }
 ],
 "verdicts": {
  "reversal": {
   "label": "반전",
   "desc": "통념과 논문 결론이 반대"
  },
  "equivalent": {
   "label": "조건부 동등",
   "desc": "조건을 맞추면 차이가 작거나 없음"
  },
  "partial": {
   "label": "부분 사실",
   "desc": "맞는 부분과 틀린 부분이 함께 있음"
  }
 },
 "quizzes": [
  {
   "id": "q-cwi",
   "articleId": "cwi",
   "claim": "운동 직후 15분 안에 찬물 욕조에 들어가면 근성장에 좋다?",
   "options": [
    {
     "text": "아니다 — 근비대에는 오히려 불리할 수 있다",
     "correct": true
    },
    {
     "text": "그렇다 — 회복이 빨라져 더 큰다",
     "correct": false
    },
    {
     "text": "찬물이든 온수든 차이가 없다",
     "correct": false
    }
   ],
   "explain": "8개 연구 n=116에서 근력 운동 단독 근비대 SMD0.5 0.36 → 직후 냉수 침수 병행 0.14로 낮아졌습니다 (Piñero 2024). 회복·연전 경기에는 도움이 됩니다."
  },
  {
   "id": "q-creatine",
   "articleId": "creatine",
   "claim": "크레아틴 5g을 12주 먹으면 탈모가 온다?",
   "options": [
    {
     "text": "그렇다 — DHT가 56% 오른다",
     "correct": false
    },
    {
     "text": "그렇다 — 모발 밀도가 줄어든다",
     "correct": false
    },
    {
     "text": "아니다 — 무작위 시험에서 DHT·모발 밀도 차이가 없었다",
     "correct": true
    }
   ],
   "explain": "Lak et al. (2025) 12주 이중맹검 무작위 시험 (n=38)에서 혈중 DHT·모발 밀도·모낭 수·누적 두께 모두 위약과 유의차가 없었습니다. 다만 12주·남성 한정입니다."
  },
  {
   "id": "q-rest",
   "articleId": "rest-interval",
   "claim": "세트 사이 휴식은 1분이면 충분하다?",
   "options": [
    {
     "text": "아니다 — 60초 초과가 소폭 유리하다",
     "correct": true
    },
    {
     "text": "그렇다 — 1분이 최적이다",
     "correct": false
    },
    {
     "text": "휴식은 길수록 무조건 좋다",
     "correct": false
    }
   ],
   "explain": "무작위 연구 9편 메타분석에서 60초 초과 휴식이 팔 (ES 0.13)·허벅지 (ES 0.17) 근성장에 소폭 유리했습니다. 다만 90초 초과의 추가 이득은 확인되지 않았습니다 (Singer 2024)."
  },
  {
   "id": "q-timing",
   "articleId": "protein-timing",
   "claim": "운동 후 30분 안에 단백질을 안 먹으면 근손실이 온다?",
   "options": [
    {
     "text": "그렇다 — 30분이 지나면 흡수가 안 된다",
     "correct": false
    },
    {
     "text": "아니다 — 총 단백질량을 보정하면 타이밍 차이는 유의하지 않다",
     "correct": true
    },
    {
     "text": "그렇다 — 다만 유산소 운동만 해당한다",
     "correct": false
    }
   ],
   "explain": "Schoenfeld et al. (2013) 메타분석에서 단순 통합 효과 크기 0.24가 총 단백질량 보정 후 0.16으로 줄고 유의하지 않았습니다 (P=0.18). 하루 총량과 한 끼 20~40 g이 더 중요합니다."
  },
  {
   "id": "q-squat",
   "articleId": "squat-knee",
   "claim": "스쿼트 때 무릎이 발끝을 넘으면 무조건 무릎·허리가 망가진다?",
   "options": [
    {
     "text": "그렇다 — 무릎은 발끝을 넘으면 안 된다",
     "correct": false
    },
    {
     "text": "상관없다 — 자세는 아무 영향이 없다",
     "correct": false
    },
    {
     "text": "아니다 — 억지로 막으면 부담이 허리로 옮겨갈 수 있다",
     "correct": true
    }
   ],
   "explain": "Fry et al. (2003)에서 무릎을 막았더니 무릎 토크 150.1 → 117.3 N·m로 줄었지만 고관절 토크는 28.2 → 302.7 N·m로 뛰었습니다. 80% 1RM 연구처럼 항상 그런 것은 아닌 경우도 있습니다."
  },
  {
   "id": "q-abs",
   "articleId": "spot-reduction",
   "claim": "복근 운동만 6주 동안 4,200회 하면 뱃살이 빠진다?",
   "options": [
    {
     "text": "그렇다 — 복근을 자극하면 복부 지방이 탄다",
     "correct": false
    },
    {
     "text": "아니다 — 복부 피하지방·허리둘레 변화가 없었다",
     "correct": true
    },
    {
     "text": "그렇다 — 매일 할수록 더 빠진다",
     "correct": false
    }
   ],
   "explain": "Vispute et al. (2011)에서 성인 24명이 6주간 하루 140회, 총 4,200회를 했지만 복부 피하지방·허리둘레·체지방률은 유의하게 변하지 않았습니다. 달라진 것은 복근 지구력뿐이었습니다."
  },
  {
   "id": "q-caffeine",
   "articleId": "caffeine",
   "claim": "카페인은 운동 15분 전에 먹어야 가장 효과적이다?",
   "options": [
    {
     "text": "아니다 — ISSN은 운동 60분 전을 가장 흔한 시점으로 정리했다",
     "correct": true
    },
    {
     "text": "그렇다 — 15분이면 혈중 카페인 농도가 최고에 도달한다",
     "correct": false
    },
    {
     "text": "카페인은 타이밍과 관계없이 효과가 같다",
     "correct": false
    }
   ],
   "explain": "Guest et al. (2021) ISSN 입장문: 가장 흔히 쓰는 시점은 운동 60분 전이고, 섭취 60분 뒤 혈중 카페인이 최고 수준에 가깝습니다. 표준 용량은 3~6 mg/kg이며 카페인 껌처럼 빠른 형태는 대기 시간이 더 짧을 수 있습니다."
  },
  {
   "id": "q-sauna",
   "articleId": "pilot-c",
   "claim": "땀복을 입고 흘린 땀은 지방을 실어 나른다?",
   "options": [
    {
     "text": "아니다 — 땀은 물과 소금이고, 산화된 지방의 주 배출구는 폐다",
     "correct": true
    },
    {
     "text": "그렇다 — 땀 1 L에 지방 1 kg이 섞여 나온다",
     "correct": false
    },
    {
     "text": "그렇다 — 땀복을 입으면 에너지 소비가 수백 kcal 늘어난다",
     "correct": false
    }
   ],
   "explain": "땀복 착용 시 땀은 0.56→0.89 L/h로 늘지만 심부 체온(+1.3→+1.7 °C/h)·심박(151→155 bpm) 부담도 함께 오릅니다 (Willmott 2018). HIIT 에너지 소비 차이는 약 +23 kcal (Matthews 2022). 지방 10 kg이 산화되면 8.4 kg은 숨(CO₂), 1.6 kg은 물로 나가며 주 배출구는 폐입니다 (Meerman & Brown 2014)."
  }
 ],
 "articles": [
  {
   "id": "cwi",
   "category": "recovery",
   "verdict": "partial",
   "verdictNote": "회복엔 도움이 되지만, 근성장 시기엔 운동 직후 냉수 침수가 불리할 수 있다",
   "title": "운동 직후 찬물 욕조, 회복일까 근손실일까?",
   "dek": "연전·토너먼트 회복엔 무기, 근비대 블록의 운동 직후 15분엔 피해야 — 논문 3편",
   "date": "2026-12-30",
   "status": "published",
   "series": "EP 01 · LF 01",
   "formats": [
    "shorts",
    "longform"
   ],
   "paperCount": 3,
   "cover": "assets/img/covers/cwi.webp",
   "tags": [
    "찬물 샤워",
    "냉수 침수",
    "CWI",
    "아이스배스",
    "회복",
    "근비대",
    "mTORC1"
   ],
   "conclusions": [
    "운동 직후 15분 내 찬물 침수 (CWI)는 24~48시간 회복과 1시간 내 재투입이 필요한 연전·토너먼트에 도움이 된다 (Berjisian 2026, 15편 SRMA·고유 연구 161편).",
    "하지만 근비대 목표 블록에서는 직후 냉수 침수가 성장 신호를 깎을 수 있다. 근비대 SMD0.5 0.36 → 0.14 (Piñero 2024, 8개 연구 n=116).",
    "최대 근력은 전체 ES −0.23 (p=0.041) — 국소 (사지) −0.31, 전신 −0.08 (비유의). (Grgic 2022, n=170)"
   ],
   "bars": [
    {
     "title": "근비대 효과 크기 (SMD0.5) — 근력운동 단독 vs 직후 냉수 침수 병행",
     "unit": "SMD0.5",
     "note": "Piñero et al. (2024) · Sports Medicine · 8개 연구 n=116 · 차이 cSMD0.5 −0.22 [95% CrI −0.47, 0.04]",
     "items": [
      {
       "label": "근력운동 단독",
       "value": 0.36,
       "display": "0.36",
       "tone": "ink"
      },
      {
       "label": "직후 CWI 병행",
       "value": 0.14,
       "display": "0.14",
       "tone": "coral"
      }
     ]
    },
    {
     "title": "최대 근력 감소 크기 |ES| — 침수 부위별",
     "unit": "ES",
     "note": "Grgic (2022) · Scand J Med Sci Sports · n=170 · 막대가 클수록 근력 증가가 덜했다. 전신 침수는 통계적으로 유의하지 않음",
     "items": [
      {
       "label": "전체 (p=0.041)",
       "value": 0.23,
       "display": "−0.23",
       "tone": "ink"
      },
      {
       "label": "국소 (사지) (p=0.041)",
       "value": 0.31,
       "display": "−0.31",
       "tone": "coral"
      },
      {
       "label": "전신 (어깨·목) (비유의)",
       "value": 0.08,
       "display": "−0.08",
       "tone": "muted"
      }
     ]
    }
   ],
   "limits": [
    "포함 연구 대부분이 4~8주 단기 프로토콜이고 20~26세 남성 표본에 쏠려 있음 (Berjisian 2026)",
    "근거 확실성 낮음~매우 낮음 (AMSTAR 2/GRADE 기준), Piñero 2024 그룹 차이의 95% 구간이 0을 포함",
    "Grgic 2022 전신 침수 효과는 통계적으로 유의하지 않았음",
    "회복·재활 목적의 임상 지침이 아니므로 기존 통증·부상·수술 병력이 있으면 전문가와 상의"
   ],
   "checklist": [
    "내일 경기·토너먼트·연전이면: 경기 후 24~48시간 회복용으로 전략적으로 사용하기",
    "근비대·최대 근력 목표 블록이면: 웨이트 직후 15분 내 찬물 욕조는 피하기",
    "팔다리만 담그는 국소 침수는 특히 조심하기 (ES −0.31)",
    "찬물 샤워는 짧게, 근성장 시기엔 운동 직후가 아니라 일과 끝이나 휴식일로 옮기기",
    "다음 날 근력·컨디션을 기록지에 남겨 내 회복에 맞는지 조정하기"
   ],
   "papers": [
    {
     "cite": "Piñero et al. (2024)",
     "journal": "Sports Medicine",
     "id": "PMC11235606",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11235606/"
    },
    {
     "cite": "Grgic (2022)",
     "journal": "Scandinavian Journal of Medicine & Science in Sports",
     "id": "PMID 35068365",
     "url": "https://pubmed.ncbi.nlm.nih.gov/35068365/"
    },
    {
     "cite": "Berjisian et al. (2026)",
     "journal": "15편 체계적 문헌고찰·메타분석(SRMA)",
     "id": "PMC13627639",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13627639/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 롱폼",
     "url": "https://www.youtube.com/watch?v=6U6jEam3bT4"
    },
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/itAy_rG9zh8"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/Dhk6eJ9CIL9/"
    }
   ]
  },
  {
   "id": "creatine",
   "category": "nutrition",
   "verdict": "reversal",
   "verdictNote": "DHT 상승 연구 1편이 퍼뜨린 불안 — 모발을 직접 측정한 2025 무작위 시험은 차이 없음",
   "title": "크레아틴 5g, 탈모 때문에 끊어야 할까?",
   "dek": "2009년 DHT +56% 연구 vs 2025년 12주 이중맹검 무작위 시험 — 모발 밀도·모낭 수·누적 두께까지 직접 측정",
   "date": "2026-12-31",
   "status": "published",
   "series": "EP 02",
   "formats": [
    "shorts"
   ],
   "paperCount": 2,
   "cover": "assets/img/covers/creatine.webp",
   "tags": [
    "크레아틴",
    "탈모",
    "DHT",
    "보충제",
    "무작위 시험"
   ],
   "conclusions": [
    "크레아틴 탈모설은 2009년 럭비 선수 연구 1편에서 시작됐다 — 로딩 7일 뒤 DHT +56%, 유지 14일 뒤 +40%였지만 실제 탈모·모발 밀도는 측정하지 않았다 (van der Merwe 2009).",
    "2025년 12주 이중맹검 무작위 시험 (5g/일)에서는 혈중 DHT·모발 밀도·모낭 수·누적 두께 모두 위약과 유의차가 없었다 (n=38, p 0.05 초과, Lak 2025).",
    "다만 12주 단기·18~40세 웨이트 남성 한정·탈모 가족력 미확인이라 장기 복용에 그대로 일반화하기는 이르다."
   ],
   "bars": [
    {
     "title": "크레아틴 로딩 후 DHT 변화율 (%) — 럭비 선수 대상",
     "unit": "%",
     "note": "van der Merwe et al. (2009) · Clin J Sport Med 19(5):399-404 · PMID 19741313 · P<0.001 · 모발 밀도·탈모는 미측정",
     "items": [
      {
       "label": "로딩 7일 뒤",
       "value": 56,
       "display": "+56%",
       "tone": "coral"
      },
      {
       "label": "유지 14일 뒤",
       "value": 40,
       "display": "+40%",
       "tone": "ink"
      }
     ]
    }
   ],
   "limits": [
    "12주 단기 연구 — 더 긴 복용 기간은 검증되지 않음",
    "18~40세 웨이트 남성 38명 (모발 지표는 1명 누락 시 37명) 한정",
    "탈모 가족력·기존 탈모 여부를 따로 나눠 보지 않음",
    "고용량 로딩 프로토콜은 이 시험에서 검증되지 않음"
   ],
   "checklist": [
    "연구에서 쓴 용량은 1일 5g 유지 용법 — 로딩은 별도 설계",
    "매일 같은 시간에 물이나 음료와 함께 먹고 기록 남기기",
    "복용 전후 3개월 단위로 머리 사진·가르마를 같은 조건에서 찍어 두기",
    "탈모 가족력이 뚜렷하면 12주 결과를 그대로 믿지 말고 전문가와 상의하기",
    "다른 보충제·약과 함께 먹을 때는 중복 성분 확인하기"
   ],
   "papers": [
    {
     "cite": "Lak et al. (2025)",
     "journal": "Journal of the International Society of Sports Nutrition",
     "id": "PMID 40265319 · PMC12020143",
     "url": "https://pubmed.ncbi.nlm.nih.gov/40265319/"
    },
    {
     "cite": "van der Merwe et al. (2009)",
     "journal": "Clinical Journal of Sport Medicine 19(5):399-404",
     "id": "PMID 19741313",
     "url": "https://pubmed.ncbi.nlm.nih.gov/19741313/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/Ly7dCIfXQ6g"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/Dhk9f8LgpN0/"
    }
   ]
  },
  {
   "id": "cardio-interference",
   "category": "technique",
   "verdict": "reversal",
   "verdictNote": "유산소를 같이 해도 근비대·최대 근력은 거의 그대로 — 줄어드는 건 폭발근력",
   "title": "유산소 같이 하면 근손실? 43편 메타분석 반전",
   "dek": "근비대 SMD −0.01, 최대 근력 −0.06 — 폭발근력만 −0.28. 3시간 이상 떼면 그 마저도 사라짐",
   "date": "2026-12-31",
   "status": "published",
   "series": "EP 03",
   "formats": [
    "shorts"
   ],
   "paperCount": 2,
   "cover": "assets/img/covers/cardio-interference.webp",
   "tags": [
    "유산소",
    "병행 훈련",
    "근손실",
    "폭발근력",
    "메타분석"
   ],
   "conclusions": [
    "43편 메타분석에서 유산소 병행은 근비대 (SMD −0.01, p=0.919)와 최대 근력 (SMD −0.06, p=0.446)에 유의한 차이가 없었다 (Schumann 2022).",
    "줄어든 건 폭발근력 (SMD −0.28, p=0.007) — 같은 세션에 몰아서 하면 더 뚜렷 (p=0.043), 3시간 이상 분리하면 유의하지 않았다.",
    "근섬유 15편 메타분석은 전체 SMD −0.23 (p=0.050)로 경계선 — 1형 섬유 + 달리기 병행에서만 −0.81이었고 사이클링은 음의 효과가 없었다 (Lundberg 2022)."
   ],
   "bars": [
    {
     "title": "유산소 병행으로 인한 차이 크기 |SMD| — 클수록 차이가 큼",
     "unit": "SMD",
     "note": "Schumann et al. (2022) · Sports Medicine 52(3):601-612 · 43편 · 막대가 클수록 병행 쪽 결과가 작음",
     "items": [
      {
       "label": "근비대 (p=0.919)",
       "value": 0.01,
       "display": "−0.01",
       "tone": "muted"
      },
      {
       "label": "최대 근력 (p=0.446)",
       "value": 0.06,
       "display": "−0.06",
       "tone": "ink"
      },
      {
       "label": "폭발근력 (p=0.007)",
       "value": 0.28,
       "display": "−0.28",
       "tone": "coral"
      }
     ]
    }
   ],
   "limits": [
    "두 메타분석 모두 포함 연구를 전부 무작위 대조 (RCT)로 규정하지 않았고 PEDro 질 평가를 사용",
    "본인 훈련량·회복·프로그램 구성에 따라 결과가 달라질 수 있음",
    "폭발근력 감소는 갑작스러운 최대 파워가 중요한 종목에 더 의미가 있음",
    "근섬유 데이터는 15편·총 300명 수준"
   ],
   "checklist": [
    "유산소와 웨이트가 둘 다 빡세면 3시간 이상 떼어서 하기",
    "폭발근력이 중요한 날 (점프·스프린트)은 유산소를 다른 날로 옮기기",
    "1형 섬유 손실이 걱정되면 달리기 대신 사이클링 고르기",
    "같은 세션에 넣어야 하면 웨이트 먼저, 유산소는 뒤에",
    "주간 총 훈련량과 수면·회복을 기록해 과부하인지 확인하기"
   ],
   "papers": [
    {
     "cite": "Schumann et al. (2022)",
     "journal": "Sports Medicine 52(3):601-612",
     "id": "PMC8891239",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8891239/"
    },
    {
     "cite": "Lundberg et al. (2022)",
     "journal": "Sports Medicine 52(10):2391-2403",
     "id": "PMC9474354",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9474354/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/4btrShlRev4"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/Dhk97LXucXD/"
    }
   ]
  },
  {
   "id": "static-stretch",
   "category": "recovery",
   "verdict": "partial",
   "verdictNote": "60초 이상·480초 초과에서 감소가 크고, 60초 미만·복합 운동에서는 유의차가 없음",
   "title": "운동 전 정적 스트레칭, 힘 빠진다? 83편 메타분석",
   "dek": "고립된 단일 근육 최대 근력 ES −0.21 — 60초 넘기지 말고, 뒤에 동적 워밍업을 더하면 된다",
   "date": "2026-12-31",
   "status": "published",
   "series": "EP 04",
   "formats": [
    "shorts"
   ],
   "paperCount": 1,
   "cover": "assets/img/covers/static-stretch.webp",
   "tags": [
    "정적 스트레칭",
    "워밍업",
    "동적 스트레칭",
    "근력",
    "점프"
   ],
   "conclusions": [
    "83편·2,012명·400개 이상 효과크기 메타분석에서 정적 스트레칭은 고립된 단일 근육 최대 근력을 ES −0.21 (p=0.003)로 작게 낮췄다 (Warneke & Lohmann 2024).",
    "한 부위 60초 이상은 ES −0.84 (p=0.004)로 감소가 컸고, 60초 미만은 ES −0.13 (p=0.20)으로 유의차가 없었다. 총량 480초 초과는 ES −0.46 (p=0.03).",
    "복합 운동 (점프·스프린트·투척)은 유의한 감소가 없었고 (ES 0.13, p=0.20), 성인 점프만 보면 ES 0.15 (p=0.006)로 오히려 소폭 긍정적이었다."
   ],
   "bars": [
    {
     "title": "정적 스트레칭 뒤 근력 효과 크기 |ES| — 클수록 감소가 큼",
     "unit": "ES",
     "note": "Warneke & Lohmann (2024) · Journal of Sport and Health Science 13(6):805-819 · 83편·2,012명 · 400개 이상 효과크기",
     "items": [
      {
       "label": "한 부위 60초 이상 (p=0.004)",
       "value": 0.84,
       "display": "−0.84",
       "tone": "coral"
      },
      {
       "label": "총량 480초 초과 (p=0.03)",
       "value": 0.46,
       "display": "−0.46",
       "tone": "coral"
      },
      {
       "label": "60초 미만 (p=0.20)",
       "value": 0.13,
       "display": "−0.13",
       "tone": "ink"
      },
      {
       "label": "복합 운동 (p=0.20)",
       "value": 0.13,
       "display": "+0.13",
       "tone": "muted"
      }
     ]
    }
   ],
   "limits": [
    "83편 중 56편이 비훈련자·생활체육 참가자이고 훈련자 대상은 18편뿐",
    "대부분 단일 근육의 힘을 측정 — 점프·스프린트·투척 데이터는 적음",
    "워밍업 전체 구성을 바꾼 연구가 아니라, 정적 스트레칭 직후의 힘을 본 연구",
    "정적 스트레칭 뒤 동적·활성화 워밍업을 더하면 근력 저하를 상쇄한다는 보고가 있음 (논문 Discussion에서 선행 연구 인용)"
   ],
   "checklist": [
    "단일 근육 최대 근력 테스트 직전엔 과도한 정적 스트레칭 피하기",
    "한 부위 60초 이상 정적으로 잡아 늘리지 않기",
    "정적 스트레칭을 했다면 바로 뒤에 동적·활성화 워밍업 더하기",
    "점프·스프린트 종목은 동적 워밍업 중심으로 구성하기",
    "워밍업에서 정적 스트레칭을 전면 금지할 근거는 부족 — 짧게, 필요한 부위만"
   ],
   "papers": [
    {
     "cite": "Warneke & Lohmann (2024)",
     "journal": "Journal of Sport and Health Science 13(6):805-819",
     "id": "PMC11336295",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11336295/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/6bFyHwbstEw"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/Dhk9uGVSQ7A/"
    }
   ]
  },
  {
   "id": "lengthened-partials",
   "category": "hypertrophy",
   "verdict": "equivalent",
   "verdictNote": "8주 직접 비교에서 이두 55% 지점 +1.8mm vs +1.8mm — 차이 없음",
   "title": "장근장 부분가동 vs 풀가동, 이두 근두께는 같았다",
   "dek": "숙련자 25명 8주·양팔 무작위 비교 — 핵심은 어느 쪽이든 이완된 위치를 강조하는 것",
   "date": "2026-12-31",
   "status": "published",
   "series": "EP 05",
   "formats": [
    "shorts"
   ],
   "paperCount": 2,
   "cover": "assets/img/covers/lengthened-partials.webp",
   "tags": [
    "장근장 부분가동",
    "풀가동",
    "가동범위",
    "부분반복",
    "근비대",
    "초음파"
   ],
   "conclusions": [
    "숙련자 25명의 양팔을 무작위로 나눠 8주 비교 — 이두 55% 지점 근두께는 장근장 부분가동 (LPs) +1.8mm, 풀가동 (fROM) +1.8mm로 같았다 (Wolf 2025).",
    "그룹 차이는 이두 45% −0.23mm·55% −0.08mm, 삼두 45% +0.40mm·55% +0.82mm로 모두 0을 포함해 '차이 없음'을 보통 수준으로 지지했다.",
    "11편 체계적 문헌고찰은 길어진 구간 (장근장 부분가동·풀가동)이 후기 부분가동보다 큰 근비대 (ES 0.20~0.90)를 보였다 (Kassiano 2023)."
   ],
   "bars": [
    {
     "title": "이두 근두께 8주 변화 (mm)",
     "unit": "mm",
     "note": "Wolf et al. (2025) · PeerJ 13:e18904 · Table 5 · 55% 지점 39.6→41.4 (LPs) vs 39.3→41.1 (fROM)",
     "items": [
      {
       "label": "55% 지점 · 장근장 부분가동",
       "value": 1.8,
       "display": "+1.8",
       "tone": "coral"
      },
      {
       "label": "55% 지점 · 풀가동",
       "value": 1.8,
       "display": "+1.8",
       "tone": "ink"
      },
      {
       "label": "45% 지점 · 장근장 부분가동",
       "value": 1.4,
       "display": "+1.4",
       "tone": "coral"
      },
      {
       "label": "45% 지점 · 풀가동",
       "value": 1.2,
       "display": "+1.2",
       "tone": "ink"
      }
     ]
    }
   ],
   "limits": [
    "최종 25명 (30명 등록·5명 탈락)·8주 단기",
    "이두·삼두 두 부위만 측정",
    "가동범위가 엄격하게 표준화되지 않음",
    "근력·지구력은 랫풀다운 단일 종목으로만 측정",
    "개인 내 반대 팔 비교라 상호학습·검사 순서 편향 가능"
   ],
   "checklist": [
    "어느 쪽을 골라도 이완 (늘어난) 위치를 강조하기",
    "가동범위 제한·통증이 있으면 장근장 부분가동 선택하기",
    "전 구간 기본기·최대 자극이 목표면 풀가동 선택하기",
    "매 세트 같은 지점에서 멈춰 가동범위를 표준화하기",
    "부분가동으로 갈아탈 때는 중량·반복을 기록해 비교하기"
   ],
   "papers": [
    {
     "cite": "Wolf et al. (2025)",
     "journal": "PeerJ 13:e18904",
     "id": "PMID 39959841 · PMC11829627",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11829627/"
    },
    {
     "cite": "Kassiano et al. (2023)",
     "journal": "Journal of Strength and Conditioning Research 37(5):1135-1144",
     "id": "PMID 36662126",
     "url": "https://pubmed.ncbi.nlm.nih.gov/36662126/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/WvDqp5YkZu4"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/Dhk97BpOxLi/"
    }
   ]
  },
  {
   "id": "rest-interval",
   "category": "technique",
   "verdict": "partial",
   "verdictNote": "60초 초과가 소폭 유리하지만 90초 초과의 추가 이득은 확인되지 않음",
   "title": "세트 사이 1분 휴식? 60초 넘기면 근성장이 유리합니다",
   "dek": "무작위 연구 9편 메타분석 — 최소 60초, 기본 90초~2분, 스쿼트·벤치는 2~3분",
   "date": "2026-12-31",
   "status": "published",
   "series": "EP 06",
   "formats": [
    "shorts"
   ],
   "paperCount": 4,
   "cover": "assets/img/covers/rest-interval.webp",
   "tags": [
    "세트 사이 휴식",
    "휴식 시간",
    "1분 휴식",
    "90초",
    "근비대",
    "메타분석"
   ],
   "conclusions": [
    "무작위 연구 9편·측정 19개 메타분석에서 60초 초과 휴식이 팔 (ES 0.13)·허벅지 (ES 0.17) 근성장에 소폭 유리했다 (Singer 2024).",
    "휴식 4구간별 근성장 효과 크기는 60초 이하 0.47 · 61~119초 0.65 · 120~179초 0.55 · 180초 이상 0.50 — 90초 초과의 추가 이득은 확인되지 않았다.",
    "숙련 남성 21명 8주 무작위 시험 (1분 vs 3분)에서는 3분 쪽이 스쿼트·벤치 1RM과 허벅지 앞쪽 근두께에서 유의하게 더 증가했다 (Schoenfeld 2016)."
   ],
   "bars": [
    {
     "title": "휴식 구간대별 근성장 효과 크기",
     "unit": "ES",
     "note": "Singer et al. (2024) · Front Sports Act Living 6:1429789 · 무작위 연구 9편·측정 19개·기간 5~10주",
     "items": [
      {
       "label": "60초 이하",
       "value": 0.47,
       "display": "0.47",
       "tone": "muted"
      },
      {
       "label": "61~119초",
       "value": 0.65,
       "display": "0.65",
       "tone": "coral"
      },
      {
       "label": "120~179초",
       "value": 0.55,
       "display": "0.55",
       "tone": "ink"
      },
      {
       "label": "180초 이상",
       "value": 0.5,
       "display": "0.50",
       "tone": "ink"
      }
     ]
    },
    {
     "title": "60초 vs 180초 10주 비교 — 허벅지 단면적 변화 (%)",
     "unit": "%",
     "note": "Longo et al. (2022) · J Strength Cond Res 36(6):1554-1559 (Singer 2024 리뷰 수록) · 세트 평균 반복 9.8회 vs 16.1회",
     "items": [
      {
       "label": "60초 휴식",
       "value": 6.8,
       "display": "+6.8%",
       "tone": "muted"
      },
      {
       "label": "180초 휴식",
       "value": 13.1,
       "display": "+13.1%",
       "tone": "coral"
      }
     ]
    }
   ],
   "limits": [
    "9편 중 6편이 비훈련자 — 훈련자 하위분석은 데이터가 부족",
    "기간이 5~10주로 짧아 장기 근거는 부족",
    "전신 체성분 (DXA·BIA 등) 측정 3편은 간접 지표",
    "Singer 2024 방법 품질 (SMART-LD) 평균 15/20점 (좋음 4·보통 4·나쁨 1)"
   ],
   "checklist": [
    "최소 60초는 쉬기",
    "기본값은 90초~2분으로 잡기",
    "스쿼트·벤치 같은 복합 운동은 2~3분 쉬기",
    "휴식이 길어져도 총 세트 수·중량·반복수는 그대로 챙기기",
    "휴대폰 타이머로 휴식을 고정해 세트마다 같은 조건 만들기"
   ],
   "papers": [
    {
     "cite": "Singer et al. (2024)",
     "journal": "Frontiers in Sports and Active Living 6:1429789",
     "id": "PMID 39205815 · PMC11349676",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11349676/"
    },
    {
     "cite": "Schoenfeld et al. (2016)",
     "journal": "Journal of Strength and Conditioning Research 30(7):1805-1812",
     "id": "PMID 26605807",
     "url": "https://pubmed.ncbi.nlm.nih.gov/26605807/"
    },
    {
     "cite": "Longo et al. (2022)",
     "journal": "Journal of Strength and Conditioning Research 36(6):1554-1559",
     "id": "Singer 2024 리뷰 수록",
     "url": ""
    },
    {
     "cite": "Grgic et al. (2018)",
     "journal": "Sports Medicine 48(1):137-151",
     "id": "PMID 28933024",
     "url": "https://pubmed.ncbi.nlm.nih.gov/28933024/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/hC8ERg5lw98"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/Dhm64AUqVpK/"
    }
   ]
  },
  {
   "id": "protein-30g",
   "category": "nutrition",
   "verdict": "reversal",
   "verdictNote": "30g 상한설은 4시간 추적 연구에서 왔고, 12시간 추적에서는 100g도 85% 이상이 쓰였다",
   "title": "단백질 한 끼 30g 넘으면 진짜 다 버려질까?",
   "dek": "12시간 추적 연구에서 100g도 산화 15% 미만 — 실전 공식은 0.4 g/kg × 4끼",
   "date": "2026-12-31",
   "status": "published",
   "series": "LF 02",
   "formats": [
    "longform"
   ],
   "paperCount": 4,
   "cover": "assets/img/covers/protein-30g.webp",
   "tags": [
    "단백질",
    "30g 상한",
    "근비대",
    "단백질 섭취량",
    "우유 단백질"
   ],
   "conclusions": [
    "12시간 추적 연구에서 우유 단백질 100g을 한 번에 먹여도 산화는 15% 미만, 85% 이상이 조직 단백질 합성에 이용됐다 (Trommelen 2023, n=36).",
    "골격근 편입은 25g 4.5g (18%) vs 100g 13g (13%), 근원섬유 합성은 100g이 25g보다 0~4시간 약 +20%·4~12시간 약 +40%였다.",
    "30g 상한설은 4시간 추적 연구 (Moore 2009·Witard 2014 — 20g 부근 포화)에서 왔지만, 실전 기본값은 0.4 g/kg × 최소 4끼 = 하루 최소 1.6 g/kg다."
   ],
   "bars": [
    {
     "title": "12시간 동안 골격근 단백질 편입량 (g)",
     "unit": "g",
     "note": "Trommelen et al. (2023) · Cell Reports Medicine 4(12):101324 · n=36 · 우유 단백질 0/25/100g · 편입 비율 25g 18% vs 100g 13%",
     "items": [
      {
       "label": "25g 한 번에",
       "value": 4.5,
       "display": "4.5 g",
       "tone": "ink"
      },
      {
       "label": "100g 한 번에",
       "value": 13,
       "display": "13 g",
       "tone": "coral"
      }
     ]
    }
   ],
   "limits": [
    "급성 1회·건강한 젊은 남성·전신 저항운동 직후·우유 단백질 (카제인 약 80%) 조건",
    "닭가슴살·유청은 소화 속도가 달라 그대로 확장할 수 없음",
    "100g 초과 용량은 시험되지 않았음",
    "100g이 장기 근비대에 더 좋다는 뜻이 아님"
   ],
   "checklist": [
    "끼니당 0.4 g/kg로 계산하기 — 70kg 28g · 85kg 34g · 105kg 42g",
    "하루 최소 1.6 g/kg, 상위 목표는 2.2 g/kg으로 잡기",
    "하루 최소 4끼로 나눠 먹기 (0.4 g/kg × 4끼 = 1.6 g/kg)",
    "한 끼에 몰아 먹어도 버려진다고 걱정하지 않기 — 단 총량이 우선",
    "체중이 바뀌면 한 끼 단백질 양도 다시 계산하기"
   ],
   "papers": [
    {
     "cite": "Trommelen et al. (2023)",
     "journal": "Cell Reports Medicine 4(12):101324",
     "id": "PMID 38118410 · PMC10772463",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10772463/"
    },
    {
     "cite": "Schoenfeld & Aragon (2018)",
     "journal": "Journal of the International Society of Sports Nutrition 15:10",
     "id": "PMID 29497353 · PMC5828430",
     "url": "https://pubmed.ncbi.nlm.nih.gov/29497353/"
    },
    {
     "cite": "Moore et al. (2009)",
     "journal": "American Journal of Clinical Nutrition 89(1):161-168",
     "id": "PMID 19056590",
     "url": "https://pubmed.ncbi.nlm.nih.gov/19056590/"
    },
    {
     "cite": "Witard et al. (2014)",
     "journal": "American Journal of Clinical Nutrition 99(1):86-95",
     "id": "PMID 24257722",
     "url": "https://pubmed.ncbi.nlm.nih.gov/24257722/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 롱폼",
     "url": "https://www.youtube.com/watch?v=LeL_mHm8vsY"
    },
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/1ZNaJc_iB4I"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/DhljWPCzWGh/"
    },
    {
     "platform": "Instagram 카드뉴스",
     "url": "https://www.instagram.com/p/Dhlj8cFm630/"
    }
   ]
  },
  {
   "id": "rir-failure",
   "category": "hypertrophy",
   "verdict": "equivalent",
   "verdictNote": "같은 사람의 양쪽 다리 8주 비교에서 FAIL 0.181cm vs 1~2 RIR 0.182cm — 사실상 동일",
   "title": "탈진까지 하면 진짜 더 클까? RIR 0 vs 2",
   "dek": "매 세트 실패는 필요 없다 — RIR(실패까지 남은 반복) 1~2에서 멈춰도 충분, 실패는 저중량 고반복이나 마지막 한두 세트에만 쓰는 카드",
   "date": "2026-12-31",
   "status": "published",
   "series": "LF 03",
   "formats": [
    "longform"
   ],
   "paperCount": 8,
   "cover": "assets/img/covers/rir-failure.webp",
   "tags": [
    "RIR",
    "실패 지점",
    "탈진",
    "근비대",
    "근력",
    "고중량",
    "저중량"
   ],
   "conclusions": [
    "18명의 좌우 다리를 8주 직접 비교한 결과 실패 (FAIL) +0.181cm (6.96%) vs 1~2 RIR +0.182cm (6.98%)로 사실상 같았다 (Refalo 2024).",
    "메타분석에서 세트 실패 vs 비실패 근비대 효과 크기는 0.19 (0.00~0.37)로 미미했고, 순간 실패만 보면 0.12로 유의차가 없었다.",
    "단, 30% 1RM 저부하는 실패 +7.8% vs 비실패 +2.8%로 차이가 났고, 80% 1RM은 +8.1% vs +7.7%로 차이가 없었다 (Lasevicius 2022)."
   ],
   "bars": [
    {
     "title": "8주 후 대퇴사두근 두께 변화 (cm)",
     "unit": "cm",
     "note": "Refalo et al. (2024) · J Sports Sci 42(1):85-101 · 18명·8주·좌우 다리 무작위 비교",
     "items": [
      {
       "label": "실패까지 (FAIL)",
       "value": 0.181,
       "display": "+0.181 (6.96%)",
       "tone": "coral"
      },
      {
       "label": "1~2 RIR 남김",
       "value": 0.182,
       "display": "+0.182 (6.98%)",
       "tone": "ink"
      }
     ]
    },
    {
     "title": "부하별 근비대 증가율 (%) — 실패 vs 비실패",
     "unit": "%",
     "note": "Lasevicius et al. (2022) · J Strength Cond Res 36(2):346-351 · 25명 · 30% 1RM에서만 차이, 80% 1RM은 차이 없음",
     "items": [
      {
       "label": "30% 1RM · 실패",
       "value": 7.8,
       "display": "+7.8%",
       "tone": "coral"
      },
      {
       "label": "30% 1RM · 비실패",
       "value": 2.8,
       "display": "+2.8%",
       "tone": "muted"
      },
      {
       "label": "80% 1RM · 실패",
       "value": 8.1,
       "display": "+8.1%",
       "tone": "ink"
      },
      {
       "label": "80% 1RM · 비실패",
       "value": 7.7,
       "display": "+7.7%",
       "tone": "ink"
      }
     ]
    }
   ],
   "limits": [
    "직접 비교 연구는 18명·8주 소규모",
    "메타회귀 (Robinson 2024, 55편)는 탐색적 분석",
    "실패까지 하면 거상 속도·반복 수 손실이 더 큼",
    "피로 비용은 속도 손실 40% 군에서만 반응 지연 증가·힘 발생률 감소 (Pareja-Blanco 2020)"
   ],
   "checklist": [
    "고중량 다관절 운동은 RIR 1~2에서 멈춰도 충분",
    "실패는 저중량 고반복이나 마지막 1~2세트에만 쓰기",
    "세트마다 실패했을 때 다음 세트 반복 수가 떨어지는지 기록하기",
    "같은 총 세트 수·볼륨은 그대로 유지하기",
    "RIR 1 증가당 근비대 기울기 −0.019 — 여유를 조금 남겨도 손해가 작음"
   ],
   "papers": [
    {
     "cite": "Refalo et al. (2024)",
     "journal": "Journal of Sports Sciences 42(1):85-101",
     "id": "PMID 38393985",
     "url": "https://pubmed.ncbi.nlm.nih.gov/38393985/"
    },
    {
     "cite": "Refalo et al. (2023)",
     "journal": "Sports Medicine 53(3):649-665",
     "id": "PMID 36334240 · PMC9935748",
     "url": "https://pubmed.ncbi.nlm.nih.gov/36334240/"
    },
    {
     "cite": "Robinson et al. (2024)",
     "journal": "Sports Medicine 54(9):2209-2231",
     "id": "PMID 38970765",
     "url": "https://pubmed.ncbi.nlm.nih.gov/38970765/"
    },
    {
     "cite": "Lasevicius et al. (2022)",
     "journal": "Journal of Strength and Conditioning Research 36(2):346-351",
     "id": "PMID 31895290",
     "url": "https://pubmed.ncbi.nlm.nih.gov/31895290/"
    },
    {
     "cite": "Grgic et al. (2022)",
     "journal": "Journal of Sport and Health Science 11(2):202-211",
     "id": "PMID 33497853 · PMC9068575",
     "url": "https://pubmed.ncbi.nlm.nih.gov/33497853/"
    },
    {
     "cite": "Pareja-Blanco et al. (2020)",
     "journal": "Medicine & Science in Sports & Exercise 52(8):1752-1762",
     "id": "PMID 32049887",
     "url": "https://pubmed.ncbi.nlm.nih.gov/32049887/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 롱폼",
     "url": "https://www.youtube.com/watch?v=QpD13mIBZ0M"
    },
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/6lOBZIwUtDk"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/DhnK9wVBLBz/"
    },
    {
     "platform": "Instagram 카드뉴스",
     "url": "https://www.instagram.com/p/DhnLyNjkRXO/"
    },
    {
     "platform": "YouTube 게시물",
     "url": "https://www.youtube.com/post/Ugkx0yV-l2NL-fxgktUCKkVrM-DFlrAYoc68"
    }
   ]
  },
  {
   "id": "squat-knee",
   "category": "technique",
   "verdict": "reversal",
   "verdictNote": "무릎을 막아도 부하는 사라지지 않고 허리·고관절로 옮겨간다 — 단 항상 그런 것은 아니다",
   "title": "무릎이 발끝 넘으면 큰일? 스쿼트 무릎 vs 허리 토크",
   "dek": "무릎을 막았더니 고관절 토크 28.2 → 302.7 N·m — 논문 11편 팩트체크",
   "date": "2026-12-31",
   "status": "published",
   "series": "LF 04",
   "formats": [
    "longform"
   ],
   "paperCount": 11,
   "cover": "assets/img/covers/squat-knee.webp",
   "tags": [
    "스쿼트",
    "무릎",
    "발끝",
    "고관절",
    "토크",
    "자세",
    "대퇴골"
   ],
   "conclusions": [
    "무릎을 발끝 앞으로 못 나가게 막으면 부담이 사라진 게 아니라 허리·고관절로 옮겨간다 — 고관절 토크 28.2 → 302.7 N·m, 무릎 토크 150.1 → 117.3 N·m (Fry 2003).",
    "단, 80% 1RM 풀 스쿼트 9명 연구에서는 고관절 신전근 모멘트 차이가 없었다 (P=0.14) — 항상 그런 것은 아니다 (Chiu 2017).",
    "깊은 스쿼트가 무릎 연골을 망가뜨린다는 우려는 근거가 약하다 — 다만 깊이·부하가 커지면 무릎 앞쪽 부하가 커지고, 발목 가동성·대퇴골 길이 같은 개인차가 자세를 바꾼다."
   ],
   "bars": [
    {
     "title": "고관절 (hip) 토크 — 비제한 vs 제한 스쿼트 (N·m)",
     "unit": "N·m",
     "note": "Fry, Smith & Schilling (2003) · J Strength Cond Res 17(4):629-633 · 경험 남성 7명 · 체중 부하 평행 스쿼트",
     "items": [
      {
       "label": "비제한 (무릎이 발끝을 지나가도록)",
       "value": 28.2,
       "display": "28.2 N·m",
       "tone": "ink"
      },
      {
       "label": "제한 (무릎을 발끝 앞으로 막음)",
       "value": 302.7,
       "display": "302.7 N·m",
       "tone": "coral"
      }
     ]
    },
    {
     "title": "최저점 최대 무릎 굴곡각 (도)",
     "unit": "°",
     "note": "Lorenzetti et al. (2012) · J Strength Cond Res 26(10):2829-2836 · 참가자 20명 · 0·¼·½ 체중 부하",
     "items": [
      {
       "label": "제한 스쿼트",
       "value": 86,
       "display": "약 86°",
       "tone": "ink"
      },
      {
       "label": "비제한 스쿼트",
       "value": 106,
       "display": "약 106°",
       "tone": "coral"
      }
     ]
    }
   ],
   "limits": [
    "Fry 2003은 표본 7명·체중 부하 1조건·정적 토크 계산 — 고중량 일반화 주의",
    "일부 수치는 초록 수준에서만 확인됨 (전문 전체 확인 아님)",
    "Cooke 2019 대퇴골 길이와 반복 수는 약한 상관 (r=−0.265, P=0.019)·다변량 R=0.200으로 설명력이 낮음",
    "부상 발생률을 추적한 연구가 아니라 운동역학 연구 — 통증이 있으면 전문가와 상의"
   ],
   "checklist": [
    "무릎이 발끝을 살짝 넘어가는 자연스러운 궤적 허용하기",
    "무릎을 억지로 막지 않기",
    "상체가 과하게 숙여지지 않게 하기",
    "깊이·부하·스탠스는 개인 가동성에 맞춰 단계적으로 올리기",
    "통증 없는 범위 안에서 조절하기"
   ],
   "papers": [
    {
     "cite": "Fry, Smith & Schilling (2003)",
     "journal": "Journal of Strength and Conditioning Research 17(4):629-633",
     "id": "PMID 14636100",
     "url": "https://pubmed.ncbi.nlm.nih.gov/14636100/"
    },
    {
     "cite": "Lorenzetti et al. (2012)",
     "journal": "Journal of Strength and Conditioning Research 26(10):2829-2836",
     "id": "PMID 22801421",
     "url": "https://pubmed.ncbi.nlm.nih.gov/22801421/"
    },
    {
     "cite": "List et al. (2013)",
     "journal": "Journal of Strength and Conditioning Research 27(6):1529-1538",
     "id": "PMID 22990570",
     "url": "https://pubmed.ncbi.nlm.nih.gov/22990570/"
    },
    {
     "cite": "Hartmann, Wirth & Klusemann (2013)",
     "journal": "Sports Medicine 43(10):993-1008",
     "id": "PMID 23821469",
     "url": "https://pubmed.ncbi.nlm.nih.gov/23821469/"
    },
    {
     "cite": "Chiu, vonGaza & Jean (2017)",
     "journal": "Journal of Sports Sciences 35(1):35-43",
     "id": "PMID 26930422",
     "url": "https://pubmed.ncbi.nlm.nih.gov/26930422/"
    },
    {
     "cite": "Zavala et al. (2021)",
     "journal": "European Journal of Sport Science 21(7):976-984",
     "id": "PMID 32781938",
     "url": "https://pubmed.ncbi.nlm.nih.gov/32781938/"
    },
    {
     "cite": "Kim et al. (2015)",
     "journal": "Journal of Human Kinetics 45:59-69",
     "id": "PMID 25964810 · PMC4415844",
     "url": "https://pubmed.ncbi.nlm.nih.gov/25964810/"
    },
    {
     "cite": "Cooke et al. (2019)",
     "journal": "Journal of Strength and Conditioning Research 33(3):890-895",
     "id": "PMID 30640306",
     "url": "https://pubmed.ncbi.nlm.nih.gov/30640306/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 롱폼",
     "url": "https://www.youtube.com/watch?v=xdZwqBvIIsA"
    },
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/csDtF8JAJJ0"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/DhnrlP7B5VA/"
    },
    {
     "platform": "Instagram 카드뉴스",
     "url": "https://www.instagram.com/p/Dhnr3hREVr3/"
    },
    {
     "platform": "YouTube 게시물",
     "url": "https://www.youtube.com/post/UgkxfHXJwbzBY4P6dSB_uw95E8i47aSrWBsP"
    }
   ]
  },
  {
   "id": "pilot-e",
   "category": "technique",
   "verdict": "reversal",
   "verdictNote": "30초 휴식은 부족 — 3분 휴식이 1RM·근두께에 유리, 90초 초과의 추가 이득은 뚜렷하지 않음",
   "title": "세트 사이 휴식, 30초? 3분? 정답은 3분입니다",
   "dek": "3초 퀴즈로 푸는 휴식 시간 — 숙련자 21명 8주 · 60초 vs 180초 10주 · 9편 메타분석",
   "date": "2027-01-01",
   "status": "published",
   "series": "PILOT E · 3초 퀴즈",
   "formats": [
    "quiz"
   ],
   "paperCount": 3,
   "cover": "assets/img/covers/pilot-e.webp",
   "tags": [
    "세트 사이 휴식",
    "휴식 시간",
    "3초 퀴즈",
    "30초 vs 3분",
    "근비대",
    "메타분석"
   ],
   "conclusions": [
    "숙련 남성 21명을 8주간 1분·3분 휴식으로 나눈 무작위 시험에서 3분 쪽은 스쿼트·벤치 1RM과 허벅지 앞쪽 근두께가 유의하게 더 증가했다 (Schoenfeld 2016).",
    "60초 vs 180초 10주 연구에서는 허벅지 단면적이 6.8% vs 13.1%, 세트 평균 반복은 9.8회 vs 16.1회였다 (Longo 2022).",
    "무작위 연구 9편 메타분석은 60초 초과 휴식이 근비대에 소폭 유리하다고 봤지만, 90초를 넘는 추가 이득은 뚜렷하지 않았다 (Singer 2024)."
   ],
   "bars": [
    {
     "title": "60초 vs 180초 10주 비교 — 허벅지 단면적 변화 (%)",
     "unit": "%",
     "note": "Longo et al. (2022) · J Strength Cond Res 36(6):1554-1559 (Singer 2024 리뷰 수록) · 세트 평균 반복 9.8회 vs 16.1회",
     "items": [
      {
       "label": "60초 휴식",
       "value": 6.8,
       "display": "+6.8%",
       "tone": "muted"
      },
      {
       "label": "180초 휴식",
       "value": 13.1,
       "display": "+13.1%",
       "tone": "coral"
      }
     ]
    },
    {
     "title": "휴식 구간대별 근성장 효과 크기",
     "unit": "ES",
     "note": "Singer et al. (2024) · Front Sports Act Living 6:1429789 · 무작위 연구 9편·측정 19개·기간 5~10주",
     "items": [
      {
       "label": "60초 이하",
       "value": 0.47,
       "display": "0.47",
       "tone": "muted"
      },
      {
       "label": "61~119초",
       "value": 0.65,
       "display": "0.65",
       "tone": "coral"
      },
      {
       "label": "120~179초",
       "value": 0.55,
       "display": "0.55",
       "tone": "ink"
      },
      {
       "label": "180초 이상",
       "value": 0.5,
       "display": "0.50",
       "tone": "ink"
      }
     ]
    }
   ],
   "limits": [
    "9편 중 6편이 비훈련자 — 훈련자 하위분석은 데이터가 부족",
    "기간이 5~10주로 짧아 장기 근거는 부족",
    "전신 체성분 (DXA·BIA 등) 측정 3편은 간접 지표",
    "Singer 2024 방법 품질 (SMART-LD) 평균 15/20점 (좋음 4·보통 4·나쁨 1)"
   ],
   "checklist": [
    "30초 휴식은 세트 수행을 떨어뜨린다 — 최소 60초는 쉬기",
    "기본값은 90초~2분으로 잡기",
    "스쿼트·벤치 같은 복합 운동은 2~3분 쉬기",
    "휴식이 길어져도 총 세트 수·중량·반복수는 그대로 챙기기",
    "휴대폰 타이머로 휴식을 고정해 세트마다 같은 조건 만들기"
   ],
   "papers": [
    {
     "cite": "Schoenfeld et al. (2016)",
     "journal": "Journal of Strength and Conditioning Research 30(7):1805-1812",
     "id": "PMID 26605807",
     "url": "https://pubmed.ncbi.nlm.nih.gov/26605807/"
    },
    {
     "cite": "Longo et al. (2022)",
     "journal": "Journal of Strength and Conditioning Research 36(6):1554-1559",
     "id": "Singer 2024 리뷰 수록",
     "url": ""
    },
    {
     "cite": "Singer et al. (2024)",
     "journal": "Frontiers in Sports and Active Living 6:1429789",
     "id": "PMID 39205815 · PMC11349676",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11349676/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/w7e4W4QVWV8"
    }
   ]
  },
  {
   "id": "pilot-b",
   "category": "technique",
   "verdict": "reversal",
   "verdictNote": "벤치 12분 점거도, 휴식 30초도 오답 — 휴식은 90초~2분, 복합 운동은 2분 이상",
   "title": "벤치 12분 점거 vs 세트 간 30초, 둘 다 오답",
   "dek": "헬스장 오답 상황극 1인 2역 — 휴식은 세트가 끝난 뒤에 세는 90초~2분",
   "date": "2027-01-01",
   "status": "published",
   "series": "PILOT B · 상황극",
   "formats": [
    "skit"
   ],
   "paperCount": 3,
   "cover": "assets/img/covers/pilot-b.webp",
   "tags": [
    "헬스장 상황극",
    "벤치 점거",
    "세트 휴식",
    "휴식 시간",
    "근비대",
    "1인 2역"
   ],
   "conclusions": [
    "숙련 남성 21명 8주 무작위 시험에서 3분 휴식 쪽은 스쿼트·벤치 1RM과 허벅지 앞쪽 근두께가 유의하게 더 증가했다 (Schoenfeld 2016).",
    "60초 vs 180초 10주 연구에서는 허벅지 단면적이 6.8% vs 13.1%, 세트 평균 반복은 9.8회 vs 16.1회였다 (Longo 2022).",
    "9편 메타분석은 60초를 넘기면 근비대에 소폭 유리하지만 90초를 넘는 추가 이득은 뚜렷하지 않다고 봤다 (Singer 2024)."
   ],
   "bars": [
    {
     "title": "60초 vs 180초 10주 비교 — 허벅지 단면적 변화 (%)",
     "unit": "%",
     "note": "Longo et al. (2022) · J Strength Cond Res 36(6):1554-1559 (Singer 2024 리뷰 수록) · 세트 평균 반복 9.8회 vs 16.1회",
     "items": [
      {
       "label": "60초 휴식",
       "value": 6.8,
       "display": "+6.8%",
       "tone": "muted"
      },
      {
       "label": "180초 휴식",
       "value": 13.1,
       "display": "+13.1%",
       "tone": "coral"
      }
     ]
    },
    {
     "title": "휴식 구간대별 근성장 효과 크기",
     "unit": "ES",
     "note": "Singer et al. (2024) · Front Sports Act Living 6:1429789 · 무작위 연구 9편·측정 19개·기간 5~10주",
     "items": [
      {
       "label": "60초 이하",
       "value": 0.47,
       "display": "0.47",
       "tone": "muted"
      },
      {
       "label": "61~119초",
       "value": 0.65,
       "display": "0.65",
       "tone": "coral"
      },
      {
       "label": "120~179초",
       "value": 0.55,
       "display": "0.55",
       "tone": "ink"
      },
      {
       "label": "180초 이상",
       "value": 0.5,
       "display": "0.50",
       "tone": "ink"
      }
     ]
    }
   ],
   "limits": [
    "9편 중 6편이 비훈련자 — 훈련자 하위분석은 데이터가 부족",
    "기간이 5~10주로 짧아 장기 근거는 부족",
    "전신 체성분 (DXA·BIA 등) 측정 3편은 간접 지표",
    "Singer 2024 방법 품질 (SMART-LD) 평균 15/20점 (좋음 4·보통 4·나쁨 1)"
   ],
   "checklist": [
    "휴식은 90초~2분, 스쿼트·벤치는 2분 이상 쉬기",
    "벤치 위 휴식이 아니라 세트가 끝난 뒤부터 휴식 세기",
    "벤치를 오래 쓸 때는 남은 세트를 말하고 사이사이 양보하기",
    "휴식이 길어져도 총 세트 수·중량·반복수는 그대로 챙기기",
    "휴대폰 타이머로 휴식을 고정해 세트마다 같은 조건 만들기"
   ],
   "papers": [
    {
     "cite": "Schoenfeld et al. (2016)",
     "journal": "Journal of Strength and Conditioning Research 30(7):1805-1812",
     "id": "PMID 26605807",
     "url": "https://pubmed.ncbi.nlm.nih.gov/26605807/"
    },
    {
     "cite": "Longo et al. (2022)",
     "journal": "Journal of Strength and Conditioning Research 36(6):1554-1559",
     "id": "Singer 2024 리뷰 수록",
     "url": ""
    },
    {
     "cite": "Singer et al. (2024)",
     "journal": "Frontiers in Sports and Active Living 6:1429789",
     "id": "PMID 39205815 · PMC11349676",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11349676/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/EEHbEZ-Y7B0"
    }
   ]
  },
  {
   "id": "pilot-c",
   "category": "nutrition",
   "verdict": "reversal",
   "verdictNote": "땀으로 빠지는 건 물과 전해질 — 지방 10kg이 산화되면 8.4kg은 숨(CO₂)으로, 1.6kg은 물로 나간다",
   "title": "땀복 다이어트, 땀으로 지방이 빠진다? — 법정 '상식 vs 논문' 판결",
   "dek": "법정 판결형 — 땀복 착용 시 땀 0.56→0.89 L/h, 에너지 소비 차이는 약 +23 kcal",
   "date": "2027-01-01",
   "status": "published",
   "series": "PILOT C · 법정",
   "formats": [
    "court"
   ],
   "paperCount": 4,
   "cover": "assets/img/covers/pilot-c.webp",
   "tags": [
    "땀복 다이어트",
    "땀복",
    "사우나복",
    "체지방",
    "지방 산화",
    "다이어트 상식"
   ],
   "conclusions": [
    "에크린 땀은 대부분 물과 소금(나트륨·염소·칼륨)이다 — 지방(중성지방)은 땀으로 배출되지 않는다 (Baker & Wolfe 2020).",
    "상반신 땀복을 입고 30분 사이클링하면 땀은 0.56→0.89 L/h로 늘었지만, 심부 체온 상승률도 +1.3→+1.7 °C/h, 최고 심박수도 151→155 bpm으로 올랐다 (Willmott 2018).",
    "HIIT에서 땀복 착용 시 에너지 소비 차이는 약 +23 kcal — 저자들은 '체중 감량에 도움이 될 양은 아닐 수 있다'고 정리했다 (Matthews 2022). 지방 10 kg이 완전히 산화되면 8.4 kg은 숨(CO₂), 1.6 kg은 물로 빠지고 주 배출구는 폐다 (Meerman & Brown 2014)."
   ],
   "bars": [
    {
     "title": "상반신 땀복 착용 전 → 후 — 땀 분비량 (L/h)",
     "unit": "L/h",
     "note": "Willmott et al. (2018) · Temperature 5(2):162-174 · 훈련된 성인 10명 · 온대 22°C · 30분 사이클링 · 심부 체온 상승 +1.3→+1.7 °C/h · 최고 심박 151→155 bpm",
     "items": [
      {
       "label": "땀복 미착용",
       "value": 0.56,
       "display": "0.56 L/h",
       "tone": "muted"
      },
      {
       "label": "땀복 착용",
       "value": 0.89,
       "display": "0.89 L/h",
       "tone": "coral"
      }
     ]
    },
    {
     "title": "땀복 입고 HIIT — 에너지 소비 (kcal)",
     "unit": "kcal",
     "note": "Matthews et al. (2022) · J Strength Cond Res 36(9):2427-2433 · 성인 12명 · HIIT 1분×10회 85% PPO · 운동 후 123 vs 113 kcal (p=0.025) · 차이 약 +23 kcal",
     "items": [
      {
       "label": "운동 중 · 미착용",
       "value": 271,
       "display": "271 kcal",
       "tone": "muted"
      },
      {
       "label": "운동 중 · 땀복",
       "value": 285,
       "display": "285 kcal",
       "tone": "coral"
      },
      {
       "label": "운동 후 · 미착용",
       "value": 113,
       "display": "113 kcal",
       "tone": "muted"
      },
      {
       "label": "운동 후 · 땀복",
       "value": 123,
       "display": "123 kcal",
       "tone": "coral"
      }
     ]
    },
    {
     "title": "지방 10 kg이 완전히 산화되면 — 배출 경로 (kg)",
     "unit": "kg",
     "note": "Meerman & Brown (2014) · BMJ 349:g7257 · 지방 10 kg → CO₂ 8.4 kg(84%) + H₂O 1.6 kg(16%) · 주 배출 기관은 폐",
     "items": [
      {
       "label": "숨 (CO₂)",
       "value": 8.4,
       "display": "8.4 kg (84%)",
       "tone": "coral"
      },
      {
       "label": "물 (H₂O)",
       "value": 1.6,
       "display": "1.6 kg (16%)",
       "tone": "muted"
      }
     ]
    }
   ],
   "limits": [
    "Willmott 2018은 훈련된 성인 10명·30분 사이클링·상반신 땀복만 — 체성분·지방 변화는 측정하지 않았다",
    "Matthews 2022는 12명·급성 단회 연구 — 장기 체중·체지방 변화는 측정하지 않았다",
    "땀복 착용 후 60분간 지방 산화가 유의하게 증가(p=0.009)했다는 보고도 있어 '지방 산화가 전혀 안 늘어난다'고 단정하지 않는다",
    "땀복은 열 적응(heat acclimation) 훈련 자극으로 연구된 바 있다 — 다이어트 도구로는 오답, 열 적응용은 연구 중",
    "탈수는 운동 수행을 떨어뜨린다 — 어지럼·두통·메스꺼움이 있으면 즉시 운동을 멈추고 수분을 보충하기"
   ],
   "checklist": [
    "땀복으로 줄어든 체중은 물이다 — 수분을 마시면 돌아온다",
    "지방 감량은 에너지 균형과 총 활동량으로 계산하기",
    "땀복 입고 운동할 때는 체온·심박 부담이 커진다는 점 기억하기",
    "열 적응 훈련 용도라면 전문가 지도 아래 짧게, 수분·전해질을 함께 보충하기",
    "어지럼·두통·메스꺼움이 오면 바로 벗고 그늘에서 수분 보충하기"
   ],
   "papers": [
    {
     "cite": "Baker & Wolfe (2020)",
     "journal": "European Journal of Applied Physiology 120(4):719-752",
     "id": "PMID 32124007 · PMC7125257",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7125257/"
    },
    {
     "cite": "Willmott et al. (2018)",
     "journal": "Temperature (Austin) 5(2):162-174",
     "id": "PMID 30377634 · PMC6205027",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6205027/"
    },
    {
     "cite": "Matthews et al. (2022)",
     "journal": "Journal of Strength and Conditioning Research 36(9):2427-2433",
     "id": "PMID 33009353",
     "url": "https://pubmed.ncbi.nlm.nih.gov/33009353/"
    },
    {
     "cite": "Meerman & Brown (2014)",
     "journal": "BMJ 349:g7257",
     "id": "PMID 25516540",
     "url": "https://pubmed.ncbi.nlm.nih.gov/25516540/"
    }
   ],
   "links": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/watch?v=5d9DU1YY-oU"
    }
   ]
  },
  {
   "id": "pilot-d",
   "category": "nutrition",
   "verdict": "reversal",
   "verdictNote": "30분 골든타임의 출처를 따라가면 — 총 단백질량 보정 후 효과 크기 0.16 (P=0.18), 가장 강한 예측 변수는 총 단백질량",
   "title": "단백질 '30분 골든타임'은 어디서 왔나 — 가설→실험→메타분석",
   "dek": "에디토리얼 콜라주 다큐 — 2001년 노인 남성 13명에서 2013년 23편 525명까지",
   "date": "2027-01-01",
   "status": "published",
   "series": "PILOT D · 다큐",
   "formats": [
    "docu"
   ],
   "paperCount": 10,
   "cover": "assets/img/covers/pilot-d.webp",
   "tags": [
    "단백질 타이밍",
    "골든타임",
    "기회의 창",
    "단백질",
    "근비대",
    "운동 영양"
   ],
   "conclusions": [
    "2001년 노인 남성 13명 연구에서 운동 직후 10 g 군의 대퇴사두근 단면적은 54.6→58.3 cm²로 늘었지만 2시간 뒤 군은 유의한 증가가 없었다 — 30분 창의 출발점이다 (Esmarck 2001).",
    "단백질량을 맞춘 장기 시험들은 운동 직전·직후 차이를 못 냈다 — 경험자 21명 10주 직전 25 g vs 직후 25 g 모두 P>0.05 (Schoenfeld 2017), 남성 33명 10주도 차이 없음 (Hoffman 2009).",
    "23편 525명 메타분석에서 단순 통합 효과 크기 0.24(P=0.02)가 총 단백질량 보정 후 0.16(P=0.18)으로 줄었다 — 가장 강한 예측 변수는 총 단백질량(P=0.004)이었다 (Schoenfeld 2013)."
   ],
   "bars": [
    {
     "title": "단백질 타이밍 효과 크기 — 총 단백질량 보정 전 vs 후",
     "unit": "ES",
     "note": "Schoenfeld et al. (2013) · J Int Soc Sports Nutr 10:53 · 근비대 23편·525명 · 보정 후 P=0.18 (유의하지 않음)",
     "items": [
      {
       "label": "단순 통합 (P=0.02)",
       "value": 0.24,
       "display": "0.24",
       "tone": "ink"
      },
      {
       "label": "총 단백질량 보정 (P=0.18)",
       "value": 0.16,
       "display": "0.16",
       "tone": "coral"
      }
     ]
    },
    {
     "title": "10주 시험 — 운동 직전 vs 직후 25 g, 1RM 변화 (%)",
     "unit": "%",
     "note": "Schoenfeld et al. (2017) · PeerJ 5:e2825 · 경험자 21명 · 모든 측정에서 군 간 차이 없음 (P>0.05)",
     "items": [
      {
       "label": "스쿼트 1RM · 직전",
       "value": 3.7,
       "display": "+3.7%",
       "tone": "muted"
      },
      {
       "label": "스쿼트 1RM · 직후",
       "value": 4.9,
       "display": "+4.9%",
       "tone": "ink"
      },
      {
       "label": "벤치 1RM · 직전",
       "value": 2.4,
       "display": "+2.4%",
       "tone": "muted"
      },
      {
       "label": "벤치 1RM · 직후",
       "value": 3.3,
       "display": "+3.3%",
       "tone": "ink"
      }
     ]
    }
   ],
   "limits": [
    "30분 창의 근거로 인용되는 초기 연구들은 표본이 작다 (Esmarck 2001 노인 남성 13명)",
    "Cribb & Hayes 2006 보충제에는 웨이 40 g과 함께 포도당 43 g·크레아틴 7 g이 섞여 단백질 타이밍만 분리할 수 없다",
    "Schoenfeld 2017 참가자들은 의도와 달리 열량 적자 상태였다",
    "메타분석은 '타이밍 효과가 0'을 증명한 것이 아니라, 총량을 넘는 이득이 확인되지 않았다는 뜻",
    "운동 직후 30분을 놓쳐도 근육이 단백질에 민감해지는 시간은 최소 24시간까지 이어진다 (Burd 2011)"
   ],
   "checklist": [
    "하루 1.6~2.0 g/kg 먼저 맞추기",
    "한 끼 20~40 g으로 나누기",
    "3~4시간 간격으로 먹기 — 큰 혼합식은 5~6시간까지 허용",
    "운동 직후 30분 안에 못 먹어도 불안해하지 않기",
    "운동 전후 3~4시간 안에 단백질 식사가 들어가면 충분"
   ],
   "papers": [
    {
     "cite": "Esmarck et al. (2001)",
     "journal": "Journal of Physiology 535(Pt 1):301-311",
     "id": "PMID 11507179",
     "url": "https://pubmed.ncbi.nlm.nih.gov/11507179/"
    },
    {
     "cite": "Cribb & Hayes (2006)",
     "journal": "Medicine & Science in Sports & Exercise 38(11):1918-1925",
     "id": "PMID 17095924",
     "url": "https://pubmed.ncbi.nlm.nih.gov/17095924/"
    },
    {
     "cite": "Schoenfeld et al. (2017)",
     "journal": "PeerJ 5:e2825",
     "id": "PMID 28070459",
     "url": "https://pubmed.ncbi.nlm.nih.gov/28070459/"
    },
    {
     "cite": "Hoffman et al. (2009)",
     "journal": "International Journal of Sport Nutrition and Exercise Metabolism 19(2):172-185",
     "id": "PMID 19478342",
     "url": "https://pubmed.ncbi.nlm.nih.gov/19478342/"
    },
    {
     "cite": "Burd et al. (2011)",
     "journal": "Journal of Nutrition 141(4):568-573",
     "id": "PMID 21289204",
     "url": "https://pubmed.ncbi.nlm.nih.gov/21289204/"
    },
    {
     "cite": "Schoenfeld, Aragon & Krieger (2013)",
     "journal": "Journal of the International Society of Sports Nutrition 10:53",
     "id": "PMID 24299050",
     "url": "https://pubmed.ncbi.nlm.nih.gov/24299050/"
    },
    {
     "cite": "Wirth et al. (2020)",
     "journal": "Journal of Nutrition 150(6):1443-1460",
     "id": "PMID 32232404",
     "url": "https://pubmed.ncbi.nlm.nih.gov/32232404/"
    },
    {
     "cite": "Morton et al. (2018)",
     "journal": "British Journal of Sports Medicine 52(6):376-384",
     "id": "PMID 28698222",
     "url": "https://pubmed.ncbi.nlm.nih.gov/28698222/"
    },
    {
     "cite": "Kerksick et al. (2018)",
     "journal": "Journal of the International Society of Sports Nutrition 15:38",
     "id": "PMID 30068354",
     "url": "https://pubmed.ncbi.nlm.nih.gov/30068354/"
    },
    {
     "cite": "Aragon & Schoenfeld (2013)",
     "journal": "Journal of the International Society of Sports Nutrition 10:5",
     "id": "PMID 23360586",
     "url": "https://pubmed.ncbi.nlm.nih.gov/23360586/"
    }
   ],
   "links": [
    {
     "platform": "YouTube",
     "url": "https://www.youtube.com/watch?v=vbTbWsQCygs"
    }
   ]
  },
  {
   "id": "caffeine",
   "category": "nutrition",
   "verdict": "partial",
   "verdictNote": "카페인은 근력·근지구력에 효과 — 단 3~6 mg/kg · 운동 60분 전이 표준이고 9 mg/kg은 부작용 15~62%로 이득이 없다",
   "title": "카페인은 운동 60분 전? 15분 vs 60분, 3~6 mg/kg의 진실",
   "dek": "ISSN 입장문 + 메타분석 3편 — 60분 전 3~6 mg/kg, 최소 유효량 2 mg/kg, 9 mg/kg은 부작용만",
   "date": "2027-01-01",
   "status": "scheduled",
   "scheduledFor": "2027-01-02 17:25 KST",
   "series": "EP 07",
   "formats": [
    "shorts"
   ],
   "paperCount": 5,
   "cover": "assets/img/covers/caffeine.webp",
   "tags": [
    "카페인",
    "프리워크아웃",
    "카페인 타이밍",
    "근력",
    "근지구력",
    "1RM",
    "커피"
   ],
   "conclusions": [
    "ISSN 2021 입장문은 카페인을 체중 1 kg당 3~6 mg, 운동 60분 전에 먹는 것이 가장 흔한 방식이라고 정리했다 — 섭취 60분 뒤 혈중 카페인이 최고 수준에 가깝다 (Guest 2021).",
    "1RM 근력 메타분석 10편(149명)에서 효과 크기 SMD 0.20, 수직 점프 파워 10편(145명) 0.17 — 상체 0.21은 유의, 하체 0.15는 유의하지 않았다 (Grgic 2018).",
    "0.9~2 mg/kg 저용량도 근력 0.17·근지구력 0.21·평균 속도 0.56의 효과를 냈다 (Grgic 2022). 반대로 9 mg/kg은 부작용 빈도가 15~62%로 급증해 추가 이득 없이 위험만 키운다 (Pallarés 2013)."
   ],
   "bars": [
    {
     "title": "카페인 근력·파워 효과 크기 (SMD) — Grgic 2018 메타분석",
     "unit": "SMD",
     "note": "Grgic et al. (2018) · J Int Soc Sports Nutr 15:11 · PMC5839013 · 근력 10편 149명 · 점프 파워 10편 145명 · 커피 제외, 캡슐·액상·겔 기준",
     "items": [
      {
       "label": "상체 근력 (p=0.026)",
       "value": 0.21,
       "display": "0.21",
       "tone": "coral"
      },
      {
       "label": "1RM 근력 전체 (p=0.023)",
       "value": 0.2,
       "display": "0.20",
       "tone": "ink"
      },
      {
       "label": "수직 점프 파워 (p=0.047)",
       "value": 0.17,
       "display": "0.17",
       "tone": "ink"
      },
      {
       "label": "하체 근력 (p=0.147, 유의 X)",
       "value": 0.15,
       "display": "0.15",
       "tone": "muted"
      }
     ]
    },
    {
     "title": "70 kg 기준 카페인 용량 환산 (mg)",
     "unit": "mg",
     "note": "Guest 2021 ISSN · Grgic 2022 · Pallarés 2013 · 아메리카노 1잔(8 fl oz·237 mL) 약 95 mg 기준 · 9 mg/kg은 부작용 15~62%",
     "items": [
      {
       "label": "최소 유효량 · 2 mg/kg",
       "value": 140,
       "display": "140 mg · 1.5잔",
       "tone": "muted"
      },
      {
       "label": "표준 하한 · 3 mg/kg",
       "value": 210,
       "display": "210 mg · 2.2잔",
       "tone": "coral"
      },
      {
       "label": "표준 상한 · 6 mg/kg",
       "value": 420,
       "display": "420 mg · 4.4잔",
       "tone": "coral"
      },
      {
       "label": "상한 주의 · 9 mg/kg",
       "value": 630,
       "display": "630 mg · 6.6잔",
       "tone": "muted"
      }
     ]
    }
   ],
   "limits": [
    "Grgic 2018은 청소년·청년(18~39세)만 대상이고, 하체 근력은 유의하지 않았다",
    "Grgic 2018 메타분석은 커피를 제외했다 — 캡슐·액상·겔 기준",
    "Grgic 2022 저용량 메타분석은 초록에서 확인한 수치다",
    "커피 1잔의 카페인은 원두·추출 방식에 따라 달라진다 — 늦은 저녁 운동이면 수면 방해·불안감에 주의",
    "개인차(유전·습관적 섭취량)가 크다 — ISSN 입장문도 이를 명시한다"
   ],
   "checklist": [
    "체중 1 kg당 3~6 mg을 운동 60분 전에 먹기 — 70 kg이면 210~420 mg",
    "아메리카노 1잔(237 mL)을 약 95 mg으로 보고 2~4잔 환산하기",
    "첫 시도는 낮은 양부터 — 2 mg/kg(커피 1~2잔 분량)로도 효과",
    "9 mg/kg 같은 고용량은 피하기 — 부작용 빈도 15~62%",
    "늦은 저녁 운동이면 양을 줄이거나 빼기 — 수면 방해·불안감 주의"
   ],
   "papers": [
    {
     "cite": "Guest et al. (2021)",
     "journal": "Journal of the International Society of Sports Nutrition 18(1):1",
     "id": "PMID 33388079 · PMC7777221",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7777221/"
    },
    {
     "cite": "Grgic et al. (2018)",
     "journal": "Journal of the International Society of Sports Nutrition 15:11",
     "id": "PMID 29527137 · PMC5839013",
     "url": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5839013/"
    },
    {
     "cite": "Grgic (2022)",
     "journal": "Nutrition 97:111604",
     "id": "PMID 35203046",
     "url": "https://pubmed.ncbi.nlm.nih.gov/35203046/"
    },
    {
     "cite": "Pallarés et al. (2013)",
     "journal": "Medicine & Science in Sports & Exercise 45(11):2184-2192",
     "id": "PMID 23669879",
     "url": "https://pubmed.ncbi.nlm.nih.gov/23669879/"
    },
    {
     "cite": "Grgic et al. (2020)",
     "journal": "British Journal of Sports Medicine 54(11):681-688",
     "id": "PMID 30926628",
     "url": "https://pubmed.ncbi.nlm.nih.gov/30926628/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 쇼츠",
     "url": "",
     "status": "공개 예정"
    },
    {
     "platform": "Instagram 릴스",
     "url": "",
     "status": "공개 예정"
    },
    {
     "platform": "Instagram 카드뉴스",
     "url": "",
     "status": "공개 예정"
    },
    {
     "platform": "YouTube 게시물",
     "url": "",
     "status": "공개 예정"
    }
   ]
  },
  {
   "id": "fasted-cardio",
   "category": "nutrition",
   "verdict": "partial",
   "verdictNote": "운동 중 지방 산화는 공복이 우세하지만 4주 체지방 감량은 총 에너지 균형이 결정",
   "title": "공복에 뛰면 지방 두 배? 24시간 연소 456→717 kcal",
   "dek": "아침 공복에서만 24시간 지방 산화가 늘었다 — 그런데 4주 체지방은 공복·식후 차이가 없었다",
   "date": "2027-01-01",
   "status": "published",
   "series": "LF 05",
   "formats": [
    "longform"
   ],
   "paperCount": 16,
   "cover": "assets/img/covers/fasted-cardio.webp",
   "tags": [
    "공복 유산소",
    "유산소",
    "지방 연소",
    "지방 감량",
    "공복 운동"
   ],
   "conclusions": [
    "운동 중 지방 산화는 공복이 우세 — 27편·273명 메타분석에서 공복이 3.08 g 더 태웠고 (Vieira 2016), 포도당 0.8 g/kg을 1시간 전에 먹이면 6.1 → 3.1 µmol/kg/min로 반토막 났다 (Horowitz 1997).",
    "24시간 지방 산화는 '아침 공복'에서만 늘었다 — 대조 456 · 아침 공복 717 · 점심 후 446 · 저녁 후 432 kcal/day (Iwayama 2015, 남성 10명).",
    "4주 체지방 감량은 차이가 없었다 — 여성 20명 무작위에서 체지방 공복 16.5→15.4 kg vs 식후 15.7→15.0 kg (Schoenfeld 2014). 결국 총 에너지 균형이 결정한다."
   ],
   "bars": [
    {
     "title": "24시간 지방 산화 (kcal/day) — 같은 60분, 다른 타이밍",
     "unit": "kcal/day",
     "note": "Iwayama et al. (2015) · EBioMedicine 2(12):2003-2009 · 남성 10명·에너지 균형 · 아침 공복에서만 증가",
     "items": [
      {
       "label": "대조 (운동 없음)",
       "value": 456,
       "display": "456 kcal",
       "tone": "muted"
      },
      {
       "label": "아침 공복 운동",
       "value": 717,
       "display": "717 kcal",
       "tone": "coral"
      },
      {
       "label": "점심 후 운동",
       "value": 446,
       "display": "446 kcal",
       "tone": "ink"
      },
      {
       "label": "저녁 후 운동",
       "value": 432,
       "display": "432 kcal",
       "tone": "ink"
      }
     ]
    },
    {
     "title": "운동 중 지방 산화 — 공복 vs 포도당 섭취 (µmol/kg/min)",
     "unit": "µmol/kg/min",
     "note": "Horowitz et al. (1997) · Am J Physiol 273(4 Pt 1):E768-E775 · 포도당 0.8 g/kg을 운동 1시간 전 섭취",
     "items": [
      {
       "label": "공복",
       "value": 6.1,
       "display": "6.1",
       "tone": "coral"
      },
      {
       "label": "포도당 섭취 후",
       "value": 3.1,
       "display": "3.1",
       "tone": "ink"
      }
     ]
    }
   ],
   "limits": [
    "Iwayama 2015 표본은 남성 10명·단기 대사챔버 연구",
    "4주·6주 체지방 결과는 총 에너지 균형과 식단의 영향을 크게 받음",
    "운동 후 식사 없는 공복 운동은 24시간 섭취 −2,095 kJ이지만 배고픔 +23 mm·에너지 소비 −0.67 kJ/min (Frampton 2022)",
    "6주 과식 고지방 식이에서 공복 훈련군의 차이는 감량이 아니라 대사 적응의 차이 — 정상 식이에 그대로 적용하기 어려움"
   ],
   "checklist": [
    "지방 연소만 목표면 아침 공복 유산소를 선택지로 두기",
    "길고 힘든 운동 수행이 중요하면 식후에 하기",
    "총 섭취 열량과 에너지 균형을 먼저 맞추기",
    "공복 운동 후 과식하지 않도록 다음 끼니를 미리 정해 두기",
    "대사 적응이 목표면 공복, 수행이 목표면 식후로 나눠 쓰기"
   ],
   "papers": [
    {
     "cite": "Iwayama et al. (2015)",
     "journal": "EBioMedicine 2(12):2003-2009",
     "id": "PMID 26844280",
     "url": "https://pubmed.ncbi.nlm.nih.gov/26844280/"
    },
    {
     "cite": "Horowitz et al. (1997)",
     "journal": "American Journal of Physiology 273(4 Pt 1):E768-E775",
     "id": "PMID 9357807",
     "url": "https://pubmed.ncbi.nlm.nih.gov/9357807/"
    },
    {
     "cite": "Achten & Jeukendrup (2003)",
     "journal": "Journal of Sports Sciences 21(12):1017-1024",
     "id": "PMID 14748459",
     "url": "https://pubmed.ncbi.nlm.nih.gov/14748459/"
    },
    {
     "cite": "Vieira et al. (2016)",
     "journal": "British Journal of Nutrition 116(7):1153-1164",
     "id": "PMID 27609363",
     "url": "https://pubmed.ncbi.nlm.nih.gov/27609363/"
    },
    {
     "cite": "Schoenfeld et al. (2014)",
     "journal": "Journal of the International Society of Sports Nutrition 11:54",
     "id": "PMID 25429252",
     "url": "https://pubmed.ncbi.nlm.nih.gov/25429252/"
    },
    {
     "cite": "Melanson et al. (2009)",
     "journal": "Journal of Applied Physiology 107(6):1847-1856",
     "id": "PMID 19833807",
     "url": "https://pubmed.ncbi.nlm.nih.gov/19833807/"
    },
    {
     "cite": "Van Proeyen et al. (2010)",
     "journal": "Journal of Physiology 588(Pt 21):4289-4302",
     "id": "PMID 20837645",
     "url": "https://pubmed.ncbi.nlm.nih.gov/20837645/"
    },
    {
     "cite": "Aird et al. (2018)",
     "journal": "Scandinavian Journal of Medicine & Science in Sports 28(5):1476-1493",
     "id": "PMID 29315892",
     "url": "https://pubmed.ncbi.nlm.nih.gov/29315892/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 롱폼",
     "url": "https://www.youtube.com/watch?v=cYx1YV6xRFQ"
    },
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/QNzF4efOk0w"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/Dhn0MjJBxTT/"
    },
    {
     "platform": "Instagram 카드뉴스",
     "url": "https://www.instagram.com/p/Dhn0oIgG-HT/"
    },
    {
     "platform": "YouTube 게시물",
     "url": "https://www.youtube.com/post/UgkxagoDGLcPzB8BmTHRw_FUc8Fe8SsG0S9y"
    }
   ]
  },
  {
   "id": "spot-reduction",
   "category": "technique",
   "verdict": "partial",
   "verdictNote": "복근 운동 4,200회로는 복부 지방이 그대로 — 다만 총 에너지를 맞춘 2023 시험은 반대",
   "title": "복근 운동 매일 하면 뱃살 빠질까? 4,200회 해도 그대로",
   "dek": "복근 운동은 주 1~3회로 지구력·근력만 — 뱃살은 식단과 유산소로 전체 에너지 적자가 결정",
   "date": "2027-01-01",
   "status": "published",
   "series": "LF 06",
   "formats": [
    "longform"
   ],
   "paperCount": 10,
   "cover": "assets/img/covers/spot-reduction.webp",
   "tags": [
    "복근 운동",
    "뱃살",
    "부분 감량",
    "내장지방",
    "복부 지방"
   ],
   "conclusions": [
    "성인 24명이 6주간 하루 140회, 총 4,200회 복근 운동을 했지만 복부 피하지방·허리둘레·체지방률은 유의하게 변하지 않았다 (Vispute 2011).",
    "반대로 총 에너지 소비를 맞춘 2023 무작위 시험에서는 복부 운동을 더한 쪽만 몸통 지방이 −1,170 g (−7%) 빠졌다 (Brobakken 2023).",
    "부분 지방 감량은 '가능성이 보이는 정도' — 뱃살은 식단과 유산소로 전체 에너지 적자를 만드는 쪽에 기대는 게 현실적이다."
   ],
   "bars": [
    {
     "title": "10주 몸통 지방 감소량 (g) — 총 에너지 소비를 맞춘 비교",
     "unit": "g",
     "note": "Brobakken et al. (2023) · Physiol Rep 11(22):e15853 · 과체중 남성 16명 (군당 8명)·10주 주 4회 · 복부군 −1,170±1,093 g (−7%) vs 러닝 단독군 변화 없음",
     "items": [
      {
       "label": "복부 운동 병행군",
       "value": 1170,
       "display": "1,170 g 감소",
       "tone": "coral"
      },
      {
       "label": "러닝 단독군",
       "value": 0,
       "display": "변화 없음",
       "tone": "muted"
      }
     ]
    }
   ],
   "limits": [
    "Vispute 2011은 등칼로리 식단·성인 24명·6주",
    "Brobakken 2023은 남성 16명 (군당 8명)·10주 소규모",
    "Paoli 2021은 최종 분석 각 7명 — 상복부 −18.9%만 유의, 하복부 변화 없음",
    "부분 감량 연구는 서로 엇갈려 정답이라 하기 어려움"
   ],
   "checklist": [
    "복근 운동은 주 1~3회로 복근 지구력·근력 챙기기 (주 1·2·3회 차이 없음, Juan-Recio 2015)",
    "뱃살은 식단·유산소로 전체 에너지 적자 만들기",
    "복근 운동만으로 복부 지방이 빠진다고 기대하지 않기",
    "내장지방은 체중 감소가 없어도 운동으로 −6.1% 줄 수 있음 (Verheggen 2016)",
    "허리·복부 통증이 있으면 전문가와 상의하기"
   ],
   "papers": [
    {
     "cite": "Vispute, Smith, LeCheminant & Hurley (2011)",
     "journal": "Journal of Strength and Conditioning Research 25(9):2559-2564",
     "id": "PMID 21804427",
     "url": "https://pubmed.ncbi.nlm.nih.gov/21804427/"
    },
    {
     "cite": "Brobakken et al. (2023)",
     "journal": "Physiological Reports 11(22):e15853",
     "id": "PMID 38010201 · PMC10680576",
     "url": "https://pubmed.ncbi.nlm.nih.gov/38010201/"
    },
    {
     "cite": "Paoli et al. (2021)",
     "journal": "International Journal of Environmental Research and Public Health 18(7):3845",
     "id": "PMID 33917584",
     "url": "https://pubmed.ncbi.nlm.nih.gov/33917584/"
    },
    {
     "cite": "Juan-Recio et al. (2015)",
     "journal": "Journal of Sports Medicine and Physical Fitness 55(4):280-289",
     "id": "PMID 25853876",
     "url": "https://pubmed.ncbi.nlm.nih.gov/25853876/"
    },
    {
     "cite": "Verheggen et al. (2016)",
     "journal": "Obesity Reviews 17(8):664-690",
     "id": "PMID 27213481",
     "url": "https://pubmed.ncbi.nlm.nih.gov/27213481/"
    },
    {
     "cite": "Vissers et al. (2013)",
     "journal": "PLoS One 8(2):e56415",
     "id": "PMID 23409182",
     "url": "https://pubmed.ncbi.nlm.nih.gov/23409182/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 롱폼",
     "url": "https://www.youtube.com/watch?v=mjSGUYCNjzE"
    },
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/IelXWCw2Qqg"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/Dhn2AjBBsGo/"
    },
    {
     "platform": "Instagram 카드뉴스",
     "url": "https://www.instagram.com/p/Dhn3BD6G973/"
    },
    {
     "platform": "YouTube 게시물",
     "url": "https://www.youtube.com/post/Ugkxraaq7-ByvzbNNr5Hs3Fac9ht2r08oD9w"
    }
   ]
  },
  {
   "id": "protein-timing",
   "category": "nutrition",
   "verdict": "reversal",
   "verdictNote": "30분 기회의 창보다 총 단백질량이 강한 예측 변수 — 보정 후 효과 크기 0.16 (P=0.18)",
   "title": "운동 후 30분 안에 단백질? '기회의 창' 진짜일까",
   "dek": "논문 23편·525명 메타분석 — 하루 1.4~2.0 g/kg, 한 끼 20~40 g, 3~4시간 간격이 실전 공식",
   "date": "2027-01-01",
   "status": "published",
   "series": "LF 07",
   "formats": [
    "longform"
   ],
   "paperCount": 18,
   "cover": "assets/img/covers/protein-timing.webp",
   "tags": [
    "단백질 타이밍",
    "기회의 창",
    "단백질",
    "근비대",
    "운동 후 30분"
   ],
   "conclusions": [
    "운동 후 단백질 타이밍 메타분석 (근비대 23편·525명)에서 단순 통합 효과 크기는 0.24였지만, 총 단백질량을 보정하면 0.16으로 줄고 유의하지 않았다 (P=0.18, Schoenfeld 2013).",
    "근육이 단백질에 민감해지는 시간은 최소 24시간 — 운동 24시간 뒤에도 웨이 15g에 대한 반응이 강화됐다 (Burd 2011).",
    "가장 강한 예측 변수는 총 단백질량 (P=0.004) — 하루 1.4~2.0 g/kg, 한 끼 20~40 g, 3~4시간 간격이 실전 공식이다."
   ],
   "bars": [
    {
     "title": "단백질 타이밍 효과 크기 — 총 단백질량 보정 전 vs 후",
     "unit": "ES",
     "note": "Schoenfeld et al. (2013) · J Int Soc Sports Nutr 10:53 · 근비대 23편·525명 · 보정 후 P=0.18 (유의하지 않음)",
     "items": [
      {
       "label": "단순 통합 (P=0.02)",
       "value": 0.24,
       "display": "0.24",
       "tone": "ink"
      },
      {
       "label": "총 단백질량 보정 (P=0.18)",
       "value": 0.16,
       "display": "0.16",
       "tone": "coral"
      }
     ]
    }
   ],
   "limits": [
    "표본이 적은 초기 연구들 (Esmarck 2001 노인 남성 13명 등)이 30분 창 주장의 근거",
    "대부분 단기 연구이고 연구 간 이질성이 있음",
    "총 단백질량이 이미 충분할 때의 이야기 — 하루 총량이 부족하면 타이밍보다 총량이 먼저",
    "운동 직후 식사가 힘들면 3~4시간 안에 다음 끼니를 챙기는 것으로 충분"
   ],
   "checklist": [
    "하루 1.4~2.0 g/kg 먼저 맞추기 — 80kg이면 128~160 g",
    "한 끼 20~40 g으로 나누기",
    "3~4시간 간격으로 먹기 (큰 혼합식은 5~6시간)",
    "운동 직후 30분 안에 못 먹어도 불안해하지 않기",
    "한 끼는 0.4~0.5 g/kg 근육량 기준으로 계산해 보기"
   ],
   "papers": [
    {
     "cite": "Schoenfeld, Aragon & Krieger (2013)",
     "journal": "Journal of the International Society of Sports Nutrition 10:53",
     "id": "PMID 24299050",
     "url": "https://pubmed.ncbi.nlm.nih.gov/24299050/"
    },
    {
     "cite": "Schoenfeld et al. (2017)",
     "journal": "PeerJ 5:e2825",
     "id": "PMID 28070459",
     "url": "https://pubmed.ncbi.nlm.nih.gov/28070459/"
    },
    {
     "cite": "Burd et al. (2011)",
     "journal": "Journal of Nutrition 141(4):568-573",
     "id": "PMID 21289204",
     "url": "https://pubmed.ncbi.nlm.nih.gov/21289204/"
    },
    {
     "cite": "Morton et al. (2018)",
     "journal": "British Journal of Sports Medicine 52(6):376-384",
     "id": "PMID 28698222",
     "url": "https://pubmed.ncbi.nlm.nih.gov/28698222/"
    },
    {
     "cite": "Macnaughton et al. (2016)",
     "journal": "Physiological Reports 4(15):e12893",
     "id": "PMID 27511985",
     "url": "https://pubmed.ncbi.nlm.nih.gov/27511985/"
    },
    {
     "cite": "Aragon & Schoenfeld (2013)",
     "journal": "Journal of the International Society of Sports Nutrition 10:5",
     "id": "PMID 23360586",
     "url": "https://pubmed.ncbi.nlm.nih.gov/23360586/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 롱폼",
     "url": "https://www.youtube.com/watch?v=ou0Oh_5lhj0"
    },
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/1j2cMs1CrxY"
    },
    {
     "platform": "Instagram 릴스",
     "url": "https://www.instagram.com/reel/DhpXlY0AgEU/"
    },
    {
     "platform": "Instagram 카드뉴스",
     "url": "https://www.instagram.com/p/DhpYU4wkRO-/"
    },
    {
     "platform": "YouTube 게시물",
     "url": "https://www.youtube.com/post/UgkxrQiuuvLdVj_h5Dx_is3nrN3WGFr0z_0s"
    }
   ]
  },
  {
   "id": "doms",
   "category": "recovery",
   "verdict": "reversal",
   "verdictNote": "첫 주의 근육통·합성은 최종 근성장과 무관 — 손상이 잦아든 3주·10주차 합성만 상관 r≈0.9",
   "title": "근육통 없으면 운동 망한 걸까? 뻐근함과 근성장",
   "dek": "논문 15편 팩트체크 — 평가는 통증이 아니라 기록으로",
   "date": "2027-01-01",
   "status": "published",
   "series": "LF 08",
   "formats": [
    "longform"
   ],
   "paperCount": 15,
   "cover": "assets/img/covers/doms.webp",
   "tags": [
    "근육통",
    "DOMS",
    "근성장",
    "신장성 수축",
    "반복 효과"
   ],
   "conclusions": [
    "젊은 남성 10명을 10주 추적한 연구에서 첫 주 단백질 합성은 가장 컸지만 최종 근성장과 상관이 없었다 (Damas 2016).",
    "손상이 잦아든 3주·10주차 합성만 근성장과 r≈0.9로 상관 — 근육통은 손상의 신호에 가깝고 성장의 성적표가 아니다.",
    "손상을 피한 그룹과 심하게 낸 그룹의 8주 뒤 근력 향상은 25% vs 26%로 같았다 (Flann 2011)."
   ],
   "bars": [
    {
     "title": "8주 뒤 근력 향상 (%) — 손상을 피한 그룹 vs 손상을 낸 그룹",
     "unit": "%",
     "note": "Flann et al. (2011) · J Exp Biol 214(Pt 4):674-679 · 8주 신장성 사이클·총일량 동일 · 손상 유발 그룹은 크레아틴 키나아제 5배 이상",
     "items": [
      {
       "label": "점진적 부하 (손상 최소화)",
       "value": 25,
       "display": "+25%",
       "tone": "ink"
      },
      {
       "label": "첫날부터 손상 유발",
       "value": 26,
       "display": "+26%",
       "tone": "coral"
      }
     ]
    },
    {
     "title": "신장성 vs 구심성 훈련 — 근비대 증가 (%)",
     "unit": "%",
     "note": "Schoenfeld et al. (2017) · J Strength Cond Res 31(9):2599-2608 · 무작위 대조 15편 메타분석 · 효과 크기 차이 0.25 (95% CI −0.03~0.52, p=0.076)로 유의하지 않음",
     "items": [
      {
       "label": "신장성 수축",
       "value": 10,
       "display": "+10.0%",
       "tone": "ink"
      },
      {
       "label": "구심성 수축",
       "value": 6.8,
       "display": "+6.8%",
       "tone": "muted"
      }
     ]
    }
   ],
   "limits": [
    "Damas 2016은 젊은 남성 10명·10주, Damas 2016 EJAP는 미숙련 남성 10명",
    "Flann 2011은 두 그룹 소규모 연구",
    "신장성 vs 구심성 메타분석 차이는 유의하지 않음 (p=0.076)",
    "통증이 사흘 넘게 심하거나 붓기가 줄지 않으면 운동 문제로만 보지 말고 진료를 받기"
   ],
   "checklist": [
    "평가는 통증이 아니라 기록으로 — 지난주 같은 무게·반복과 비교하기",
    "지난주 같은 무게로 한두 개 더 들어 올리는지 보기",
    "같은 횟수를 더 깔끔하게 (자세·속도) 해내는지 보기",
    "통증이 사흘 넘게 심하거나 붓기가 줄지 않으면 진료 받기",
    "같은 운동을 1주 뒤 다시 하면 손상·통증이 줄어드는 반복 효과 활용하기"
   ],
   "papers": [
    {
     "cite": "Damas et al. (2016)",
     "journal": "Journal of Physiology 594(18):5209-5222",
     "id": "PMID 27219125 · PMC5023708",
     "url": "https://pubmed.ncbi.nlm.nih.gov/27219125/"
    },
    {
     "cite": "Damas et al. (2016)",
     "journal": "European Journal of Applied Physiology 116(1):49-56",
     "id": "PMID 26280652",
     "url": "https://pubmed.ncbi.nlm.nih.gov/26280652/"
    },
    {
     "cite": "Flann et al. (2011)",
     "journal": "Journal of Experimental Biology 214(Pt 4):674-679",
     "id": "PMID 21270317",
     "url": "https://pubmed.ncbi.nlm.nih.gov/21270317/"
    },
    {
     "cite": "Schoenfeld et al. (2017)",
     "journal": "Journal of Strength and Conditioning Research 31(9):2599-2608",
     "id": "PMID 28486337",
     "url": "https://pubmed.ncbi.nlm.nih.gov/28486337/"
    },
    {
     "cite": "Cheung, Hume & Maxwell (2003)",
     "journal": "Sports Medicine 33(2):145-164",
     "id": "PMID 12617692",
     "url": "https://pubmed.ncbi.nlm.nih.gov/12617692/"
    },
    {
     "cite": "McHugh (2003)",
     "journal": "Scandinavian Journal of Medicine & Science in Sports 13(2):88-97",
     "id": "PMID 12641640",
     "url": "https://pubmed.ncbi.nlm.nih.gov/12641640/"
    },
    {
     "cite": "Proske & Morgan (2001)",
     "journal": "Journal of Physiology 537(Pt 2):333-345",
     "id": "PMID 11731568",
     "url": "https://pubmed.ncbi.nlm.nih.gov/11731568/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 롱폼",
     "url": "https://www.youtube.com/watch?v=yfx-6oeomyk"
    },
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/1TM4HQKQS48"
    },
    {
     "platform": "Instagram 릴스",
     "url": "",
     "status": "공개 준비 중"
    },
    {
     "platform": "Instagram 카드뉴스",
     "url": "",
     "status": "공개 준비 중"
    },
    {
     "platform": "YouTube 게시물",
     "url": "",
     "status": "공개 준비 중"
    }
   ]
  },
  {
   "id": "load-reps",
   "category": "hypertrophy",
   "verdict": "equivalent",
   "verdictNote": "근비대는 부하보다 실패에 가까운 노력·총 볼륨이 중요 — 근력은 고부하가 우세",
   "title": "가벼운 무게 30번도 근육은 똑같이 큰다?",
   "dek": "28편 네트워크 메타분석에서 근비대는 부하 간 차이 없음 — 단 20% 1RM은 차선",
   "date": "2027-01-01",
   "status": "published",
   "series": "LF 09",
   "formats": [
    "longform"
   ],
   "paperCount": 15,
   "cover": "assets/img/covers/load-reps.webp",
   "tags": [
    "고중량",
    "저중량",
    "반복 횟수",
    "1RM",
    "근비대",
    "근력",
    "볼륨"
   ],
   "conclusions": [
    "21편 메타분석에서 60% 1RM 이하와 초과는 모두 실패까지 했을 때 근비대가 비슷했고, 1RM 근력은 고부하가 유의하게 우세했다 (Schoenfeld 2017).",
    "28편 네트워크 메타분석 (성인 747명)도 근비대는 부하 간 차이 없음 (P=0.113~0.469), 근력은 고부하·중간부하가 저부하보다 우세 (SMD 0.60~0.63, 0.34~0.35).",
    "단, 20% 1RM은 차선 — 넓적다리 단면적(CSA) 증가 8.9% vs 40% 이상 19.5~20.5%(Lasevicius 2018). 근비대는 1RM의 30~85% 구간이면 충분하다."
   ],
   "bars": [
    {
     "title": "12주 볼륨 일치 후 넓적다리 바깥쪽 단면적(CSA) 증가 (%)",
     "unit": "%",
     "note": "Lasevicius et al. (2018) · Eur J Sport Sci 18(6):772-780 · 남성 30명 · 20%만 40% 이상보다 낮음 (p 0.05 미만)",
     "items": [
      {
       "label": "20% 1RM",
       "value": 8.9,
       "display": "+8.9%",
       "tone": "muted"
      },
      {
       "label": "40% 1RM",
       "value": 20.5,
       "display": "+20.5%",
       "tone": "ink"
      },
      {
       "label": "60% 1RM",
       "value": 20.4,
       "display": "+20.4%",
       "tone": "ink"
      },
      {
       "label": "80% 1RM",
       "value": 19.5,
       "display": "+19.5%",
       "tone": "ink"
      }
     ]
    }
   ],
   "limits": [
    "대부분 4~12주·13~49명 규모의 단기 연구",
    "훈련 경험자 실험은 Schoenfeld 2015 (남성 18명)·Morton 2016 (남성 49명)",
    "여성 단독 자료는 Stefanaki 2019 (여성 13명·6주) 1편뿐",
    "장기간 부하 구간별 근비대를 추적한 대규모 연구는 확인되지 않음"
   ],
   "checklist": [
    "근비대가 목표면 1RM의 30~85% 구간에서 실패에 가까운 노력과 총 세트 수 챙기기",
    "최대 근력이 목표면 80% 1RM 이상·8회 이하로 구성하기",
    "가벼운 무게는 더 많은 횟수·시간·실패가 필요하다는 점 기억하기",
    "6~12회는 낡은 규칙이 아니라 효율 좋은 기본값으로 쓰기",
    "관절 통증이 있으면 무게와 반복 구간을 전문가와 상의하기"
   ],
   "papers": [
    {
     "cite": "Schoenfeld, Grgic, Ogborn & Krieger (2017)",
     "journal": "Journal of Strength and Conditioning Research 31(12):3508-3523",
     "id": "PMID 28834797",
     "url": "https://pubmed.ncbi.nlm.nih.gov/28834797/"
    },
    {
     "cite": "Lopez et al. (2021)",
     "journal": "Medicine & Science in Sports & Exercise 53(6):1206-1216",
     "id": "PMID 33433148 · PMC8126497",
     "url": "https://pubmed.ncbi.nlm.nih.gov/33433148/"
    },
    {
     "cite": "Schoenfeld et al. (2015)",
     "journal": "Journal of Strength and Conditioning Research 29(10):2954-2963",
     "id": "PMID 25853914",
     "url": "https://pubmed.ncbi.nlm.nih.gov/25853914/"
    },
    {
     "cite": "Lasevicius et al. (2018)",
     "journal": "European Journal of Sport Science 18(6):772-780",
     "id": "PMID 29564973",
     "url": "https://pubmed.ncbi.nlm.nih.gov/29564973/"
    },
    {
     "cite": "Morton et al. (2016)",
     "journal": "Journal of Applied Physiology 121(1):129-138",
     "id": "PMID 27174923 · PMC4967245",
     "url": "https://pubmed.ncbi.nlm.nih.gov/27174923/"
    },
    {
     "cite": "Currier et al. (2023)",
     "journal": "British Journal of Sports Medicine 57(18):1211-1220",
     "id": "PMID 37414459",
     "url": "https://pubmed.ncbi.nlm.nih.gov/37414459/"
    },
    {
     "cite": "Schoenfeld, Grgic, Van Every & Plotkin (2021)",
     "journal": "Sports 9(2):32",
     "id": "PMID 33671664",
     "url": "https://pubmed.ncbi.nlm.nih.gov/33671664/"
    }
   ],
   "links": [
    {
     "platform": "YouTube 롱폼",
     "url": "https://www.youtube.com/watch?v=ez7nvl1QRvU"
    },
    {
     "platform": "YouTube 쇼츠",
     "url": "https://www.youtube.com/shorts/cdlmo6mZfzo"
    },
    {
     "platform": "Instagram 릴스",
     "url": "",
     "status": "공개 준비 중"
    },
    {
     "platform": "Instagram 카드뉴스",
     "url": "",
     "status": "공개 준비 중"
    },
    {
     "platform": "YouTube 게시물",
     "url": "",
     "status": "공개 준비 중"
    }
   ]
  }
 ]
};
