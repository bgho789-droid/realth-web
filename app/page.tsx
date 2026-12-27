"use client";

import React, { useState, useEffect } from "react";
import {
  Activity,
  Globe,
  Stethoscope,
  Play,
  Pause,
  RotateCcw,
  AlertTriangle,
  CheckCircle2,
} from "lucide-react";

type Lang = "en" | "ko";
type ConditionKey = "impingement" | "disc" | "stenosis" | "calcific" | "plantar";
type MotionType =
  | "pendulum"
  | "cross_body"
  | "mckenzie"
  | "piriformis"
  | "knee_chest"
  | "cat_camel"
  | "table_slide"
  | "scapula"
  | "plantar_toe"
  | "calf_wall";

export default function RealthMotionPage() {
  const [lang, setLang] = useState<Lang>("ko");
  const [selectedCondition, setSelectedCondition] = useState<ConditionKey>("impingement");
  const [activeStretchIdx, setActiveStretchIdx] = useState(0);

  // 실시간 운동 타이머 상태
  const [secondsLeft, setSecondsLeft] = useState(30);
  const [isRunning, setIsRunning] = useState(false);

  const conditionData: Record<
    ConditionKey,
    {
      name: { ko: string; en: string };
      part: { ko: string; en: string };
      caution: { ko: string; en: string };
      stretches: {
        title: { ko: string; en: string };
        durationSec: number;
        sets: string;
        motion: MotionType;
        targetMuscle: { ko: string; en: string };
        tip: { ko: string; en: string };
      }[];
    }
  > = {
    impingement: {
      name: { ko: "어깨 충돌 증후군", en: "Shoulder Impingement Syndrome" },
      part: { ko: "견관절 (Shoulder)", en: "Shoulder Joint" },
      caution: {
        ko: "통증이 유발되는 90도 이상의 과도한 팔 들기(Over-head) 동작은 급성기에 피하세요.",
        en: "Avoid painful overhead elevation above 90 degrees during the acute phase.",
      },
      stretches: [
        {
          title: { ko: "코드만 진자 운동 (Codman's Pendulum)", en: "Codman's Pendulum Exercise" },
          durationSec: 60,
          sets: "60초 · 3세트",
          motion: "pendulum",
          targetMuscle: { ko: "견봉하 공간 및 관절낭 이완", en: "Subacromial Space & Capsule" },
          tip: {
            ko: "상체를 숙이고 팔의 힘을 완전히 뺀 상태에서 체중 이동 반동으로 팔을 앞뒤·원으로 흔듭니다.",
            en: "Lean forward, relax the arm completely, and let body sway swing the arm gently.",
          },
        },
        {
          title: { ko: "후방 관절낭 교차 스트레칭 (Cross-Body)", en: "Posterior Capsule Cross-Body Stretch" },
          durationSec: 30,
          sets: "30초 · 3회",
          motion: "cross_body",
          targetMuscle: { ko: "후방 관절낭 · 극하근 · 소원근", en: "Posterior Capsule & Infraspinatus" },
          tip: {
            ko: "견갑골이 따라 나오지 않도록 벽에 등을 대고 반대팔로 팔꿈치를 부드럽게 당깁니다.",
            en: "Keep the scapula stabilized against a wall while gently pulling the elbow across.",
          },
        },
      ],
    },
    disc: {
      name: { ko: "허리 디스크 (요추 추간판 탈출증)", en: "Lumbar Disc Herniation" },
      part: { ko: "요추 (Lumbar Spine)", en: "Lumbar Spine" },
      caution: {
        ko: "허리를 앞으로 깊게 숙이는 굴곡(Flexion) 동작과 기상 직후 무리한 스트레칭을 피하세요.",
        en: "Avoid deep lumbar flexion and aggressive stretching immediately upon waking.",
      },
      stretches: [
        {
          title: { ko: "맥켄지 신전 운동 (McKenzie Extension)", en: "McKenzie Prone Extension" },
          durationSec: 15,
          sets: "15초 유지 · 8회",
          motion: "mckenzie",
          targetMuscle: { ko: "요추 전만 회복 · 추간판 전방 이동", en: "Lumbar Lordosis & Disc Centralization" },
          tip: {
            ko: "골반을 바닥에 붙이고 엉덩이 힘을 뺀 채 팔꿈치로 상체를 세워 허리를 부드럽게 신전합니다.",
            en: "Keep pelvis on the floor, relax glutes, and prop onto elbows for gentle extension.",
          },
        },
        {
          title: { ko: "누워서 이상근 스트레칭 (Supine Piriformis)", en: "Supine Piriformis Stretch" },
          durationSec: 30,
          sets: "30초 · 좌우 3세트",
          motion: "piriformis",
          targetMuscle: { ko: "이상근 · 심부 둔근 (좌골신경 감압)", en: "Piriformis & Deep Gluteals" },
          tip: {
            ko: "요추가 바닥에서 과하게 뜨지 않도록 중립을 유지하며 무릎을 반대쪽 어깨로 당깁니다.",
            en: "Maintain neutral lumbar spine while gently drawing the knee toward the opposite shoulder.",
          },
        },
      ],
    },
    stenosis: {
      name: { ko: "척추관 협착증", en: "Lumbar Spinal Stenosis" },
      part: { ko: "요추 (Lumbar Spine)", en: "Lumbar Spine" },
      caution: {
        ko: "허리를 뒤로 과하게 젖히는 신전(Extension) 동작은 척추관을 좁히므로 피하세요.",
        en: "Avoid excessive lumbar extension which narrows the spinal canal.",
      },
      stretches: [
        {
          title: { ko: "윌리엄 굴곡 운동 (무릎 가슴 당기기)", en: "Double Knee-to-Chest Flexion" },
          durationSec: 20,
          sets: "20초 유지 · 5회",
          motion: "knee_chest",
          targetMuscle: { ko: "요추 후관절 · 추간공 공간 확장", en: "Lumbar Facet & Foraminal Opening" },
          tip: {
            ko: "양 무릎을 가슴 쪽으로 부드럽게 당겨 좁아진 척추관과 신경 통로를 넓혀줍니다.",
            en: "Gently hug knees toward the chest to widen the spinal canal and relieve nerve pressure.",
          },
        },
        {
          title: { ko: "고양이 등 말기 굴곡 운동 (Cat Flexion)", en: "Posterior Pelvic Tilt & Cat Stretch" },
          durationSec: 20,
          sets: "20초 · 5회",
          motion: "cat_camel",
          targetMuscle: { ko: "척추기립근 이완 · 골반 후방경사", en: "Erector Spinae & Posterior Pelvic Tilt" },
          tip: {
            ko: "허리를 아래로 꺾지 말고 배꼽을 등 쪽으로 당기며 등을 둥글게 말아 올립니다.",
            en: "Draw navel toward spine and round the lower back without hyperextending.",
          },
        },
      ],
    },
    calcific: {
      name: { ko: "어깨 석회화 건염", en: "Calcific Tendinitis of Shoulder" },
      part: { ko: "회전근개 (Rotator Cuff)", en: "Rotator Cuff" },
      caution: {
        ko: "석회 흡수기(극심한 야간통 시기)에는 억지로 관절을 꺾지 말고 통증 없는 범위에서만 시행하세요.",
        en: "During the resorptive phase with severe night pain, stay strictly within pain-free ROM.",
      },
      stretches: [
        {
          title: { ko: "테이블 슬라이드 전방 굴곡 (Table Slide)", en: "Table Slide Passive Flexion" },
          durationSec: 20,
          sets: "20초 · 6회",
          motion: "table_slide",
          targetMuscle: { ko: "극상근 건 감압 · 전방 거상 가동성", en: "Supraspinatus Tendon & Forward Flexion" },
          tip: {
            ko: "테이블 위에 수건을 깔고 상체를 숙이며 팔을 앞으로 미끄러뜨려 회전근개 힘을 빼고 올립니다.",
            en: "Slide hands forward on a towel while leaning in to elevate the arm passively.",
          },
        },
        {
          title: { ko: "견갑골 후인·하강 안정화 (Scapular Setting)", en: "Scapular Retraction & Depression" },
          durationSec: 15,
          sets: "15초 유지 · 8회",
          motion: "scapula",
          targetMuscle: { ko: "하부 승모근 · 전거근 · 능형근", en: "Lower Trapezius & Serratus Anterior" },
          tip: {
            ko: "어깨가 귀 쪽으로 올라가지 않게 내린 상태에서 날개뼈를 뒤·아래로 지그시 모읍니다.",
            en: "Keep shoulders depressed away from ears and gently draw shoulder blades back and down.",
          },
        },
      ],
    },
    plantar: {
      name: { ko: "족저근막염", en: "Plantar Fasciitis" },
      part: { ko: "족부 및 발목 (Foot & Ankle)", en: "Foot & Ankle" },
      caution: {
        ko: "발바닥에 날카로운 통증이 느껴질 정도의 강한 지압이나 점프 동작은 피하세요.",
        en: "Avoid aggressive deep-tissue rolling or high-impact jumping during flare-ups.",
      },
      stretches: [
        {
          title: { ko: "족저근막 특이적 스트레칭 (발가락 당기기)", en: "Plantar Fascia-Specific Toe Stretch" },
          durationSec: 30,
          sets: "30초 · 3회 (기상 직후 필수)",
          motion: "plantar_toe",
          targetMuscle: { ko: "족저근막 (Plantar Fascia) 직접 신장", en: "Direct Plantar Fascia Elongation" },
          tip: {
            ko: "앉아서 아픈 발을 반대 무릎에 올린 뒤 엄지발가락을 정강이 쪽으로 당겨 발바닥 아치를 늘립니다.",
            en: "Cross affected foot over opposite knee and pull toes back toward the shin.",
          },
        },
        {
          title: { ko: "벽 짚고 종아리 스트레칭 (Calf Stretch)", en: "Wall Gastrocnemius & Soleus Stretch" },
          durationSec: 30,
          sets: "30초 · 좌우 3세트",
          motion: "calf_wall",
          targetMuscle: { ko: "비복근 · 가자미근 · 아킬레스건", en: "Gastrocnemius, Soleus & Achilles" },
          tip: {
            ko: "뒤꿈치를 바닥에 완전히 붙인 채 무릎을 편 상태와 살짝 굽힌 상태로 각각 늘려줍니다.",
            en: "Keep back heel flat on the floor; perform with knee straight and slightly bent.",
          },
        },
      ],
    },
  };

  const currentCond = conditionData[selectedCondition];
  const currentStretch = currentCond.stretches[activeStretchIdx] || currentCond.stretches[0];

  // 질환이나 운동 변경 시 타이머 자동 초기화
  useEffect(() => {
    setIsRunning(false);
    setSecondsLeft(currentStretch.durationSec);
  }, [selectedCondition, activeStretchIdx, currentStretch.durationSec]);

  // 1초 카운트다운 로직
  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* SVG 키프레임 애니메이션 정의 */}
      <style>{`
        @keyframes swingPendulum {
          0%, 100% { transform: rotate(-22deg); }
          50% { transform: rotate(24deg); }
        }
        @keyframes pullCross {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(-16px); }
        }
        @keyframes mckenzieLift {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-24deg); }
        }
        @keyframes kneePull {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-32deg); }
        }
        @keyframes catArch {
          0%, 100% { d: path("M 130 175 Q 190 175 250 175"); }
          50% { d: path("M 130 175 Q 190 132 250 175"); }
        }
        @keyframes slideForward {
          0%, 100% { transform: translateX(0px); }
          50% { transform: translateX(28px); }
        }
        @keyframes scapulaDown {
          0%, 100% { transform: translate(0px, 0px); }
          50% { transform: translate(-8px, 10px); }
        }
        @keyframes toeDorsiflex {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(-28deg); }
        }
        @keyframes wallLean {
          0%, 100% { transform: rotate(0deg); }
          50% { transform: rotate(10deg); }
        }
        @keyframes pulseTarget {
          0%, 100% { opacity: 0.35; r: 12; }
          50% { opacity: 0.9; r: 17; }
        }
        .anim-pendulum { transform-origin: 185px 115px; animation: swingPendulum 2.6s ease-in-out infinite; }
        .anim-cross { animation: pullCross 3s ease-in-out infinite; }
        .anim-mckenzie { transform-origin: 215px 195px; animation: mckenzieLift 3.5s ease-in-out infinite; }
        .anim-kneepull { transform-origin: 210px 190px; animation: kneePull 3.2s ease-in-out infinite; }
        .anim-cat { animation: catArch 3.2s ease-in-out infinite; }
        .anim-slide { animation: slideForward 3s ease-in-out infinite; }
        .anim-scapula { animation: scapulaDown 2.8s ease-in-out infinite; }
        .anim-toe { transform-origin: 215px 165px; animation: toeDorsiflex 2.8s ease-in-out infinite; }
        .anim-lean { transform-origin: 155px 220px; animation: wallLean 3s ease-in-out infinite; }
        .target-glow { animation: pulseTarget 2s ease-in-out infinite; }
      `}</style>

      {/* 상단 네비게이션 */}
      <header className="sticky top-0 z-50 border-b border-slate-800 bg-slate-950/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2 text-xl font-extrabold tracking-tight text-blue-400">
            <Activity className="h-6 w-6" />
            <span>Realth</span>
          </div>

          <button
            onClick={() => setLang(lang === "ko" ? "en" : "ko")}
            className="flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-blue-500 transition"
          >
            <Globe className="h-3.5 w-3.5 text-blue-400" />
            {lang === "ko" ? "English (US)" : "한국어 (KR)"}
          </button>
        </div>
      </header>

      {/* 타이틀 헤더 */}
      <section className="mx-auto max-w-6xl px-6 pt-12 pb-10 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold text-blue-300 mb-4">
          <Stethoscope className="h-4 w-4" />
          <span>
            {lang === "ko"
              ? "정형외과 전문의 · 건강운동관리사 공동 설계 모션 가이드"
              : "Orthopedic & Exercise Science Interactive Motion Guide"}
          </span>
        </div>

        <h1 className="mx-auto max-w-4xl text-3xl font-extrabold tracking-tight sm:text-4xl">
          {lang === "ko"
            ? "근골격계 질환별 맞춤 스트레칭 애니메이션"
            : "Condition-Specific Therapeutic Stretching Guide"}
        </h1>
      </section>

      {/* 메인 인터랙티브 섹션 */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        {/* 질환 선택 버튼 */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-8">
          {(Object.keys(conditionData) as ConditionKey[]).map((key) => (
            <button
              key={key}
              onClick={() => {
                setSelectedCondition(key);
                setActiveStretchIdx(0);
              }}
              className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                selectedCondition === key
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/25"
                  : "border border-slate-700 bg-slate-900 text-slate-300 hover:border-slate-500"
              }`}
            >
              {conditionData[key].name[lang]}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8">
          {/* 왼쪽: 의학적 주의사항 & 스트레칭 선택 */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold text-blue-400">{currentCond.part[lang]}</span>
              <h2 className="text-2xl font-bold mt-1">{currentCond.name[lang]}</h2>

              <div className="mt-4 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-xs sm:text-sm text-amber-200">
                <AlertTriangle className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block mb-1">{lang === "ko" ? "의학적 금기·주의사항" : "Clinical Precaution"}</strong>
                  {currentCond.caution[lang]}
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                {lang === "ko" ? "처방 스트레칭 루틴 선택" : "Prescribed Stretching Routines"}
              </div>
              {currentCond.stretches.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveStretchIdx(idx)}
                  className={`w-full text-left rounded-xl border p-4 transition flex items-start gap-3 ${
                    activeStretchIdx === idx
                      ? "border-blue-500 bg-blue-500/15"
                      : "border-slate-800 bg-slate-950/70 hover:border-slate-700"
                  }`}
                >
                  <CheckCircle2
                    className={`h-5 w-5 shrink-0 mt-0.5 ${
                      activeStretchIdx === idx ? "text-blue-400" : "text-slate-600"
                    }`}
                  />
                  <div>
                    <div className="font-bold text-sm text-white">{item.title[lang]}</div>
                    <div className="text-xs text-blue-300 mt-0.5">{item.sets}</div>
                    <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{item.tip[lang]}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* 오른쪽: 실시간 인체 모션 그래픽 + 타이머 */}
          <div className="lg:col-span-7 flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-950 p-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs text-slate-400">{lang === "ko" ? "타겟 부위" : "Target Anatomy"}</span>
                <div className="text-sm font-bold text-emerald-400">{currentStretch.targetMuscle[lang]}</div>
              </div>
              <span className="rounded-md bg-blue-500/10 border border-blue-500/30 px-2.5 py-1 text-xs font-semibold text-blue-300">
                LIVE MOTION GUIDE
              </span>
            </div>

            {/* 인체 애니메이션 캔버스 (SVG) */}
            <div className="my-4 flex items-center justify-center rounded-xl bg-slate-900/70 border border-slate-800/80 py-4">
              <HumanMotionCanvas motion={currentStretch.motion} />
            </div>

            {/* 운동 타이머 컨트롤 바 */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-slate-900 p-4 border border-slate-800">
              <div>
                <div className="text-xs text-slate-400">{lang === "ko" ? "세트 유지 타이머" : "Hold Timer"}</div>
                <div className="text-2xl font-extrabold font-mono text-amber-400">
                  00:{String(secondsLeft).padStart(2, "0")}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsRunning(!isRunning)}
                  className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-blue-500 transition"
                >
                  {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                  <span>{isRunning ? (lang === "ko" ? "일시정지" : "Pause") : lang === "ko" ? "타이머 시작" : "Start"}</span>
                </button>
                <button
                  onClick={() => {
                    setIsRunning(false);
                    setSecondsLeft(currentStretch.durationSec);
                  }}
                  className="flex items-center gap-1 rounded-lg border border-slate-700 bg-slate-800 px-3 py-2.5 text-xs font-semibold text-slate-200 hover:bg-slate-700 transition"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{lang === "ko" ? "초기화" : "Reset"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

/* 질환별 해부학적 인체 모션 SVG 렌더러 */
function HumanMotionCanvas({ motion }: { motion: MotionType }) {
  return (
    <svg viewBox="0 0 380 250" className="w-full max-w-md h-60">
      {/* 바닥 기준선 */}
      <line x1="40" y1="225" x2="340" y2="225" stroke="#334155" strokeWidth="2" strokeDasharray="4 4" />

      {/* 1. 코드만 진자 운동 */}
      {motion === "pendulum" && (
        <g>
          {/* 지지 테이블 */}
          <rect x="115" y="135" width="35" height="90" rx="4" fill="#1e293b" stroke="#475569" />
          {/* 다리 & 숙인 상체 */}
          <line x1="175" y1="150" x2="175" y2="225" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
          <line x1="175" y1="150" x2="185" y2="115" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />
          {/* 지지하는 반대팔 */}
          <line x1="165" y1="120" x2="132" y2="135" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
          {/* 머리 */}
          <circle cx="195" cy="95" r="14" fill="#cbd5e1" />
          {/* 타겟 견관절 하이라이트 */}
          <circle cx="185" cy="115" r="14" fill="#ef4444" className="target-glow" />
          {/* 흔들리는 팔 (진자 운동) */}
          <g className="anim-pendulum">
            <line x1="185" y1="115" x2="185" y2="185" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
            <circle cx="185" cy="188" r="5" fill="#38bdf8" />
          </g>
        </g>
      )}

      {/* 2. 후방 관절낭 교차 스트레칭 */}
      {motion === "cross_body" && (
        <g>
          {/* 정면 상체 */}
          <circle cx="190" cy="65" r="16" fill="#cbd5e1" />
          <rect x="162" y="88" width="56" height="85" rx="12" fill="#334155" stroke="#64748b" strokeWidth="2" />
          <line x1="175" y1="173" x2="175" y2="225" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
          <line x1="205" y1="173" x2="205" y2="225" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
          {/* 후방 관절낭 타겟 */}
          <circle cx="218" cy="100" r="14" fill="#ef4444" className="target-glow" />
          {/* 교차해서 당기는 팔 */}
          <g className="anim-cross">
            <line x1="218" y1="100" x2="155" y2="112" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
            <line x1="162" y1="100" x2="175" y2="128" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
            <line x1="175" y1="128" x2="175" y2="105" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* 3. 맥켄지 신전 운동 */}
      {motion === "mckenzie" && (
        <g>
          {/* 매트 */}
          <rect x="70" y="215" width="240" height="8" rx="4" fill="#1e293b" />
          {/* 골반 및 하체 (바닥 고정) */}
          <line x1="215" y1="198" x2="295" y2="208" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
          {/* 타겟 요추 하이라이트 */}
          <circle cx="215" cy="195" r="14" fill="#ef4444" className="target-glow" />
          {/* 신전되는 상체 */}
          <g className="anim-mckenzie">
            <line x1="215" y1="198" x2="145" y2="195" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
            <circle cx="125" cy="188" r="13" fill="#cbd5e1" />
            <line x1="150" y1="196" x2="150" y2="213" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* 4. 누워서 이상근 스트레칭 */}
      {motion === "piriformis" && (
        <g>
          <rect x="70" y="215" width="240" height="8" rx="4" fill="#1e293b" />
          {/* 누운 상체 & 머리 */}
          <circle cx="115" cy="200" r="13" fill="#cbd5e1" />
          <line x1="130" y1="205" x2="210" y2="205" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
          {/* 반대쪽 세운 다리 */}
          <polyline points="210,205 245,165 270,212" fill="none" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          {/* 이상근 타겟 */}
          <circle cx="212" cy="202" r="14" fill="#ef4444" className="target-glow" />
          {/* 당겨지는 다리 */}
          <g className="anim-kneepull">
            <polyline points="210,205 190,155 230,150" fill="none" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* 5. 윌리엄 굴곡 운동 (무릎 가슴 당기기) */}
      {motion === "knee_chest" && (
        <g>
          <rect x="70" y="215" width="240" height="8" rx="4" fill="#1e293b" />
          <circle cx="115" cy="200" r="13" fill="#cbd5e1" />
          <line x1="130" y1="205" x2="210" y2="205" stroke="#94a3b8" strokeWidth="8" strokeLinecap="round" />
          {/* 요추 협착 공간 타겟 */}
          <circle cx="195" cy="205" r="14" fill="#ef4444" className="target-glow" />
          <g className="anim-kneepull">
            <polyline points="210,205 235,160 275,180" fill="none" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" />
            <line x1="155" y1="202" x2="225" y2="165" stroke="#64748b" strokeWidth="5" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* 6. 고양이 등 말기 운동 */}
      {motion === "cat_camel" && (
        <g>
          {/* 네발기기 팔·다리 */}
          <line x1="130" y1="175" x2="130" y2="225" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          <polyline points="250,175 250,222 285,222" fill="none" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          <circle cx="108" cy="172" r="13" fill="#cbd5e1" />
          {/* 아치형으로 말리는 척추 */}
          <path className="anim-cat" d="M 130 175 Q 190 175 250 175" fill="none" stroke="#38bdf8" strokeWidth="8" strokeLinecap="round" />
          <circle cx="190" cy="155" r="14" fill="#ef4444" className="target-glow" />
        </g>
      )}

      {/* 7. 테이블 슬라이드 전방 굴곡 */}
      {motion === "table_slide" && (
        <g>
          {/* 의자 & 테이블 */}
          <rect x="95" y="175" width="35" height="50" fill="#1e293b" stroke="#475569" />
          <rect x="175" y="150" width="110" height="75" fill="#1e293b" stroke="#475569" />
          {/* 앉은 하체 & 상체 */}
          <polyline points="115,175 150,175 150,225" fill="none" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
          <line x1="115" y1="175" x2="135" y2="125" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />
          <circle cx="142" cy="105" r="13" fill="#cbd5e1" />
          <circle cx="135" cy="125" r="14" fill="#ef4444" className="target-glow" />
          {/* 테이블 위를 미끄러지는 팔 */}
          <g className="anim-slide">
            <line x1="135" y1="125" x2="215" y2="146" stroke="#38bdf8" strokeWidth="6" strokeLinecap="round" />
            <rect x="208" y="143" width="18" height="6" rx="3" fill="#34d399" />
          </g>
        </g>
      )}

      {/* 8. 견갑골 후인·하강 안정화 */}
      {motion === "scapula" && (
        <g>
          {/* 후면 상체 */}
          <circle cx="190" cy="60" r="16" fill="#cbd5e1" />
          <rect x="155" y="84" width="70" height="95" rx="14" fill="#1e293b" stroke="#64748b" strokeWidth="2" />
          <line x1="155" y1="95" x2="142" y2="165" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
          <line x1="225" y1="95" x2="238" y2="165" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
          {/* 좌우 견갑골 모션 */}
          <g className="anim-scapula">
            <polygon points="168,98 184,98 178,135" fill="#38bdf8" opacity="0.85" />
            <polygon points="212,98 196,98 202,135" fill="#38bdf8" opacity="0.85" />
          </g>
          <circle cx="190" cy="118" r="14" fill="#ef4444" className="target-glow" />
        </g>
      )}

      {/* 9. 족저근막 발가락 당기기 */}
      {motion === "plantar_toe" && (
        <g>
          {/* 정강이 & 발목 */}
          <line x1="155" y1="85" x2="155" y2="165" stroke="#94a3b8" strokeWidth="10" strokeLinecap="round" />
          {/* 발바닥 아치 (족저근막) */}
          <path d="M 150 170 Q 185 162 215 168" fill="none" stroke="#ef4444" strokeWidth="5" />
          <circle cx="185" cy="168" r="14" fill="#ef4444" className="target-glow" />
          {/* 뒤로 젖혀지는 발가락 */}
          <g className="anim-toe">
            <line x1="215" y1="168" x2="242" y2="165" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" />
          </g>
        </g>
      )}

      {/* 10. 벽 짚고 종아리 스트레칭 */}
      {motion === "calf_wall" && (
        <g>
          {/* 벽 */}
          <rect x="255" y="45" width="12" height="180" fill="#334155" />
          {/* 뒤로 뻗은 다리 (종아리 타겟) */}
          <line x1="155" y1="222" x2="185" y2="145" stroke="#38bdf8" strokeWidth="7" strokeLinecap="round" />
          <circle cx="168" cy="188" r="14" fill="#ef4444" className="target-glow" />
          {/* 앞으로 굽힌 다리 & 벽을 미는 상체 */}
          <g className="anim-lean">
            <polyline points="185,145 215,175 215,222" fill="none" stroke="#94a3b8" strokeWidth="7" strokeLinecap="round" />
            <line x1="185" y1="145" x2="205" y2="85" stroke="#cbd5e1" strokeWidth="8" strokeLinecap="round" />
            <circle cx="210" cy="65" r="13" fill="#cbd5e1" />
            <line x1="200" y1="95" x2="253" y2="95" stroke="#64748b" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
      )}
    </svg>
  );
}
