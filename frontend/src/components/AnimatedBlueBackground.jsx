import { useId } from "react";

export default function AnimatedBlueBackground() {
  const rawId = useId().replace(/:/g, "");
  const washTopId = `auth-wash-top-${rawId}`;
  const washBottomId = `auth-wash-bottom-${rawId}`;
  const dotsId = `auth-dots-${rawId}`;

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Gradien dasar biru tua */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0e1c3a] via-[#102c54] to-[#07142b]" />

      {/* Cahaya aurora bergerak halus */}
      <div
        className="auth-aurora-1 absolute -right-20 -top-20 h-96 w-96 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(20, 184, 176, 0.34) 0%, rgba(56, 189, 248, 0.18) 48%, transparent 72%)",
        }}
      />
      <div
        className="auth-aurora-2 absolute -left-24 top-1/3 h-[26rem] w-[26rem] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(59, 130, 246, 0.32) 0%, rgba(99, 102, 241, 0.18) 50%, transparent 74%)",
        }}
      />
      <div
        className="auth-aurora-3 absolute -bottom-24 right-0 h-96 w-96 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(circle, rgba(45, 212, 191, 0.28) 0%, rgba(37, 99, 235, 0.18) 50%, transparent 72%)",
        }}
      />

      {/* Sapuan gelombang cahaya diagonal lembut */}
      <div
        className="auth-wave-layer absolute -inset-1/4"
        style={{
          background:
            "linear-gradient(125deg, transparent 34%, rgba(125, 211, 252, 0.08) 47%, rgba(94, 234, 212, 0.11) 51%, transparent 64%)",
        }}
      />

      {/* Jaringan geometris & konstelasi titik yang melayang halus */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 864 1536"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        fill="none"
      >
        <defs>
          <linearGradient id={washTopId} x1="650" y1="88" x2="347" y2="824" gradientUnits="userSpaceOnUse">
            <stop stopColor="#12B8B0" stopOpacity=".22" />
            <stop offset="1" stopColor="#12B8B0" stopOpacity="0" />
          </linearGradient>
          <linearGradient id={washBottomId} x1="829" y1="1047" x2="362" y2="1477" gradientUnits="userSpaceOnUse">
            <stop stopColor="#16B8B0" stopOpacity=".18" />
            <stop offset="1" stopColor="#16B8B0" stopOpacity="0" />
          </linearGradient>
          <pattern id={dotsId} width="18" height="18" patternUnits="userSpaceOnUse">
            <circle cx="2" cy="2" r="1.5" fill="#64DAD3" fillOpacity=".26" />
          </pattern>
        </defs>

        <path fill={`url(#${washTopId})`} d="m454 0 410 30v580L664 451 454 0Z" />
        <path fill={`url(#${washBottomId})`} d="m864 882-17 654H310l243-322 311-332Z" />

        {/* Klaster jaringan atas */}
        <g className="auth-net-top">
          <rect x="520" y="105" width="229" height="205" fill={`url(#${dotsId})`} opacity=".5" />
          <g stroke="#77C8D3" strokeOpacity=".22" strokeWidth="1.4">
            <path d="m512-20 43 171 125 21-100 75 83 174-184-82-115 94 38-175-107-94 167-10 50-174Z" />
            <path d="m555 151 108 21m-108-21 25 96m100-75-100 75m0 0 83 174m-83-174-196 72m196-72-159-84m242 258-159-84m159 84-276 88m276-88-83-174m-76 262-193-88m193 88-38 175m38-175 159 84m-159-84 276-50" />
          </g>
          <path
            className="auth-net-stream"
            stroke="#7DD3FC"
            strokeOpacity=".45"
            strokeWidth="1.7"
            d="m512-20 43 171 125 21-100 75 83 174-184-82-115 94 38-175-107-94 167-10 50-174Z"
          />
          <g className="auth-node-glow" fill="#69D4D2">
            <circle cx="555" cy="151" r="3.2" />
            <circle cx="663" cy="172" r="3.2" />
            <circle cx="563" cy="247" r="2.6" />
            <circle cx="746" cy="421" r="2.8" />
          </g>
          <g className="auth-node-glow--delayed" fill="#93C5FD">
            <circle cx="470" cy="319" r="2.6" />
            <circle cx="708" cy="505" r="2.4" />
            <circle cx="426" cy="59" r="2.6" />
            <circle cx="781" cy="84" r="2.6" />
          </g>
        </g>

        {/* Klaster jaringan tengah */}
        <g className="auth-net-mid">
          <path
            d="m-30 702 198 95 123-87 74 132 165-21-119 121 23 161-134-91-145 63 57-149-81-126Z"
            stroke="#77C8D3"
            strokeOpacity=".14"
            strokeWidth="1.4"
          />
          <circle className="auth-node-glow--delayed" cx="778" cy="809" r="2.4" fill="#69D4D2" />
        </g>

        {/* Klaster jaringan bawah */}
        <g className="auth-net-bottom">
          <rect x="265" y="1090" width="228" height="204" fill={`url(#${dotsId})`} opacity=".5" />
          <path
            d="m845 882-148 197-96 23 54 126-121 195 181-80 135 77m-249-318 181 46m-181-46 60 172m-60-172-122-96m122 96 181 46m-181-46 30 218m-30-218-150 161m210 11 135-172m-135 172-181 80m181-80 181 77m-316-249 30 218m-30-218-121 195m337-217-54 126m54-126 149-124"
            stroke="#77C8D3"
            strokeOpacity=".22"
            strokeWidth="1.4"
          />
          <path
            className="auth-net-stream--slow"
            d="m845 882-148 197-96 23 54 126-121 195 181-80 135 77"
            stroke="#5EEAD4"
            strokeOpacity=".42"
            strokeWidth="1.7"
          />
          <g className="auth-node-glow--delayed" fill="#69D4D2">
            <circle cx="697" cy="1079" r="3.2" />
            <circle cx="516" cy="1125" r="2.6" />
            <circle cx="727" cy="1251" r="3.2" />
          </g>
          <g className="auth-node-glow" fill="#93C5FD">
            <circle cx="546" cy="1300" r="2.6" />
            <circle cx="848" cy="1397" r="2.6" />
            <circle cx="308" cy="1286" r="2.2" />
          </g>
        </g>
      </svg>
    </div>
  );
}
