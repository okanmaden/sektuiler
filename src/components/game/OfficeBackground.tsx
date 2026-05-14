"use client";

export function OfficeBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      <img
        alt=""
        src="/bg-office.png"
        className="absolute inset-0 w-full h-full"
        style={{ objectFit: "cover", objectPosition: "center top" }}
      />
      {/* Dark vignette so UI overlays stay readable */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(10,10,20,0.35) 0%, rgba(10,10,20,0.1) 40%, rgba(10,10,20,0.45) 100%)",
        }}
      />
    </div>
  );
}
