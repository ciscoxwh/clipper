import Image from "next/image";

export default function Home() {
  return (
    <div
      style={{
        backgroundColor: "#f2ecce",
        minHeight: "100vh",
        position: "relative",
      }}
    >
      <Image
        src="/OrpheusFlag.svg"
        alt="Hack Club"
        width={280}
        height={158}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "10%",
          height: "auto",
        }}
      />
    </div>
  );
}
