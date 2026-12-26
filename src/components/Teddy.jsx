// A hand-drawn teddy bear. Its paw sits where the message card hangs.
export default function Teddy() {
  return (
    <svg className="teddy-svg" viewBox="0 0 200 230" aria-hidden="true" focusable="false">
      {/* ears */}
      <circle cx="46" cy="52" r="24" fill="#B9764E" />
      <circle cx="154" cy="52" r="24" fill="#B9764E" />
      <circle cx="46" cy="54" r="12" fill="#EBB894" />
      <circle cx="154" cy="54" r="12" fill="#EBB894" />

      {/* body and belly */}
      <ellipse cx="100" cy="168" rx="56" ry="54" fill="#C98660" />
      <ellipse cx="100" cy="176" rx="34" ry="36" fill="#EBB894" />

      {/* feet */}
      <ellipse cx="72" cy="216" rx="22" ry="13" fill="#A96C45" />
      <ellipse cx="128" cy="216" rx="22" ry="13" fill="#A96C45" />

      {/* arms */}
      <ellipse cx="50" cy="160" rx="16" ry="34" fill="#C98660" transform="rotate(18 50 160)" />
      <ellipse cx="150" cy="160" rx="16" ry="34" fill="#C98660" transform="rotate(-18 150 160)" />
      <circle cx="158" cy="190" r="13" fill="#EBB894" />

      {/* head */}
      <circle cx="100" cy="92" r="60" fill="#C98660" />
      <ellipse cx="100" cy="112" rx="30" ry="22" fill="#EBB894" />
      <ellipse cx="100" cy="104" rx="10" ry="7" fill="#4A2A24" />
      <path
        d="M90 118 Q100 127 110 118"
        fill="none"
        stroke="#4A2A24"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="78" cy="84" r="6.5" fill="#2B1A17" />
      <circle cx="122" cy="84" r="6.5" fill="#2B1A17" />
      <circle cx="80.5" cy="82" r="2" fill="#FFFFFF" />
      <circle cx="124.5" cy="82" r="2" fill="#FFFFFF" />
      <ellipse cx="66" cy="104" rx="9" ry="5.5" fill="#FF8FA8" opacity="0.6" />
      <ellipse cx="134" cy="104" rx="9" ry="5.5" fill="#FF8FA8" opacity="0.6" />

      {/* bow tie */}
      <path d="M100 146 L80 136 L80 156 Z" fill="#E0557A" />
      <path d="M100 146 L120 136 L120 156 Z" fill="#E0557A" />
      <circle cx="100" cy="146" r="5" fill="#B83A62" />
    </svg>
  );
}
