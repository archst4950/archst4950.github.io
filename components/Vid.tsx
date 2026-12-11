import { u } from "@/lib/site";

export function Vid({ src, cap }: { src: string; cap?: string }) {
  return (
    <figure>
      <video className="mv" src={u(src)} poster={u(src.replace(/\.mp4$/, ".jpg"))} controls preload="metadata" playsInline />
      {cap && <figcaption>{cap}</figcaption>}
    </figure>
  );
}
