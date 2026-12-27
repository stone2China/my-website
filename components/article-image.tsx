export function ArticleImage({
  src,
  alt
}: React.ComponentProps<"img">) {
  return (
    <span className="block text-center">
      <img className="max-w-full md:max-w-[min(100%,36rem)] mt-6 mb-2 ml-auto mr-auto" src={src} alt={alt}/>
      <span
        className="text-sm text-secondary-foreground"
        >{alt}</span>
    </span>
  );
}
