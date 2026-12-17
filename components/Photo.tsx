// Photos live in public/images/<name>.jpg and are referenced directly.
// (No filesystem check: Cloudflare Workers has no filesystem at runtime.)
export default function Photo({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return (
    <div className="h-full w-full bg-[#ececec]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`/images/${name}.jpg`} alt={alt} loading="lazy" decoding="async" className={`h-full w-full object-cover ${className}`} />
    </div>
  );
}
